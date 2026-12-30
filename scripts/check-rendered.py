"""Check the static Next.js output after npm run build. Uses only Python's standard library."""
import gzip
import json
from collections import deque
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

APP = Path(".next/server/app")
SITE = "https://painmedicine.com"


class Page(HTMLParser):
    def __init__(self, path: str):
        super().__init__()
        self.path = path
        self.ids = set()
        self.links = []
        self.followable = []
        self.directory_guides = []
        self.coverage = None
        self.lang = ""
        self.mains = 0
        self.headings = 0
        self.urgent_notices = []
        self.overdose_notices = []
        self.is_guide = False
        self.in_guide = False
        self.chapters = []
        self.label_ids = set()
        self.duplicate_ids = set()
        self.missing_alt = 0
        self.illustrations = set()
        self.in_caption = False
        self.caption_links = []
        self.downloads = []
        self.social_images = {}
        self.titles = []
        self.robots = set()
        self.descriptions = []
        self.canonicals = []
        self.schema = []
        self.visible = []
        self.hidden = None
        self.documents = 0
        self.review = None
        self.dates = set()
        self.in_head = False
        self.capture = None
        self.text = []
        self.feed((APP / (path.strip("/") or "index")).with_suffix(".html").read_text())
        self.close()

    def handle_starttag(self, tag, attrs):
        if tag == "head":
            self.in_head = True
        a = dict(attrs)
        if tag in {"script", "style"}:
            self.hidden = tag
        if tag == "time" and a.get("datetime"):
            self.dates.add(a["datetime"])
        if tag == "html":
            self.lang = a.get("lang", "")
        if tag == "main":
            self.mains += 1
        if tag == "article" and "data-toc-root" in a:
            self.is_guide = True
            self.in_guide = True
        if tag == "h2" and self.in_guide and a.get("id"):
            self.chapters.append(a["id"])
        if tag == "h1":
            self.headings += 1
        if tag == "aside" and a.get("aria-label") == "Red flags: when to seek urgent care":
            self.urgent_notices.append(self.headings == 1 and self.review is None)
        if tag == "aside" and a.get("aria-label") == "Possible acetaminophen overdose":
            self.overdose_notices.append(self.headings == 1 and self.review is None)
        if tag == "meta" and (key := a.get("property") or a.get("name")) in {"og:image", "twitter:image"}:
            self.social_images[key] = a.get("content")
        if tag == "source" and a.get("type") == "image/avif":
            src = a.get("srcset", "")
            if src.startswith("/clinical/avif/"):
                self.illustrations.add(src)
        if tag == "img" and a.get("src", "").startswith("/"):
            src = urlsplit(a["src"]).path
            if src.endswith((".svg", ".webp")) or src.startswith("/illustrations/"):
                self.illustrations.add(src)
        if tag == "img" and "alt" not in a:
            self.missing_alt += 1
        for key in ("aria-labelledby", "aria-describedby", "popovertarget"):
            self.label_ids.update(a.get(key, "").split())
        if "id" in a:
            if a["id"] in self.ids:
                self.duplicate_ids.add(a["id"])
            self.ids.add(a["id"])
        if tag == "strong" and a.get("id") == "review-coverage":
            self.capture = tag
            self.text = []
        if "data-review-state" in a:
            self.review = a["data-review-state"]
        if tag == "figcaption":
            self.in_caption = True
        if tag == "a" and "href" in a:
            if self.in_caption and a["href"].startswith("https://"):
                self.caption_links.append(a["href"])
            if "download" in a:
                self.downloads.append(a["href"])
            self.links.append(a["href"])
            if "nofollow" not in (a.get("rel") or "").lower().split():
                self.followable.append(a["href"])
            if "data-directory-guide" in a:
                self.directory_guides.append(a["href"])
        if tag == "meta" and (a.get("name") or "").lower() in {"robots", "googlebot", "bingbot"}:
            self.robots.update((a.get("content") or "").lower().replace(",", " ").split())
        if tag == "meta" and a.get("name") == "description":
            self.descriptions.append(a.get("content", ""))
        if tag == "link" and a.get("rel") == "canonical":
            self.canonicals.append(a.get("href", ""))
        if (tag == "title" and self.in_head) or (tag == "script" and a.get("type") == "application/ld+json"):
            self.capture = tag
            self.text = []

    def handle_data(self, data):
        if self.hidden is None and not self.in_head:
            self.visible.append(data)
        if self.capture:
            self.text.append(data)

    def handle_endtag(self, tag):
        if tag == "figcaption":
            self.in_caption = False
        if tag == self.hidden:
            self.hidden = None
        if tag == "article":
            self.in_guide = False
        if tag == "head":
            self.in_head = False
        if tag == self.capture:
            value = "".join(self.text)
            if tag == "title":
                self.titles.append(value.strip())
            elif tag == "strong":
                self.coverage = value.strip()
            else:
                document = json.loads(value)
                graph = document.get("@graph")
                if not isinstance(graph, list) or not graph or not all(isinstance(node, dict) for node in graph):
                    raise ValueError(f"{self.path} expected a nonempty JSON-LD @graph")
                self.documents += 1
                self.schema.extend(graph)
            self.capture = None


