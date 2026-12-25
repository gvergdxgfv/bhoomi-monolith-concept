const FLOORPLANS = {
  "2bhk": {
    code: "PLAN A-2B · ILLUSTRATIVE SVG",
    facing: "EAST / PARK FACING",
    tag: "URBAN SANCTUARY",
    title: "2 BHK Residence",
    price: "₹92 L*",
    desc: "Efficient cross-ventilated corner apartment featuring a recessed bronze deck, crisp kitchen-utility separation, and zero corridor waste.",
    specs: [
      ["Carpet Area", "940 sq.ft."],
      ["Super Built-Up", "1,280 sq.ft."],
      ["Balconies", "2 Wide Decks"],
      ["Floor Band", "Levels 4 – 20"]
    ],
    features: [
      "Living & dining span opens directly to a 5.5 ft deep sit-out deck",
      "En-suite master corner bedroom with dual-aspect daylight",
      "Dedicated wet utility & concealed AC ledge outside sightlines"
    ],
    svg: `
      <svg viewBox="0 0 440 280" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2 BHK schematic floor plan">
        <rect x="20" y="20" width="400" height="240" rx="4" stroke="#d4af72" stroke-width="2" fill="#101318"/>
        <rect x="28" y="28" width="170" height="122" stroke="rgba(242,239,233,0.42)" fill="rgba(212,175,114,0.06)"/>
        <rect x="204" y="28" width="132" height="122" stroke="rgba(242,239,233,0.42)" fill="rgba(255,255,255,0.02)"/>
        <rect x="342" y="28" width="70" height="122" stroke="#3fb984" stroke-dasharray="4 3" fill="rgba(63,185,132,0.06)"/>
        <rect x="28" y="156" width="132" height="96" stroke="rgba(242,239,233,0.42)" fill="rgba(255,255,255,0.02)"/>
        <rect x="166" y="156" width="110" height="96" stroke="rgba(242,239,233,0.42)" fill="rgba(255,255,255,0.02)"/>
        <rect x="282" y="156" width="130" height="96" stroke="rgba(242,239,233,0.42)" fill="rgba(212,175,114,0.04)"/>
        <text x="113" y="88" fill="#f2efe9" font-size="13" font-family="Inter, sans-serif" text-anchor="middle">LIVING / DINING</text>
        <text x="113" y="106" fill="#989da6" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle">19'6" × 12'0"</text>
        <text x="270" y="88" fill="#f2efe9" font-size="12" font-family="Inter, sans-serif" text-anchor="middle">KITCHEN</text>
        <text x="270" y="105" fill="#989da6" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle">11'0" × 10'0"</text>
        <text x="377" y="92" fill="#3fb984" font-size="10.5" font-family="JetBrains Mono, monospace" text-anchor="middle">DECK</text>
        <text x="94" y="202" fill="#f2efe9" font-size="12" font-family="Inter, sans-serif" text-anchor="middle">BEDROOM 2</text>
        <text x="94" y="218" fill="#989da6" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle">11'0" × 11'6"</text>
        <text x="221" y="202" fill="#f2efe9" font-size="11" font-family="Inter, sans-serif" text-anchor="middle">DRESS / BATH</text>
        <text x="347" y="202" fill="#d4af72" font-size="12" font-family="Inter, sans-serif" text-anchor="middle">MASTER SUITE</text>
        <text x="347" y="218" fill="#989da6" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle">13'0" × 12'0"</text>
      </svg>`
  },
  "3bhk": {
    code: "PLAN B-3B · ILLUSTRATIVE SVG",
    facing: "NORTH-EAST CORNER",
    tag: "SIGNATURE FLOOR PLATE",
    title: "3 BHK Corner Suite",
    price: "₹1.48 Cr*",
    desc: "Flagship family plate wrapped in 270-degree daylight, private foyer arrival, separate study alcove, and an expansive L-shaped skyline terrace.",
    specs: [
      ["Carpet Area", "1,460 sq.ft."],
      ["Super Built-Up", "1,980 sq.ft."],
      ["Terrace Deck", "L-Shaped Corner"],
      ["Floor Band", "Levels 6 – 28"]
    ],
    features: [
      "Private lift vestibule entry ensures zero shared corridor noise",
      "Three spacious bedrooms with acoustic glazing & walk-in niches",
      "Separate WFH study pocket + dry/wet modular kitchen zone"
    ],
    svg: `
      <svg viewBox="0 0 460 290" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3 BHK corner suite schematic floor plan">
        <rect x="20" y="18" width="420" height="252" rx="4" stroke="#d4af72" stroke-width="2" fill="#101318"/>
        <rect x="28" y="26" width="126" height="122" stroke="rgba(242,239,233,0.42)" fill="rgba(255,255,255,0.02)"/>
        <rect x="160" y="26" width="194" height="122" stroke="rgba(242,239,233,0.42)" fill="rgba(212,175,114,0.07)"/>
        <rect x="360" y="26" width="72" height="184" stroke="#3fb984" stroke-dasharray="4 3" fill="rgba(63,185,132,0.06)"/>
        <rect x="28" y="154" width="106" height="108" stroke="rgba(242,239,233,0.42)" fill="rgba(255,255,255,0.02)"/>
        <rect x="140" y="154" width="106" height="108" stroke="rgba(242,239,233,0.42)" fill="rgba(255,255,255,0.02)"/>
        <rect x="252" y="154" width="102" height="56" stroke="rgba(242,239,233,0.42)" fill="rgba(255,255,255,0.03)"/>
        <rect x="252" y="216" width="180" height="46" stroke="#d4af72" fill="rgba(212,175,114,0.08)"/>
        <text x="91" y="84" fill="#f2efe9" font-size="11.5" font-family="Inter, sans-serif" text-anchor="middle">BEDROOM 3</text>
        <text x="91" y="100" fill="#989da6" font-size="9.5" font-family="JetBrains Mono, monospace" text-anchor="middle">12'0" × 11'0"</text>
        <text x="257" y="82" fill="#f2efe9" font-size="13.5" font-family="Inter, sans-serif" text-anchor="middle">GRAND LIVING &amp; DINING</text>
        <text x="257" y="100" fill="#989da6" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle">23'0" × 14'0"</text>
        <text x="396" y="114" fill="#3fb984" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle" transform="rotate(-90 396 114)">SKYLINE DECK</text>
        <text x="81" y="206" fill="#f2efe9" font-size="11" font-family="Inter, sans-serif" text-anchor="middle">BEDROOM 2</text>
        <text x="193" y="206" fill="#f2efe9" font-size="11" font-family="Inter, sans-serif" text-anchor="middle">KITCHEN / UTIL</text>
        <text x="303" y="186" fill="#f2efe9" font-size="10.5" font-family="Inter, sans-serif" text-anchor="middle">STUDY ALCOVE</text>
        <text x="342" y="244" fill="#d4af72" font-size="12" font-family="Inter, sans-serif" text-anchor="middle">MASTER SUITE · 15'6" × 13'0"</text>
      </svg>`
  },
  "4bhk": {
    code: "PLAN C-4D · ILLUSTRATIVE SVG",
    facing: "360° TOP-BAND VIEW",
    tag: "CROWN COLLECTION",
    title: "4 BHK Sky Duplex",
    price: "₹2.85 Cr*",
    desc: "Two-level penthouse residence occupying the top architectural crown with double-height living volume, sculpted stair void, and private sky lounge.",
    specs: [
      ["Carpet Area", "2,620 sq.ft."],
      ["Super Built-Up", "3,450 sq.ft."],
      ["Ceiling Height", "Double Volume"],
      ["Availability", "Only 4 Units"]
    ],
    features: [
      "Dramatic 20 ft double-height living salon wrapped in curtain glass",
      "Internal sculptural staircase linking guest & private family levels",
      "Provision for plunge pool / landscaped sunset terrace lounge"
    ],
    svg: `
      <svg viewBox="0 0 460 290" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="4 BHK sky duplex schematic floor plan">
        <rect x="20" y="18" width="420" height="252" rx="4" stroke="#d4af72" stroke-width="2" fill="#101318"/>
        <rect x="28" y="26" width="198" height="236" stroke="rgba(212,175,114,0.4)" fill="rgba(212,175,114,0.04)"/>
        <rect x="236" y="26" width="196" height="236" stroke="rgba(212,175,114,0.4)" fill="rgba(255,255,255,0.02)"/>
        <text x="127" y="48" fill="#d4af72" font-size="10.5" font-family="JetBrains Mono, monospace" text-anchor="middle">LOWER LEVEL · HOSTING</text>
        <text x="334" y="48" fill="#d4af72" font-size="10.5" font-family="JetBrains Mono, monospace" text-anchor="middle">UPPER LEVEL · PRIVATE</text>
        <rect x="40" y="60" width="174" height="82" stroke="rgba(242,239,233,0.45)" fill="rgba(212,175,114,0.08)"/>
        <text x="127" y="98" fill="#f2efe9" font-size="12" font-family="Inter, sans-serif" text-anchor="middle">DOUBLE-HT SALON</text>
        <text x="127" y="114" fill="#989da6" font-size="9.5" font-family="JetBrains Mono, monospace" text-anchor="middle">24' × 16' · VOID</text>
        <rect x="40" y="150" width="84" height="58" stroke="rgba(242,239,233,0.38)"/>
        <text x="82" y="183" fill="#f2efe9" font-size="10" font-family="Inter, sans-serif" text-anchor="middle">KITCHEN</text>
        <rect x="130" y="150" width="84" height="58" stroke="rgba(242,239,233,0.38)"/>
        <text x="172" y="183" fill="#f2efe9" font-size="10" font-family="Inter, sans-serif" text-anchor="middle">GUEST BR</text>
        <rect x="40" y="216" width="174" height="36" stroke="#3fb984" stroke-dasharray="4 3" fill="rgba(63,185,132,0.06)"/>
        <text x="127" y="238" fill="#3fb984" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle">SUNSET TERRACE</text>
        <rect x="248" y="60" width="84" height="90" stroke="rgba(242,239,233,0.38)"/>
        <text x="290" y="109" fill="#f2efe9" font-size="10" font-family="Inter, sans-serif" text-anchor="middle">MASTER</text>
        <rect x="338" y="60" width="82" height="90" stroke="rgba(242,239,233,0.38)"/>
        <text x="379" y="109" fill="#f2efe9" font-size="10" font-family="Inter, sans-serif" text-anchor="middle">SUITE 2</text>
        <rect x="248" y="158" width="84" height="50" stroke="rgba(242,239,233,0.38)"/>
        <text x="290" y="187" fill="#f2efe9" font-size="10" font-family="Inter, sans-serif" text-anchor="middle">SUITE 3</text>
        <rect x="338" y="158" width="82" height="50" stroke="rgba(242,239,233,0.38)"/>
        <text x="379" y="187" fill="#f2efe9" font-size="10" font-family="Inter, sans-serif" text-anchor="middle">LOUNGE</text>
        <rect x="248" y="216" width="172" height="36" stroke="#3fb984" stroke-dasharray="4 3" fill="rgba(63,185,132,0.06)"/>
        <text x="334" y="238" fill="#3fb984" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle">PRIVATE SKY DECK</text>
      </svg>`
  }
};

