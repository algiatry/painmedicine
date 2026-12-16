const { source, topics, images } = JSON.parse(
  document.getElementById("pilot").textContent,
);
const $ = (q) => document.querySelector(q),
  all = (q) => [...document.querySelectorAll(q)];
const icon = (d, w = 18) =>
  '<svg aria-hidden="true" width="' +
  w +
  '" height="' +
  w +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  d +
  '"/></svg>';
const forward = icon("M4 12H20M13 5l7 7-7 7"),
  back = icon("M20 12H4M11 5l-7 7 7 7"),
  out = icon("M5 19L19 5M6 5H19V18"),
  book = icon("M3 5Q8 3 12 6Q16 3 21 5V20Q16 18 12 21Q8 18 3 20ZM12 6V21");
let topic,
  step,
  level = 1,
  timer = null;
const art = $(".art"),
  view = $(".viewport");
const image = (id, x, y, w) =>
  '<image x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  w +
  '" href="' +
  images[id] +
  '"/>';
function illustration() {
  if (topic === 0) return image(0, 150, 10, 500);
  if (topic === 1)
    return (
      image(1, 155, 0, 520) +
      `<g id="nerve" stroke-linejoin="round" stroke-linecap="round" fill="none"><defs><path id="branches" d="M415 249Q379 203 326 201Q303 191 292 163L280 119M326 201Q350 176 360 160M308 191L307 149M415 249Q377 238 338 260T269 278M327 265L310 300M415 249Q390 283 392 319T300 362M388 338L369 302"/></defs><use href="#branches" stroke="#f8fcfa" stroke-width="9"/><use href="#branches" stroke="#007871" stroke-width="5"/><circle cx="415" cy="249" r="9" fill="#007871" stroke="white" stroke-width="3"/></g>
 ${[
   [360, 160],
   [303, 215],
 ]
   .map(
     ([x, y]) =>
       '<circle cx="' +
       x +
       '" cy="' +
       y +
       '" r="27" fill="#f3a523" opacity=".26"/><circle cx="' +
       x +
       '" cy="' +
       y +
       '" r="13" fill="#dc8507" stroke="#fff" stroke-width="3"/>',
   )
   .join("")}`
    );
  return (
    image(2, 37, 219, 260) +
    image(3, 460, 18, 295) +
    `<defs><path id="route" d="M286 391 C382 360 446 446 552 365 Q572 351 605 343Q631 338 631 308" fill="none" stroke-linecap="round"/></defs><use href="#route" stroke="#135e60" fill="none" stroke-width="16" stroke-linecap="round"/><use href="#route" stroke="#b2e6db" stroke-width="11"/><path d="M286 391 C382 360 446 446 552 365 Q572 351 605 343Q631 338 631 308" stroke="#f4cd71" fill="none" stroke-width="5" stroke-linecap="round" stroke-dasharray="16 38" id="current"/><g transform="translate(552 365)"><circle r="26" fill="#e8f4f3" stroke="#006762" stroke-width="3"/><path d="M-13 -8Q0 -4 1 -2Q7 -17 11 -12T13 0Q11 13 6 7T0 4Q-7 15 -12 10T-13 -8" fill="#77b6aa"/></g><path d="M411 380l12 19-19 11M612 326l18 -18 13 22" fill="none" stroke="#006762" stroke-width="4" stroke-linecap="round"/>`
  );
}
function escapeText(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function choose(index) {
  pause();
  topic = index;
  step = 0;
  const data = topics[index],
    f = Object.fromEntries(
      Object.entries(source[index]).map(([key, value]) => [
        key,
        escapeText(value),
      ]),
    ),
    url = "https://painmedicine.com/" + f.hub + "/" + f.slug;
  document.title = data.name + " · PainMedicine.com";
  all("nav button").forEach((b, j) =>
    b.setAttribute("aria-pressed", index === j),
  );
  $("h1").textContent = data.title;
  $("#eyebrow").textContent = "Illustration library  /  0" + (index + 1);
  $("#guide").href = url;
  $("#guide").innerHTML = book + " " + f.guide + " guide " + out;
  $("#kind").innerHTML =
    '<span class="labelnotice">Clinician review draft</span>';
  $("#tag").textContent = data.label;
  $("#panel").textContent = data.side;
  $(".help").textContent = data.hint;
  $(".foot").innerHTML =
    index === 1
      ? '<span class="legend">Pain locations</span><span class="legend teal">Trigeminal nerve</span>'
      : book + " " + data.legend;
  $(".caption").innerHTML =
    "<strong>Figure 0" + (index + 1) + ".</strong> " + f.caption;
  $("#sources").href = url + "#refs-heading";
  $("#sources").innerHTML = "View guide references " + out;
  $("#original div").innerHTML =
    '<img src="' +
    f.image +
    '" alt="' +
    f.title +
    '"><p>' +
    f.description +
    "</p><p>" +
    f.legend +
    '</p><a href="' +
    url +
    '">Open the ' +
    f.guide +
    " guide ↗</a>";
  $("#transcript div").innerHTML =
    "<p>" +
    f.description +
    "</p><ol>" +
    data.items
      .map(
        ([label, copy]) =>
          "<li><strong>" + label + "</strong> — " + copy + "</li>",
      )
      .join("") +
    "</ol>" +
    (index === 2
      ? "<p>The gate symbol represents filtering in the spinal cord. The line shows the sequence of steps.</p>"
      : "") +
    '<a href="' +
    url +
    '">Read the full guide ↗</a>';
  all("details").forEach((e) => (e.open = false));
  art.classList.remove("hide");
  $(".labels").setAttribute("aria-pressed", true);
  art.innerHTML =
    `<svg viewBox="0 0 800 520" role="img" aria-label="${f.description}">${illustration()}<g class="markers">${data.items.map(([, , [x, y, tx, ty]], j) => `<g class="mark"><path class="guide-line" d="M${x} ${y} L${x + (tx - x) * 0.48} ${y} L${tx} ${ty}"/><circle class="halo" cx="${tx}" cy="${ty}" r="21" fill="none" stroke="${topic === 1 && j < 2 ? "#b56400" : "#008575"}" stroke-width="3"/>${topic === 1 && j < 2 ? "" : `<circle class="target" cx="${tx}" cy="${ty}" r="8"/>`}</g>`).join("")}</g></svg>` +
    data.items
      .map(
        ([label, , [x, y], short], i) =>
          `<button class="pin" style="left:${x / 8}%;top:${y / 5.2}%" aria-label="${i + 1} ${label}"><b>${i + 1}</b> <span>${short || label}</span></button>`,
      )
      .join("");
  $(".list").innerHTML = data.items
    .map(
      ([label, copy], i) =>
        `<div class="item"><button aria-controls="item${i}" class="step"><span class="num">${i + 1}</span>${label}${icon("M9 5l7 7-7 7", 17)}</button><p id="item${i}">${copy}</p></div>`,
    )
    .join("");
  all(".step").forEach(
    (b, i) =>
      (b.onclick = () => {
        pause();
        select(i);
      }),
  );
  all(".pin").forEach(
    (b, i) =>
      (b.onclick = () => {
        pause();
        select(i);
      }),
  );
  $(".play").hidden = index !== 2;
  $(".peptide").hidden = index !== 1;
  zoom(1);
  select(0);
}
function select(j) {
  const data = topics[topic];
  step = (j + data.items.length) % data.items.length;
  all(".item").forEach((el, i) => {
    const on = i === step;
    el.classList.toggle("on", on);
    el.querySelector(".step").setAttribute("aria-pressed", on);
    el.querySelector("p").hidden = !on;
    all(".pin")[i].setAttribute("aria-pressed", on);
    all(".mark")[i].classList.toggle("chosen", on);
    all(".halo")[i].style.opacity = on ? "1" : "0";
  });
  if (topic === 2) $("#current").classList.toggle("pulse", !!timer);
  $(".slide span").textContent = step + 1 + " of " + data.items.length;
  $(".next").innerHTML =
    (step === data.items.length - 1 ? "Restart" : "Next") + forward;
  $(".prev").innerHTML = back + "Previous";
  $(".prev").disabled = step === 0;
  $("#live").textContent = data.items[step].slice(0, 2).join(". ");
  if (level > 1) center();
}
function center() {
  const [, , x, y] = topics[topic].items[step][2];
  view.scrollLeft = (art.offsetWidth * x) / 800 - view.clientWidth / 2;
  view.scrollTop = (art.offsetHeight * y) / 520 - view.clientHeight / 2;
}
function zoom(z) {
  level = Math.max(1, Math.min(3, z));
  view.style.aspectRatio = "800/520";
  art.style.width = level * 100 + "%";
  $(".scale").textContent = level * 100 + "%";
  $(".scale").setAttribute("aria-label", level * 100 + "% — reset zoom");
  $("#minus").disabled = level === 1;
  $("#plus").disabled = level === 3;
  center();
}
function pause() {
  clearInterval(timer);
  timer = null;
  $(".play").innerHTML = icon("M7 4L20 12 7 20Z") + "Play pathway";
  $("#current")?.classList.remove("pulse");
}
$(".play").onclick = () => {
  if (timer) {
    pause();
    return;
  }
  timer = setInterval(() => {
    select(step + 1);
    if (step === 3) pause();
  }, 5000);
  $(".play").innerHTML = icon("M8 4V20M16 4V20") + "Pause";
  select(step === 3 ? 0 : step);
};
$(".prev").onclick = () => {
  pause();
  select(step - 1);
};
$(".next").onclick = () => {
  pause();
  select(step + 1);
};
$(".labels").onclick = (e) => {
  const hide = art.classList.toggle("hide");
  e.currentTarget.setAttribute("aria-pressed", !hide);
};
$("#plus").onclick = () => zoom(level + 0.5);
$("#minus").onclick = () => zoom(level - 0.5);
$(".scale").onclick = () => zoom(1);
all("nav button").forEach((el, i) => (el.onclick = () => choose(i)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    pause();
    zoom(1);
  }
  if (
    !e.target.closest(".step,.pin") ||
    !["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)
  )
    return;
  e.preventDefault();
  pause();
  select(step + (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1));
  all(e.target.closest(".step") ? ".step" : ".pin")[step].focus();
});
window.addEventListener("resize", () => {
  if (level > 1) center();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pause();
});
$("#minus").innerHTML = icon("M5 12H19");
$("#plus").innerHTML = icon("M5 12H19M12 5V19");
choose(
  Math.max(
    0,
    source.findIndex((f) => "#" + f.slug === location.hash),
  ),
);
