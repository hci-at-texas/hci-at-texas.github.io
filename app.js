// Texas map + people directory. Data lives in data.js.

// Texas outline, projected to a 1000 x 946 box (equirectangular, scaled by cos 31°).
const TEXAS_PATH = "M370.9 10.0 L506.3 10.0 L506.3 179.0 L512.1 178.0 L528.8 194.7 L537.8 191.9 L561.6 192.8 L566.9 209.5 L582.0 208.6 L598.4 216.2 L613.1 215.3 L619.3 222.4 L628.7 214.3 L643.0 218.1 L649.1 227.7 L659.8 229.1 L665.5 241.0 L678.6 229.6 L696.2 236.3 L702.8 243.4 L711.3 240.1 L717.5 251.1 L736.3 231.5 L741.6 241.5 L758.0 241.5 L773.5 247.7 L779.3 255.4 L794.0 242.0 L810.0 237.7 L817.3 242.5 L834.9 233.9 L839.0 238.7 L858.2 239.1 L863.2 231.5 L882.4 240.1 L889.7 250.1 L918.4 259.7 L926.2 267.8 L940.9 263.5 L951.5 267.3 L951.5 313.6 L951.5 402.9 L967.9 422.0 L968.3 441.1 L988.8 476.4 L990.0 495.0 L982.2 517.4 L974.9 526.5 L977.3 538.4 L972.0 547.5 L977.7 564.2 L960.1 595.3 L966.7 603.8 L954.4 604.3 L915.5 616.3 L901.6 609.6 L899.2 595.3 L889.3 605.3 L882.4 602.9 L878.7 615.3 L886.5 620.6 L887.7 636.8 L873.8 654.0 L851.3 675.5 L806.3 698.4 L801.8 694.5 L788.3 700.3 L787.9 695.0 L769.4 698.8 L760.9 687.9 L755.5 690.3 L775.2 712.7 L760.9 719.8 L747.4 715.6 L745.3 731.3 L728.5 747.5 L711.3 777.6 L700.3 809.1 L692.1 806.7 L690.1 818.2 L698.7 815.3 L694.6 838.2 L688.8 839.2 L688.4 852.1 L695.4 859.2 L697.4 885.5 L705.6 894.6 L707.7 911.3 L714.2 926.1 L691.3 935.1 L681.9 923.7 L664.3 919.4 L641.0 920.3 L620.9 906.0 L605.8 904.6 L594.3 893.1 L578.8 889.3 L568.1 878.3 L561.2 852.1 L547.7 836.3 L549.3 823.0 L543.2 808.6 L545.2 796.2 L535.8 782.4 L528.0 781.0 L515.3 768.5 L511.3 752.8 L500.2 738.5 L484.2 726.5 L476.5 700.3 L469.1 693.1 L459.3 672.1 L456.0 654.9 L446.6 642.5 L430.6 631.5 L427.0 623.9 L412.2 617.2 L400.8 598.1 L368.0 593.8 L348.4 594.8 L331.6 588.1 L327.9 597.2 L309.9 600.0 L296.4 618.2 L288.2 647.3 L283.7 647.8 L273.5 665.0 L261.2 665.4 L242.8 652.1 L196.6 630.6 L187.6 619.1 L169.6 608.1 L156.9 583.3 L156.1 560.9 L143.4 542.7 L140.5 527.0 L132.3 517.0 L103.3 502.2 L87.7 482.1 L75.1 475.0 L61.6 457.8 L42.7 448.7 L29.6 425.8 L18.6 421.0 L10.0 411.0 L12.0 402.4 L277.2 402.4 L277.2 315.0 L278.8 226.7 L279.2 10.0 L282.1 10.0 L370.9 10.0Z";
const PROJ = { lonMin: -106.643603, latMax: 36.501861, k: 0.8571673, s: 87.159947, pad: 10 };
const project = (lat, lon) => [
  (lon - PROJ.lonMin) * PROJ.k * PROJ.s + PROJ.pad,
  (PROJ.latMax - lat) * PROJ.s + PROJ.pad,
];

const SVG_NS = "http://www.w3.org/2000/svg";
const peopleAt = (id) => PEOPLE.filter((p) => p.university === id);
const slug = (id) => "at-" + id;

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else node.setAttribute(k, v);
  }
  node.append(...children.filter((c) => c != null));
  return node;
}
function svg(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
}