const PLOTS = [
  { id: "P-01", size: "1,500 sq.ft.", dim: "30 × 50 ft", facing: "East · Corner", road: "18M Boulevard", price: "₹64.5 L*", status: "corner", label: "Corner Premium" },
  { id: "P-02", size: "1,200 sq.ft.", dim: "30 × 40 ft", facing: "East Facing", road: "18M Boulevard", price: "₹49.2 L*", status: "available", label: "Available" },
  { id: "P-03", size: "1,200 sq.ft.", dim: "30 × 40 ft", facing: "East Facing", road: "18M Boulevard", price: "₹49.2 L*", status: "reserved", label: "Reserved" },
  { id: "P-04", size: "1,650 sq.ft.", dim: "33 × 50 ft", facing: "North-East Park", road: "18M Boulevard", price: "₹71.8 L*", status: "corner", label: "Corner Premium" },
  { id: "P-05", size: "1,000 sq.ft.", dim: "25 × 40 ft", facing: "North Facing", road: "12M Internal", price: "₹39.5 L*", status: "available", label: "Available" },
  { id: "P-06", size: "1,000 sq.ft.", dim: "25 × 40 ft", facing: "North Facing", road: "12M Internal", price: "₹39.5 L*", status: "available", label: "Available" },
  { id: "P-07", size: "1,250 sq.ft.", dim: "25 × 50 ft", facing: "East Facing", road: "12M Internal", price: "₹48.9 L*", status: "reserved", label: "Reserved" },
  { id: "P-08", size: "1,800 sq.ft.", dim: "36 × 50 ft", facing: "Park · Corner", road: "12M Internal", price: "₹76.4 L*", status: "corner", label: "Corner Premium" },
  { id: "P-09", size: "1,125 sq.ft.", dim: "25 × 45 ft", facing: "West Facing", road: "12M Internal", price: "₹43.0 L*", status: "available", label: "Available" },
  { id: "P-10", size: "1,125 sq.ft.", dim: "25 × 45 ft", facing: "West Facing", road: "12M Internal", price: "₹43.0 L*", status: "reserved", label: "Reserved" },
  { id: "P-11", size: "1,350 sq.ft.", dim: "30 × 45 ft", facing: "East Facing", road: "12M Internal", price: "₹54.8 L*", status: "available", label: "Available" },
  { id: "P-12", size: "2,000 sq.ft.", dim: "40 × 50 ft", facing: "East · Boulevard", road: "18M + 12M", price: "₹88.0 L*", status: "corner", label: "Corner Premium" }
];

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navMobile = document.getElementById("navMobile");
menuToggle.addEventListener("click", () => {
  const open = navMobile.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navMobile.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navMobile.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

// Floor-plan switcher
function renderFloorPlan(key) {
  const p = FLOORPLANS[key];
  document.getElementById("fpCode").textContent = p.code;
  document.getElementById("fpFacing").textContent = p.facing;
  document.getElementById("fpSvgBox").innerHTML = p.svg;
  document.getElementById("fpTag").textContent = p.tag;
  document.getElementById("fpTitle").textContent = p.title;
  document.getElementById("fpPrice").innerHTML = `${p.price} <span>indicative concept guide</span>`;
  document.getElementById("fpDesc").textContent = p.desc;
  document.getElementById("fpSpecs").innerHTML = p.specs
    .map(([k, v]) => `<div class="fp-spec"><span>${k}</span><strong>${v}</strong></div>`)
    .join("");
  document.getElementById("fpList").innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");
  document.getElementById("fInterest").value = p.title;
}

document.querySelectorAll(".fp-tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    document.querySelectorAll(".fp-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderFloorPlan(tab.dataset.plan);
  })
);
renderFloorPlan("2bhk");

