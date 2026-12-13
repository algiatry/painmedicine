"""Check the static Next.js output after npm run build. Uses only Python's standard library."""
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

APP = Path(".next/server/app")
SITE = "https://painmedicine.com"


class Page(HTMLParser):
    def __init__(self, path: str):
        super().__init__()
        self.ids = set()
        self.links = []
        self.titles = []
        self.descriptions = []
        self.canonicals = []
        self.schema = []
        self.review = None
        self.in_head = False
        self.capture = None
        self.text = []
        self.feed((APP / (path.strip("/") or "index")).with_suffix(".html").read_text())
        self.close()

    def handle_starttag(self, tag, attrs):
        if tag == "head":
            self.in_head = True
        a = dict(attrs)
        if "id" in a:
            self.ids.add(a["id"])
        if "data-review-state" in a:
            self.review = a["data-review-state"]
        if tag == "a" and "href" in a:
            self.links.append(a["href"])
        if tag == "meta" and a.get("name") == "description":
            self.descriptions.append(a.get("content", ""))
        if tag == "link" and a.get("rel") == "canonical":
            self.canonicals.append(a.get("href", ""))
        if (tag == "title" and self.in_head) or (tag == "script" and a.get("type") == "application/ld+json"):
            self.capture = tag
            self.text = []

    def handle_data(self, data):
        if self.capture:
            self.text.append(data)

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False
        if tag == self.capture:
            value = "".join(self.text)
            if tag == "title":
                self.titles.append(value.strip())
            else:
                self.schema.append(json.loads(value))
            self.capture = None


def check():
    sitemap = ElementTree.parse(APP / "sitemap.xml.body")
    dates = {}
    for entry in sitemap.getroot():
        path = urlsplit(entry.findtext("{*}loc")).path or "/"
        dates[path] = entry.findtext("{*}lastmod")[:10]
    pages = {path: Page(path) for path in dates}
    titles = set()
    errors = []
    for path, page in pages.items():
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
                # Search is dynamic and deliberately excluded from the sitemap.
                asset = (Path("public") / route[1:]).is_file()
                generated = (APP / (route[1:] + ".body")).is_file()
                if route != "/search" and not asset and not generated:
                    errors.append(f"{path} broken link {href}")
            elif target.fragment and unquote(target.fragment) not in pages[route].ids:
                errors.append(f"{path} missing anchor {href}")

        nodes = [n for n in page.schema if n.get("@type") == "MedicalWebPage"]
        if page.review or nodes or "related-heading" in page.ids or path.strip("/") + "-coverage" in page.ids:
            if not page.review or len(nodes) != 1:
                errors.append(f"{path} expected a byline and one MedicalWebPage")
                continue
            node = nodes[0]
            if (node.get("mainEntityOfPage") != url or not node.get("headline")
                    or node.get("dateModified") != dates[path]
                    or [node.get("description")] != page.descriptions):
                errors.append(f"{path} inconsistent medical metadata")
            for key in ("lastReviewed", "reviewedBy"):
                if (key in node) != (page.review == "reviewed"):
                    errors.append(f"{path} {key} disagrees with byline")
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
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Checked {len(pages)} rendered pages and {sum(len(p.links) for p in pages.values())} links.")


if __name__ == "__main__":
    check()