function photo(person) {
  if (person.photo) return el("img", { src: person.photo, alt: "", loading: "lazy" });
  const initials = person.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
  return el("div", { class: "initials" }, initials.toUpperCase());
}
function personLink(person, ...children) {
  return person.website
    ? el("a", { href: person.website, target: "_blank", rel: "noopener" }, ...children)
    : el("div", {}, ...children);
}

/* ---------- map ---------- */
const map = document.getElementById("map");
const pop = el("div", { class: "pop", hidden: "" });
const root = svg("svg", { viewBox: "0 0 1000 946", role: "img", "aria-label": "Map of Texas with HCI universities" });
root.append(svg("path", { class: "state", d: TEXAS_PATH }));
map.append(root, pop);

let active = null;
let hideTimer = null;

function show(u, g) {
  clearTimeout(hideTimer);
  if (active === g) return;
  if (active) active.classList.remove("active");
  active = g;
  g.classList.add("active");

  const people = peopleAt(u.id);
  pop.replaceChildren(
    el("h3", {}, u.name),
    el("p", { class: "city" }, u.city + ", Texas"),
    el("ul", {}, ...people.map((p) =>
      el("li", {}, personLink(p, photo(p), el("div", {}, el("strong", {}, p.name), el("span", {}, p.department))))
    )),
    people.length > 4 ? el("a", { class: "all", href: "#" + slug(u.id) }, "see all " + people.length + " in the directory") : "",
  );
  const [x, y] = project(u.lat, u.lon);
  pop.hidden = false; // unhide first so the popover can be measured
  // Center over the dot, but keep the popover inside the map's width.
  const mapW = map.clientWidth;
  const half = Math.min(pop.offsetWidth || 280, mapW) / 2;
  pop.style.left = Math.max(half, Math.min(mapW - half, (x / 1000) * mapW)) + "px";
  pop.style.top = (y / 9.46) + "%";
  pop.classList.toggle("below", y < 420); // near the top of the map, open downward
}
function hideSoon() {
  clearTimeout(hideTimer);
  hideTimer = setTimeout(hide, 180);
}
function hide() {
  pop.hidden = true;
  if (active) active.classList.remove("active");
  active = null;
}

UNIVERSITIES.forEach((u) => {
  const [x, y] = project(u.lat, u.lon);
  const n = peopleAt(u.id).length;
  const left = u.labelSide === "left";
  const g = svg("g", { class: "site", tabindex: "0", role: "button", "aria-label": u.name + ", " + n + " people" });
  g.append(
    svg("circle", { class: "halo", cx: x, cy: y, r: 30 }),
    svg("circle", { class: "dot", cx: x, cy: y, r: 11 }),
  );
  const label = svg("text", { x: left ? x - 22 : x + 22, y: y + 8, "text-anchor": left ? "end" : "start" });
  label.textContent = u.short;
  g.append(label);

  g.addEventListener("mouseenter", () => show(u, g));
  g.addEventListener("mouseleave", hideSoon);
  g.addEventListener("focus", () => show(u, g));
  // Touch: a tap toggles. (Browsers fire mouseenter before click on tap,
  // so remember whether this site was open when the finger went down.)
  let wasOpen = false;
  g.addEventListener("pointerdown", () => { wasOpen = active === g; });
  g.addEventListener("click", () => (wasOpen ? hide() : show(u, g)));
  g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(u, g); } });
  root.append(g);
});

pop.addEventListener("mouseenter", () => clearTimeout(hideTimer));
pop.addEventListener("mouseleave", hideSoon);
document.addEventListener("click", (e) => { if (!map.contains(e.target)) hide(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });

/* ---------- directory ---------- */
const dir = document.getElementById("directory");
document.getElementById("count").textContent =
  PEOPLE.length + " people · " + UNIVERSITIES.length + " universities";

UNIVERSITIES.forEach((u) => {
  const people = peopleAt(u.id);
  if (!people.length) return;
  dir.append(el("section", { class: "group", id: slug(u.id) },
    el("h3", {}, u.name + " ", el("span", {}, "· " + u.city)),
    el("div", { class: "people-grid" }, ...people.map((p) =>
      personLink(p,
        el("div", { class: "person-photo" }, photo(p)),
        el("h4", {}, p.name),
        el("p", {}, p.department + ", " + u.short),
        p.keywords ? el("p", { class: "muted" }, p.keywords.join(", ")) : "",
      )
    )),
  ));
});
dir.querySelectorAll(".people-grid > *").forEach((c) => c.classList.add("person"));