// Plot Matrix
let activePlot = PLOTS[0];
let activeFilter = "all";

function renderPlotGrid() {
  const grid = document.getElementById("plotGrid");
  grid.innerHTML = PLOTS.map((plot) => {
    const dim = activeFilter !== "all" && plot.status !== activeFilter;
    const sel = activePlot.id === plot.id;
    return `
      <button type="button" class="plot-tile ${plot.status} ${dim ? "dimmed" : ""} ${sel ? "selected" : ""}" data-id="${plot.id}">
        <span class="pt-id">${plot.id}</span>
        <span class="pt-size">${plot.size}</span>
        <span class="pt-tag">${plot.label}</span>
      </button>`;
  }).join("");
  grid.querySelectorAll(".plot-tile").forEach((btn) =>
    btn.addEventListener("click", () => {
      activePlot = PLOTS.find((x) => x.id === btn.dataset.id);
      renderPlotInspector();
      renderPlotGrid();
    })
  );
}

function renderPlotInspector() {
  const p = activePlot;
  const st = document.getElementById("piStatus");
  st.textContent = p.label.toUpperCase();
  st.className = `pi-status ${p.status}`;
  document.getElementById("piCode").textContent = `PLOT ${p.id} · ENCLAVE DEMO`;
  document.getElementById("piTitle").textContent = `${p.facing} Plot`;
  document.getElementById("piPrice").innerHTML = `${p.price} <span>indicative sample rate</span>`;
  document.getElementById("piSpecs").innerHTML = `
    <div class="fp-spec"><span>Plot Area</span><strong>${p.size}</strong></div>
    <div class="fp-spec"><span>Dimensions</span><strong>${p.dim}</strong></div>
    <div class="fp-spec"><span>Front Road</span><strong>${p.road}</strong></div>
    <div class="fp-spec"><span>Facing</span><strong>${p.facing}</strong></div>`;
  document.getElementById("piFeedback").textContent = "";
  document.getElementById("fInterest").value = `Plot ${p.id} (${p.size}, ${p.facing})`;
}