def squash(text):
    return " ".join(text.split())


def unrendered_schema(page):
    """Structured data that a reader of the page could not find on it."""
    text = squash("".join(page.visible))
    claims = []
    for node in page.schema:
        kind = node.get("@type")
        if kind == "FAQPage":
            for q in node["mainEntity"]:
                claims += [q["name"], q["acceptedAnswer"]["text"]]
        elif kind in {"Drug", "MedicalCondition", "MedicalTherapy"}:
            claims += [value for key, value in node.items() if not key.startswith("@")]
        elif kind == "MedicalTrial":
            claims += [node["name"], node["description"], node["disambiguatingDescription"], node["code"]["codeValue"]]
            status = node["status"].removeprefix("https://schema.org/")
            claims.append("Active, not recruiting" if status == "ActiveNotRecruiting" else status)
            if node["sameAs"] not in page.links:
                claims.append(node["sameAs"])
        elif kind == "Person":
            claims += [node["name"], node["honorificSuffix"]]
        elif kind == "BreadcrumbList":
            claims += [item["name"] for item in node["itemListElement"]]
        elif kind in {"MedicalWebPage", "ImageObject"}:
            claims += [work["name"] for work in node.get("citation", [])]
            missing = {work["url"] for work in node.get("citation", [])} - set(page.links)
            claims += sorted(missing)
    return [claim for claim in claims if squash(claim) not in text]


def home_distances(outgoing):
    """Shortest HTML link paths without using the search directory as a shortcut."""
    distances = {"/": 0}
    queue = deque(["/"])
    while queue:
        source = queue.popleft()
        if source == "/search":
            continue
        for target in outgoing.get(source, ()):
            if target not in distances:
                distances[target] = distances[source] + 1
                queue.append(target)
    return distances


