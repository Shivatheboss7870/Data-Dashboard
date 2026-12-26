const $ = (id) => document.getElementById(id);
const esc = (v) =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const icon = (n) =>
  `<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`;
document
  .querySelectorAll("[data-i]")
  .forEach((i) => (i.outerHTML = icon(i.dataset.i)));
$("export").href = URL.createObjectURL(
  new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
);
const byName = new Map(records.map((r) => [r[0], r]));
let selected = records[0][0],
  chosen = records.slice(0, 2),
  category = "all";
const groups = [
  ["Policy basics", "book-open", 0, 7],
  ["Electricity duty & tariff", "zap", 7, 9],
  ["Renewable energy", "leaf", 9, 13],
  ["Open access", "network", 13, 16],
  ["Captive power", "factory", 16, 18],
  ["Supply infrastructure", "cable", 18, 21],
  ["Fiscal incentives", "badge-percent", 21, 24],
  ["Non-fiscal & other incentives", "building-2", 24, 27],
  ["Implementation status", "circle-check", 27, 28],
];
const display = (i) =>
  [
    "Minimum IT load (MW)",
    "Tariff subsidy (per kWh)",
    "Renewable energy share",
  ][[6, 8, 9].indexOf(i)] || fields[i];
function value(r, i) {
  let v = r[i].trim();
  if (!v) return '<span class="muted">Not Available</span>';
  let note = v.includes("?")
    ? "Verify currency symbol against the policy."
    : i === 6 && v.match(/150 or above/)
      ? "Verify unit. MW appears only in the column heading."
      : i === 14 && v.includes("100% intrastate")
        ? "Verify the interstate purchase terms."
        : i === 26 && v.endsWith("Building Norms:")
          ? "Building norms are not specified in this entry."
          : "";
  return esc(v) + (note ? '<span class="warn">' + note + "</span>" : "");
}
const modal = document.querySelector("dialog");
function openBox(title, html) {
  $("body").onchange = null;
  $("heading").textContent = title;
  $("body").innerHTML = html;
  modal.showModal();
}
$("close").onclick = () => modal.close();
$("source").onclick = () =>
  openBox(
    "Data source",
    `<b>State_Policies_Landscaping1.csv</b><p>${records.length} jurisdictions · 28 policy fields per record</p><p>The dashboard reproduces the supplied policy entries. Official document links and effective dates were not provided. Notification alone does not confirm current validity or implementation.</p><p>“Not Available” means a missing entry. “Not Specified” indicates an unstated provision. “Not Applicable” indicates an explicit exclusion.</p><p>Question marks in monetary amounts require verification. The tariff header also has an unresolved currency symbol.</p><p>Map adapted from <a href="https://github.com/covid19india/covid19india-react/blob/master/public/maps/india.json">COVID19India</a> for exploration only.</p>`,
  );
const metrics = [
  ["States & UTs covered", "map", "", records, 1],
  [
    "Notified policies",
    "file-check-2",
    "green",
    records.filter((r) => r[27].trim().toLowerCase() === "notified"),
    27,
  ],
  [
    "Electricity duty entries",
    "zap",
    "orange",
    records.filter((r) => r[7].trim()),
    7,
  ],
  [
    "Renewable energy entries",
    "leaf",
    "purple",
    records.filter((r) => r[9].trim()),
    9,
  ],
];
metrics.forEach(([title, symbol, color, rows, k], i) => {
  let b = document.createElement("button");
  b.className = "metric";
  b.innerHTML = `<span class="tile ${color}">${icon(symbol)}</span><span><b>${rows.length}${i ? "" : "<small> / " + geo.length + "</small>"}</b><label>${title}</label></span>`;
  b.onclick = () =>
    openBox(
      title,
      rows
        .map((r) => `<p><b>${esc(r[0])}</b><br>${value(r, k)}</p>`)
        .join("") || "No matching records",
    );
  $("metrics").append(b);
});
function find() {
  openBox(
    "Find a state or UT",
    '<input id="search" type="search" aria-label="Search states and UTs" placeholder="Search by name"><div id="results"></div>',
  );
  const search = $("search");
  search.oninput = () => {
    $("results").replaceChildren();
    for (let [n] of geo
      .filter(([n]) =>
        n.toLowerCase().includes(search.value.toLowerCase().trim()),
      )
      .sort(([a], [b]) => Number(byName.has(b)) - Number(byName.has(a)))) {
      let b = document.createElement("button");
      b.innerHTML =
        esc(n) +
        "<small>" +
        (byName.has(n) ? "Policy available" : "Not Available") +
        "</small>";
      b.onclick = () => {
        modal.close();
        select(n);
        reset();
      };
      $("results").append(b);
    }
    if (!$("results").children.length)
      $("results").textContent = "No matching states or UTs";
  };
  search.oninput();
  search.focus();
}
$("find").onclick = find;
const map = $("india");
let scale = 1,
  x = -35,
  y = -5,
  drag;