document.querySelectorAll(".pf-btn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pf-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderPlotGrid();
  })
);

document.getElementById("piCopyBtn").addEventListener("click", async () => {
  const p = activePlot;
  const draft = `Hi! I'm interested in Plot ${p.id} (${p.size}, ${p.dim}, ${p.facing}) — please share availability, approved map & pricing. [Bhoomi Monolith Concept Demo]`;
  const fb = document.getElementById("piFeedback");
  try {
    await navigator.clipboard.writeText(draft);
    fb.textContent = `Copied hold inquiry for ${p.id}!`;
  } catch {
    fb.textContent = draft;
  }
});

renderPlotGrid();
renderPlotInspector();

// Inquiry form
document.getElementById("inqForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const interest = document.getElementById("fInterest").value.trim();
  const mode = document.getElementById("fMode").value;
  const status = document.getElementById("formStatus");
  if (!name || phone.replace(/\D/g, "").length < 8) {
    status.style.color = "#e26d6d";
    status.textContent = "Please enter your name and a valid phone/WhatsApp number.";
    return;
  }
  status.style.color = "#3fb984";
  status.textContent = `Demo inquiry ready for ${name} (${phone}) — ${interest} via ${mode}. Ready to connect to WhatsApp or CRM webhook on live launch.`;
});