def discovery(pages, errors):
    # Count a source once, even if its menu and body both link to the destination.
    inbound = {path: set() for path in pages}
    outgoing = {path: set() for path in pages}
    origin = urlsplit(SITE).netloc
    for source, page in pages.items():
        for href in page.followable:
            target = urlsplit(urljoin(SITE + source, href))
            path = target.path.rstrip("/") or "/"
            if target.netloc == origin and path in inbound and path != source:
                inbound[path].add(source)
                outgoing[source].add(path)

    distances = home_distances(outgoing)
    for path in sorted(pages.keys() - distances.keys()):
        errors.append(f"{path} needs a homepage route outside the search directory")

    medical = [page for page in pages.values() if page.review]
    reviewed = sum(page.review == "reviewed" for page in medical)
    if "/reviewers" not in pages or pages["/reviewers"].coverage != f"{reviewed} of {len(medical)}":
        errors.append("/reviewers coverage disagrees with published medical bylines")
    for page in medical:
        if "/reviewers#review-status" not in page.links:
            errors.append(f"{page.path} missing review label explanation")
    # Keep printable tools and drug profiles reachable in the initial HTML.
    resources = [
        (("/search", "/pain-toolkit"), ("/pain-diary", "/headache-diary", "/visit-checklist")),
        (("/research-observatory", "/future-of-pain-medicine/reading-clinical-trials"),
         ("/future-of-pain-medicine/vx-993", "/future-of-pain-medicine/cebranopadol")),
    ]
    for sources, targets in resources:
        for source in sources:
            for target in targets:
                if source not in pages or target not in pages[source].links:
                    errors.append(f"{source} missing resource link to {target}")
    # A universal directory must not mask the loss of other referring pages.
    outside_directory = {page.path: len(inbound[page.path] - {"/search"}) for page in medical}
    for path, count in outside_directory.items():
        if count < 2:
            errors.append(f"{path} needs at least two referring pages outside the guide directory")
    counts = {path: len(refs) for path, refs in inbound.items()}
    rows = sorted(counts, key=lambda path: (counts[path], path))
    report = [
        "## Search discovery in the rendered build",
        f"{len(rows)} sitemap pages. {reviewed} of {len(medical)} medical pages reviewed.",
        f"{sum(n == 0 for n in counts.values())} orphans. "
        f"{sum(n < 3 for n in counts.values())} pages with fewer than three distinct referring pages.",
        f"Medical pages have at least {min(outside_directory.values(), default=0)} referring pages outside /search.",
        "Home distance counts links in HTML without going through the search directory.",
        "", "| Page | Referring pages | Home distance |", "| --- | ---: | ---: |",
    ]
    for path in rows:
        if not counts[path]:
            errors.append(f"{path} has no internal referring page")
        elif path.startswith("/illustrations/") and len(inbound[path] - {"/illustrations"}) < 2:
            errors.append(f"{path} needs at least two incoming links outside the gallery")
        elif counts[path] == 1 and pages[path].review:
            errors.append(f"{path} has only one referring page — add a relevant second path")
        report.append(f"| `{path}` | {counts[path]} | {distances.get(path, 'unreachable')} |")
    output = Path("reports")
    output.mkdir(exist_ok=True)
    (output / "discovery.md").write_text("\n".join(report) + "\n")
    (output / "referrers.json").write_text(json.dumps(
        {path: sorted(inbound[path]) for path in rows}, indent=2) + "\n")
    print(*report[1:3], "See reports/discovery.md")