function zoom(f) {
  let next = Math.min(6, Math.max(1, scale * f));
  x += 285 * (1 / scale - 1 / next);
  y += 255 * (1 / scale - 1 / next);
  scale = next;
  x = Math.max(-35, Math.min(535 - 570 / scale, x));
  y = Math.max(-5, Math.min(505 - 510 / scale, y));
  map.setAttribute("viewBox", [x, y, 570 / scale, 510 / scale].join(" "));
  $("tip").hidden = true;
}
function reset() {
  zoom(0);
}
$("plus").onclick = () => zoom(1.4);
$("minus").onclick = () => zoom(1 / 1.4);
$("reset").onclick = reset;
map.onpointerdown = (e) => {
  drag = [e.clientX, e.clientY, x, y, e.target.closest("[data-n]")?.dataset.n];
  map.setPointerCapture(e.pointerId);
};
map.onpointermove = (e) => {
  if (drag) {
    let k = map.getScreenCTM().a;
    x = drag[2] - (e.clientX - drag[0]) / k;
    y = drag[3] - (e.clientY - drag[1]) / k;
    zoom(1);
    return;
  }
  let n = e.target.closest("[data-n]")?.dataset.n,
    t = $("tip");
  t.hidden = !n || byName.has(n);
  if (!t.hidden) {
    let rect = map.getBoundingClientRect();
    t.textContent = n;
    t.style.left =
      Math.max(4, Math.min(rect.width - 175, e.clientX - rect.left + 10)) +
      "px";
    t.style.top = Math.max(2, e.clientY - rect.top - 35) + "px";
  }
};
map.onpointerleave = () => ($("tip").hidden = true);
map.onpointercancel = () => (drag = null);
map.onpointerup = (e) => {
  if (
    drag &&
    drag[4] &&
    Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 6
  )
    select(drag[4]);
  drag = null;
};
function draw() {
  let labels = "";
  map.innerHTML =
    geo
      .map(([n, d, cx, cy], i) => {
        const active = n === selected,
          available = byName.has(n);
        const fill = active
          ? "#245fe5"
          : available
            ? "#12ac98"
            : ["#d4dfec", "#c9d6e7", "#dce5f0", "#cfdbea", "#d7e1ee"][i % 5];
        if (
          (available && records.length <= 2 && byName.has(selected)) ||
          active
        ) {
          let w = Math.min(310, n.length * 8 + 26),
            pos = Math.min(529 - w, Math.max(-30, cx - w / 2));
          labels += `<g data-n="${n}" class="pin"><path d="M${cx} ${cy}v-27" stroke="${fill}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="6" fill="${fill}" stroke="white" stroke-width="3"/><rect x="${pos}" y="${Math.max(1, cy - 56)}" width="${w}" height="30" rx="7"/><text x="${pos + w / 2}" y="${Math.max(21, cy - 36)}" text-anchor="middle">${n}</text></g>`;
        }
        const marker = [
          "Lakshadweep",
          "Andaman and Nicobar Islands",
          "Puducherry",
          "Chandigarh",
        ].includes(n)
          ? `<circle data-n="${n}" cx="${cx}" cy="${cy}" r="3" stroke="#99adc3" fill="${fill}" cursor="pointer"/>`
          : "";
        return `<path class="region"  aria-label="${n}" data-n="${n}" fill="${fill}" d="${d}"/>${marker}`;
      })
      .join("") + labels;
}
function select(n, initial = false) {
  selected = n;
  draw();
  $("tip").hidden = true;
  let r = byName.get(n);
  $("panel").innerHTML =
    `<div class="profile"><div class="row"><button id="pick">${icon("map-pin")}${n}${icon("chevron-down")}</button>${r && r[27] ? '<span class="tag">' + esc(r[27]) + "</span>" : ""}</div>` +
    (!r
      ? '<p><b>Not Available</b></p><p>This jurisdiction has no record in the current dataset. Coverage will expand as policies are added.</p><button class="primary" id="back">View covered states</button></div>'
      : `<p>${value(r, 1)}</p><div class="facts">${[
          ["calendar-days", "Policy year"],
          ["clock-3", "Validity"],
          ["landmark", "Nodal agency"],
        ]
          .map(
            ([ic, title], i) =>
              `<div class="fact">${icon(ic)}<div><small>${title}</small>${value(r, i + 2)}</div></div>`,
          )
          .join("")}</div></div>` +
        groups
          .slice(0, 8)
          .map(
            ([name, ic, start, end], i) =>
              `<details><summary>${icon(ic)}${i ? name : "Targets & eligibility"}${icon("chevron-down")}</summary><dl>${fields
                .slice(i ? start : 5, end)
                .map((_, j) => {
                  let k = (i ? start : 5) + j;
                  return `<dt>${display(k)}</dt><dd>${value(r, k)}</dd>`;
                })
                .join("")}</dl></details>`,
          )
          .join(""));
  $("pick").onclick = find;
  if (!r) $("back").onclick = find;
  if (!initial && matchMedia("(max-width:850px)").matches)
    $("panel").scrollIntoView({ block: "start" });
}
select(selected, true);
function renderComparison() {
  $("comparison").innerHTML =
    `<div class="row"><h2>Compare states</h2><select aria-label="Policy category" id="category"><option value="all">All categories</option>${groups.map(([title], i) => `<option value="${i}">${title}</option>`).join("")}</select><button class="outline" id="choose">Select states (${chosen.length})</button></div><div class="scroll"><table><thead><tr><th>Policy provision</th>${chosen.map((r) => "<th>" + esc(r[0]) + "</th>").join("")}</tr></thead><tbody>${groups
      .map(([name, ic, start, end], i) =>
        category === "all" || +category === i
          ? `<tr class="group"><th colspan="${chosen.length + 1}">${name}</th></tr>` +
            fields
              .slice(start, end)
              .map(
                (_, j) =>
                  `<tr><th>${display(start + j)}</th>${chosen.map((r) => "<td>" + value(r, start + j) + "</td>").join("")}</tr>`,
              )
              .join("")
          : "",
      )
      .join("")}</tbody></table></div>`;
  $("category").value = category;
  $("category").onchange = (e) => {
    category = e.target.value;
    renderComparison();
  };
  $("choose").onclick = () => {
    openBox(
      "Select at least two states",
      records
        .map(
          (r, i) =>
            `<label class="option"><input type="checkbox" value="${i}" ${chosen.includes(r) ? "checked" : ""}>${esc(r[0])}</label>`,
        )
        .join("") +
        '<button class="primary" id="apply">Apply selection</button>',
    );
    const options = () =>
      [...modal.querySelectorAll(":checked")].map((el) => records[el.value]);
    $("body").onchange = () => ($("apply").disabled = options().length < 2);
    $("body").onchange();
    $("apply").onclick = () => {
      chosen = options();
      modal.close();
      renderComparison();
    };
  };
}
for (let id of ["explore", "compare"])
  $(id).onclick = () => {
    const compare = id === "compare";
    $("comparison").hidden = !compare;
    $("explorer").hidden = compare;
    $("compare").classList.toggle("active", compare);
    $("explore").classList.toggle("active", !compare);
    if (compare) renderComparison();
  };