def check():
    robots = (APP / "robots.txt.body").read_text(encoding="utf-8").splitlines()
    if [line for line in robots if line.lower().startswith("sitemap:")] != [f"Sitemap: {SITE}/sitemap.xml"]:
        raise SystemExit("robots.txt must advertise exactly one canonical sitemap")
    sitemap = ElementTree.parse(APP / "sitemap.xml.body")
    dates = {}
    for entry in sitemap.getroot():
        location = entry.findtext("{*}loc") or ""
        path = urlsplit(location).path or "/"
        if location != SITE + path and location != SITE:
            raise SystemExit(f"Unexpected sitemap URL: {location}")
        if path in dates:
            raise SystemExit(f"Duplicate sitemap path: {path}")
        if path.startswith("/illustrations/"):
            images = entry.findall("{http://www.google.com/schemas/sitemap-image/1.1}image/{*}loc")
            if [image.text for image in images] != [location + ".png"]:
                raise SystemExit(f"Missing or mismatched image sitemap entry for {path}")
        dates[path] = entry.findtext("{*}lastmod")[:10]
    if "/" not in dates:
        raise SystemExit("Homepage missing from sitemap")
    pages = {path: Page(path) for path in dates}
    index = (APP / "search-index.json.body").read_bytes()
    labels = {entry["href"]: entry["reviewLabel"] for entry in json.loads(index) if "reviewLabel" in entry}
    expected_labels = {
        "sourced": "Not yet medically reviewed",
        "in-review": "In editorial review",
        "reviewed": "Medically reviewed",
    }
    titles = set()
    errors = []
    slugs = json.loads(Path("src/lib/figureSlugs.json").read_text())
    for title, slug in slugs.items():
        path = "/illustrations/" + slug
        page = pages.get(path)
        if not page or path not in pages["/illustrations"].links:
            errors.append(f"{path} missing from sitemap or gallery")
            continue
        if "Not yet medically reviewed" not in squash("".join(page.visible)):
            errors.append(f"{path} missing illustration review notice")
        if any(n.get("@type") == "Person" or "reviewedBy" in n or "lastReviewed" in n for n in page.schema):
            errors.append(f"{path} unreviewed illustration claims medical review")
        download = path + "-print.png"
        if download not in page.downloads or "visit-handout" not in page.ids:
            errors.append(f"{path} missing handout or PNG download")
        with (Path("public") / download[1:]).open("rb") as png:
            header = png.read(24)
            if (header[:8] != b"\x89PNG\r\n\x1a\n" or int.from_bytes(header[16:20], "big") != 2400
                    or not int.from_bytes(header[20:24], "big")):
                errors.append(f"{download} expected a 2400px PNG")
        image = SITE + path + ".png"
        objects = [node for node in page.schema if node.get("@type") == "ImageObject"]
        if len(objects) == 1 and [work["url"] for work in objects[0].get("citation", [])] != page.caption_links:
            errors.append(f"{path} illustration citations differ from visible caption links")
        if (path + ".png" not in page.illustrations
                or page.social_images != {"og:image": image, "twitter:image": image}
                or len(objects) != 1 or objects[0].get("contentUrl") != image
                or objects[0].get("name") != title):
            errors.append(f"{path} inconsistent figure, sharing or image metadata")
    print(f"Checked {len(slugs)} illustration pages, preview images and print downloads")
    landing = pages.get("/search")
    if not landing or "noindex" in landing.robots or "nofollow" in landing.robots:
        errors.append("Expected an indexable search landing page in the sitemap")
    if landing:
        # Check the static anchors themselves, independently of the directory data.
        expected = {path for path, page in pages.items() if page.review}
        listed = set(landing.directory_guides)
        if listed != expected or len(listed) != len(landing.directory_guides):
            errors.append(f"Guide directory has duplicates or differs from medical pages: {sorted(listed ^ expected)}")
    # The 404 intentionally lives outside the sitemap.
    missing = Page("/_not-found")
    if missing.titles != ["Page not found | PainMedicine.com"] or "noindex" not in missing.robots:
        errors.append(f"Incorrect 404 metadata: {missing.titles}, {missing.robots}")
    # The compact index is about 49 KiB gzipped. Flag regressions back to the
    # full 70 KiB payload while allowing room for new guides.
    size = len(gzip.compress(index))
    print(f"Search index: {size:,} bytes gzipped")
    if size > 64 * 1024:
        print("::warning::Search index exceeds 64 KiB gzipped. Check for redundant text or content growth.")
    # Next serves local artwork directly, outside the HTML link graph.
    for src in sorted({src for page in pages.values() for src in page.illustrations}):
        if not (Path("public") / src.lstrip("/")).is_file():
            errors.append(f"Missing illustration: {src}")

    pilot = {
        "/", "/future-of-pain-medicine/pipeline", "/conditions/migraine",
        "/treatments/interventional-procedures", "/treatments/medication-organ-safety",
    }
    actual = {path for path, page in pages.items() if "patient-next-steps" in page.ids}
    if actual != pilot:
        errors.append(f"Unexpected next-step pilot coverage: {sorted(actual ^ pilot)}")
    for path, page in pages.items():
        if not page.lang or page.mains != 1 or page.headings != 1:
            errors.append(f"{path} expected a document language, one main and one h1")
        if page.is_guide and "related-heading" in page.ids:
            if not {"#related-heading", "#guide-summary"}.issubset(page.links):
                errors.append(f"{path} missing related guides or summary shortcut")
        if page.is_guide and ("refs-heading" not in page.chapters or
                              len(page.chapters) < 2 or "reader-settings" not in page.ids):
            errors.append(f"{path} missing reader settings, reference target or chapter navigation")
        if path.startswith("/conditions/") and page.urgent_notices != [True]:
            errors.append(f"{path} expected one urgent care notice between the title and review panel")
        if path in {"/treatments/medication-organ-safety", "/treatments/pain-medicines-and-liver-disease"}:
            if page.overdose_notices != [True] or "tel:+18002221222" not in page.links:
                errors.append(f"{path} expected one early overdose notice and a US Poison Help phone link")
        if "/search" not in page.links or "site-search-results" in page.ids:
            errors.append(f"{path} expected a search link without the initial dialog")
        if "#main-content" not in page.links or "main-content" not in page.ids:
            errors.append(f"{path} missing skip link or destination")
        if page.missing_alt or page.duplicate_ids or page.label_ids - page.ids:
            errors.append(f"{path} missing alt: {page.missing_alt}, duplicate IDs: {page.duplicate_ids}, "
                          f"missing ARIA targets: {page.label_ids - page.ids}")
        blocked = page.robots & {"noindex", "nofollow", "none"}
        if blocked:
            errors.append(f"{path} restrictive crawler directives: {sorted(blocked)}")
        url = SITE + path
        if len(page.titles) != 1 or not page.titles[0] or page.titles[0] in titles:
            errors.append(f"{path} missing or duplicate title")
        titles.update(page.titles)
        if len(page.descriptions) != 1 or not page.descriptions[0].strip():
            errors.append(f"{path} expected one description")
        if [c.rstrip("/") for c in page.canonicals] != [url.rstrip("/")]:
            errors.append(f"{path} unexpected canonical {page.canonicals}")

        for href in page.links:
            target = urlsplit(urljoin(url, href))
            if target.netloc != urlsplit(SITE).netloc:
                continue
            route = target.path.rstrip("/") or "/"
            if route not in pages:
                asset = (Path("public") / route[1:]).is_file()
                generated = (APP / (route[1:] + ".body")).is_file()
                if not asset and not generated:
                    errors.append(f"{path} broken link {href}")
            elif target.fragment and unquote(target.fragment) not in pages[route].ids:
                errors.append(f"{path} missing anchor {href}")

        if page.documents > 1:
            errors.append(f"{path} expected at most one JSON-LD document")
        if path.count("/") > 1:
            trails = [n for n in page.schema if n.get("@type") == "BreadcrumbList"]
            if len(trails) != 1 or trails[0].get("@id") != url + "#breadcrumb":
                errors.append(f"{path} expected one breadcrumb list for the current page")
        nodes = [n for n in page.schema if n.get("@type") == "MedicalWebPage"]
        if page.review or nodes or "related-heading" in page.ids or path.strip("/") + "-coverage" in page.ids:
            if not page.review or len(nodes) != 1:
                errors.append(f"{path} expected a byline and one MedicalWebPage")
                continue
            if page.review not in expected_labels or labels.get(path) != expected_labels[page.review]:
                errors.append(f"{path} search review label disagrees with byline")
            node = nodes[0]
            if (node.get("mainEntityOfPage") != url or not node.get("headline")
                    or node.get("dateModified") != dates[path]
                    or [node.get("description")] != page.descriptions):
                errors.append(f"{path} inconsistent medical metadata")
            people = [n for n in page.schema if n.get("@type") == "Person"]
            if page.review == "reviewed":
                if (len(people) != 1 or node.get("reviewedBy") != {"@id": people[0].get("@id")}
                        or node.get("lastReviewed") not in page.dates
                        or urlsplit(people[0]["url"]).path not in page.links):
                    errors.append(f"{path} review credit must match a visible date and linked profile")
            elif people:
                errors.append(f"{path} unexpected reviewer on unreviewed page")
            for key in ("lastReviewed", "reviewedBy"):
                if (key in node) != (page.review == "reviewed"):
                    errors.append(f"{path} {key} disagrees with byline")
        for claim in unrendered_schema(page):
            errors.append(f"{path} structured data is not visible on the page: {claim[:120]}")
        faqs = [n for n in page.schema if n.get("@type") == "FAQPage"]
        has_questions = any(i.endswith("-faq") for i in page.ids) or bool(
            {"faq-heading", "treatment-access"} & page.ids
        )
        if len(faqs) != int(has_questions):
            errors.append(f"{path} FAQ markup disagrees with visible sections")
        for faq in faqs:
            if not faq.get("mainEntity") or any(
                not q.get("name") or not q.get("acceptedAnswer", {}).get("text")
                for q in faq["mainEntity"]
            ):
                errors.append(f"{path} incomplete FAQ")
    discovery(pages, errors)
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Checked {len(pages)} rendered pages and {sum(len(p.links) for p in pages.values())} links.")


if __name__ == "__main__":
    check()
