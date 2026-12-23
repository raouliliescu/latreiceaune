const MENU_ITEMS = [
  // LA CEAUN
  {
    id: "ceaun-gulas",
    category: "ceaun",
    categoryLabel: "La Ceaun",
    name: "Gulaș Boieresc de Vită la Ceaun",
    desc: "Pulpă de vită Black Angus, cartofi aurii, ardei copt pe grătar cu jar, chimen, boia afumată și găluște de casă, fiert domol 5 ore în ceaun pe arzător.",
    weight: "480g",
    method: "5h Ceaun pe Arzător",
    price: 58,
    image: "assets/ceaun-dish.jpg",
    featured: true
  },
  {
    id: "ceaun-mistret",
    category: "ceaun",
    categoryLabel: "La Ceaun",
    name: "Tocăniță de Mistreț cu Hribi și Vin Roșu",
    desc: "Carne fragedă de mistreț, hribi de pădure, sos redus de Fetească Neagră, fiartă domol la ceaun pe arzător și servită cu mămăliguță cremoasă și brânză de burduf.",
    weight: "450g",
    method: "Ceaun pe Arzător",
    price: 69,
    image: "assets/meniu/ceaun-mistret.jpg",
    featured: true
  },
  {
    id: "ceaun-fasole",
    category: "ceaun",
    categoryLabel: "La Ceaun",
    name: "Fasole la Ceaun cu Afumătură și Cârnați",
    desc: "Fasole boabe mare, costiță afumată în smoker, cârnați de porc ușor picanți și cimbru proaspăt, fiartă încet pe arzător și servită în pâine rumenită pe plită.",
    weight: "520g",
    method: "Ceaun + Afumătură",
    price: 46,
    image: "assets/meniu/ceaun-fasole.jpg",
    featured: false
  },
  {
    id: "ceaun-saramura",
    category: "ceaun",
    categoryLabel: "La Ceaun",
    name: "Saramură de Pui de Curte la Ceaun",
    desc: "Pui crescut lent și legume coapte pe grătarul cu jar de lemne, usturoi zdrobit, ardei iute, leuștean verde și mămăligă rumenită pe plita cu lemne.",
    weight: "450g",
    method: "Grătar Jar + Plită",
    price: 49,
    image: "assets/meniu/ceaun-saramura.jpg",
    featured: false
  },
  {
    id: "ceaun-iahnie-miel",
    category: "ceaun",
    categoryLabel: "La Ceaun",
    name: "Tocană Haiducească de Miel",
    desc: "Spată de miel tăiată mare, roșii coapte, rozmarin, vin alb sec și ardei kapia copți pe grătarul cu lemne, fiartă încet la ceaun pe arzător.",
    weight: "460g",
    method: "4h Ceaun pe Arzător",
    price: 66,
    image: "assets/meniu/ceaun-iahnie-miel.jpg",
    featured: false
  },

  // SMOKER LOW & SLOW
  {
    id: "smoker-brisket",
    category: "smoker",
    categoryLabel: "Smoker Low & Slow",
    name: "Brisket de Vită Afumat 14 Ore",
    desc: "Piept de vită Black Angus cu crustă groasă de piper negru măcinat și sare de mare, afumat la 115°C pe lemn de stejar până se topește.",
    weight: "300g",
    method: "14h Stejar",
    price: 84,
    image: "assets/meniu/smoker-brisket.jpg",
    featured: true
  },
  {
    id: "smoker-coaste",
    category: "smoker",
    categoryLabel: "Smoker Low & Slow",
    name: "Coaste de Porc St. Louis Glazurate",
    desc: "Coaste cărnoase afumate 6 ore la lemn de cireș, glazurate la final cu sos artizanal de bourbon, miere polifloră și muștar.",
    weight: "550g",
    method: "6h Lemn Cireș",
    price: 68,
    image: "assets/meniu/smoker-coaste.jpg",
    featured: true
  },
  {
    id: "smoker-pulled-pork",
    category: "smoker",
    categoryLabel: "Smoker Low & Slow",
    name: "Pulled Pork la Smoker & Chiflă Brioche",
    desc: "Ceafă de porc trasă fâșii după 12 ore de fum aromat, salată coleslaw crocantă, castraveți murați și sos BBQ de casă.",
    weight: "380g",
    method: "12h Fum Fag",
    price: 52,
    image: "assets/meniu/smoker-pulled-pork.jpg",
    featured: false
  },
  {
    id: "smoker-pastrama",
    category: "smoker",
    categoryLabel: "Smoker Low & Slow",
    name: "Pastramă de Oaie Afumată la Cald",
    desc: "Pastramă maturată 72h în condimente și vin, afumată în smoker și trasă scurt pe grătarul cu jar sau plita cu lemne, servită cu mămăligă și mujdei copt.",
    weight: "350g",
    method: "Smoker + Grătar",
    price: 64,
    image: "assets/meniu/smoker-pastrama.jpg",
    featured: false
  },
  {
    id: "smoker-pulpa-porc",
    category: "smoker",
    categoryLabel: "Smoker Low & Slow",
    name: "Pulpă Întreagă de Porc Gătită Lent",
    desc: "Pulpă întreagă cu os și șorici, ținută 24h în saramură cu usturoi și ienibahar, afumată 4h la lemn de cireș și coaptă lent la cuptor în vin alb până devine fragedă și crocantă.",
    weight: "~2.4 kg (3-4 Persoane)",
    method: "4h Smoker + 3.5h Cuptor",
    price: 225,
    image: "assets/meniu/smoker-pulpa-porc.jpg",
    featured: true
  },
  {
    id: "smoker-platou",
    category: "smoker",
    categoryLabel: "Smoker Low & Slow",
    name: "Platoul „Focul cel Mare” (2-3 Persoane)",
    desc: "Brisket 14h, coaste St. Louis, pulled pork, cârnați afumați fripți pe grătarul cu jar, cartofi copți pe plita cu lemne, murături asortate și 3 sosuri artizanale.",
    weight: "1.4 kg",
    method: "Smoker + Grătar",
    price: 185,
    image: "assets/smoker-platter.jpg",
    featured: true
  },

  // CIOLANE DE PORC
  {
    id: "ciolan-crocant",
    category: "ciolan",
    categoryLabel: "Ciolane de Porc",
    name: "Ciolan de Porc Crocant",
    desc: "Ciolan întreg de porc gătit lent până la frăgezire completă și rumenit intens pentru șorici auriu și crocant, servit fierbinte pe tocător de lemn.",
    weight: "~950g",
    method: "Șorici Crocant",
    price: 60,
    image: "assets/ciolan.jpeg",
    video: "assets/ciolan.mp4",
    featured: true
  },
  {
    id: "ciolan-paine-bere",
    category: "ciolan",
    categoryLabel: "Ciolane de Porc",
    name: "Ciolan Fiert în Bere, Servit în Pâine",
    desc: "Ciolan întreg fiert domol în bere cu usturoi, ienibahar și cimbru, rumenit scurt și așezat în pâine rotundă de casă scobită pe plită. Servit cu sau fără mujdei proaspăt de usturoi.",
    weight: "~1.2 kg",
    method: "Fiert în Bere + Pâine",
    price: 78,
    image: "assets/meniu/ciolan-paine-bere.jpg",
    featured: true
  },
  {
    id: "ciolan-bere",
    category: "ciolan",
    categoryLabel: "Ciolane de Porc",
    name: "Ciolan Glazurat cu Bere Neagră și Miere",
    desc: "Ciolan fraged, glazurat în ultimele 45 minute cu reducție de bere neagră stout, cimbru și miere de salcâm, cu piure de cartofi cu usturoi copt.",
    weight: "~950g",
    method: "Glazură Stout",
    price: 84,
    image: "assets/meniu/ciolan-bere.jpg",
    featured: true
  },
  {
    id: "ciolan-fasole",
    category: "ciolan",
    categoryLabel: "Ciolane de Porc",
    name: "Ciolan Haiducesc cu Fasole la Ceaun",
    desc: "Ciolan afumat la cald și tăiat felii groase, așezat peste fasole fiartă la ceaun pe arzător cu ceapă roșie murată și ardei iute copt pe grătar.",
    weight: "~1.2 kg",
    method: "Smoker + Ceaun",
    price: 82,
    image: "assets/meniu/ciolan-fasole.jpg",
    featured: false
  },
  {
    id: "ciolan-iute",
    category: "ciolan",
    categoryLabel: "Ciolane de Porc",
    name: "Ciolan Picant „Jar Iute”",
    desc: "Crustă crocantă de boia afumată, fulgi de chili și piper, servit cu cartofi zdrobiți pe plita cu lemne și sos răcoritor de iaurt cu verdețuri.",
    weight: "~1.0 kg",
    method: "Fum & Chili",
    price: 81,
    image: "assets/meniu/ciolan-iute.jpg",
    featured: false
  },

  // GARNITURI & SOSURI
  {
    id: "garn-cartofi",
    category: "garnituri",
    categoryLabel: "Garnituri & Sosuri",
    name: "Cartofi Copți pe Plită cu Unt și Usturoi",
    desc: "Cartofi noi copți și sparți pe plita cu lemne, unși cu unt aromatizat cu verdeață și sare afumată.",
    weight: "250g",
    method: "Plită cu Lemne",
    price: 19,
    image: "assets/meniu/garn-cartofi.jpg",
    featured: false
  },
  {
    id: "garn-varza",
    category: "garnituri",
    categoryLabel: "Garnituri & Sosuri",
    name: "Varză Călită Leneșă cu Afumătură",
    desc: "Varză murată tocată fin, călită lent în ceaun pe arzător cu afumătură din smoker, cimbru, foi de dafin și boia dulce.",
    weight: "280g",
    method: "Ceaun pe Arzător",
    price: 22,
    image: "assets/meniu/garn-varza.jpg",
    featured: false
  },
  {
    id: "garn-mamaliga",
    category: "garnituri",
    categoryLabel: "Garnituri & Sosuri",
    name: "Mămăligă Cremă cu Brânză de Burduf",
    desc: "Mălai de moară fiert la ceaun pe arzător cu unt și brânză veche de burduf în coajă de brad.",
    weight: "300g",
    method: "Ceaun pe Arzător",
    price: 21,
    image: "assets/meniu/garn-mamaliga.jpg",
    featured: false
  },
  {
    id: "garn-muraturi",
    category: "garnituri",
    categoryLabel: "Garnituri & Sosuri",
    name: "Murături de Casă Asortate",
    desc: "Gogonele, castraveți în saramură, conopidă și varză roșie murată din cămara proprie.",
    weight: "250g",
    method: "Cămară Proprie",
    price: 18,
    image: "assets/meniu/garn-muraturi.jpg",
    featured: false
  },
  {
    id: "garn-sosuri",
    category: "garnituri",
    categoryLabel: "Garnituri & Sosuri",
    name: "Trio de Sosuri Artizanale",
    desc: "Sos BBQ Bourbon afumat, cremă de hrean cu smântână și mujdei de usturoi copt.",
    weight: "150g",
    method: "Rețetă Proprie",
    price: 15,
    image: "assets/meniu/garn-sosuri.jpg",
    featured: false
  },

  // BĂUTURI ARTIZANALE
  {
    id: "drink-amber",
    category: "bauturi",
    categoryLabel: "Băuturi Artizanale",
    name: "Bere Artizanală „Fum de Fag” (Amber Ale)",
    desc: "Bere nepasteurizată cu note caramelizate și final echilibrat de hamei, ideală lângă ciolan.",
    weight: "500ml",
    method: "Microberărie",
    price: 22,
    image: "assets/meniu/drink-amber.jpg",
    featured: false
  },
  {
    id: "drink-stout",
    category: "bauturi",
    categoryLabel: "Băuturi Artizanale",
    name: "Bere Neagră Artizanală Stout",
    desc: "Note intense de malț prăjit, cafea și ciocolată amăruie – partenerul perfect pentru brisket.",
    weight: "500ml",
    method: "Microberărie",
    price: 24,
    image: "assets/meniu/drink-stout.jpg",
    featured: false
  },
  {
    id: "drink-limonada",
    category: "bauturi",
    categoryLabel: "Băuturi Artizanale",
    name: "Limonadă cu Cătină, Miere și Rozmarin",
    desc: "Răcoritoare, ușor acrișoară, preparată zilnic cu lămâi proaspete și cătină presată la rece.",
    weight: "450ml",
    method: "Fără Zahăr Rafinat",
    price: 21,
    image: "assets/meniu/drink-limonada.jpg",
    featured: false
  },
  {
    id: "drink-feteasca",
    category: "bauturi",
    categoryLabel: "Băuturi Artizanale",
    name: "Fetească Neagră Baricată (Pahar)",
    desc: "Vin roșu catifelat cu arome de prune afumate, piper negru și lemn de stejar.",
    weight: "150ml",
    method: "Dealu Mare",
    price: 26,
    image: "assets/meniu/drink-feteasca.jpg",
    featured: false
  }
];

const menuGrid = document.getElementById("menuGrid");
const filterTabs = document.querySelectorAll(".filter-tab");
const searchInput = document.getElementById("menuSearchInput");

const trayDrawer = document.getElementById("trayDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const openTrayBtn = document.getElementById("openTrayBtn");
const closeTrayBtn = document.getElementById("closeTrayBtn");
const trayItemsContainer = document.getElementById("trayItemsContainer");
const trayCountEl = document.getElementById("trayCount");
const trayTotalEl = document.getElementById("trayTotal");
const sendTrayToReserveBtn = document.getElementById("sendTrayToReserveBtn");
const clearTrayBtn = document.getElementById("clearTrayBtn");

const toastEl = document.getElementById("toast");
const siteHeader = document.getElementById("siteHeader");
const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");
const reserveForm = document.getElementById("reserveForm");
const reserveConfirmation = document.getElementById("reserveConfirmation");
const reserveNotes = document.getElementById("reserveNotes");
const reserveDate = document.getElementById("reserveDate");

const TRAY_STORAGE_KEY = "ltc_tray";
const PREORDER_FLAG_KEY = "ltc_attach_preorder";
const VALID_CATEGORIES = ["all", "ceaun", "smoker", "ciolan", "garnituri", "bauturi"];

let activeCategory = "all";
let searchQuery = "";
let tray = loadTray();

function loadTray() {
  try {
    const raw = localStorage.getItem(TRAY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTray() {
  try {
    localStorage.setItem(TRAY_STORAGE_KEY, JSON.stringify(tray));
  } catch {
    // Ignore storage errors
  }
}

function getPreorderSummary() {
  const summary = tray.map((i) => `${i.qty}× ${i.name}`).join(", ");
  const total = tray.reduce((s, i) => s + i.price * i.qty, 0);
  return `Precomandă preparate: ${summary} (Total estimat: ${total} lei).`;
}

// Set default reservation date to today
if (reserveDate) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  reserveDate.value = `${yyyy}-${mm}-${dd}`;
  reserveDate.min = `${yyyy}-${mm}-${dd}`;
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function renderVideoMediaAttrs(item) {
  if (!item.video) return "";
  return `data-video="${escapeHtml(item.video)}" data-video-title="${escapeHtml(item.name)}" tabindex="0" role="button" aria-label="Deschide video pentru ${escapeHtml(item.name)}"`;
}

function renderMenu() {
  if (!menuGrid) return;
  const query = searchQuery.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const matchSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted); background: var(--bg-card); border-radius: var(--radius-md); border: 1px dashed var(--border-subtle);">
        Nu am găsit preparate pentru căutarea „${escapeHtml(searchQuery)}”. Încearcă „ciolan”, „brisket” sau „ceaun”.
      </div>
    `;
    return;
  }

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card ${item.featured ? "featured" : ""}">
        <div class="menu-card-media ${item.video ? "has-video" : ""}" ${renderVideoMediaAttrs(item)}>
          <img src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" />
          ${item.video ? '<span class="video-badge" aria-hidden="true">▶ Video</span>' : ""}
        </div>
        <div class="menu-card-content">
          <div>
            <div class="menu-badges">
              <span class="badge">${item.categoryLabel}</span>
              <span class="badge badge-method">${item.method}</span>
              ${item.featured ? '<span class="badge badge-house">Recomandarea Casei</span>' : ""}
            </div>
            <div class="menu-card-top">
              <h3>${item.name}</h3>
              <span class="menu-price">${item.price} lei</span>
            </div>
            <p class="menu-desc">${item.desc}</p>
          </div>
          <div class="menu-card-bottom">
            <span class="menu-weight">Porție: ${item.weight}</span>
            <div class="menu-card-actions">
              <a class="recipe-btn" href="reteta.html?id=${encodeURIComponent(item.id)}">
                Vezi Rețeta
              </a>
              <button class="add-btn" type="button" data-id="${item.id}">
                + Adaugă în selecție
              </button>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function setCategory(cat) {
  if (!VALID_CATEGORIES.includes(cat)) return;
  activeCategory = cat;
  filterTabs.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === cat);
  });
  renderMenu();
}

filterTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    setCategory(btn.dataset.category);
  });
});

// Quick filter buttons from the 3 Pillars section (if present on same page)
document.querySelectorAll("[data-jump-category]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.jumpCategory;
    if (menuGrid) {
      setCategory(cat);
      document.getElementById("meniu").scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `meniu.html?categorie=${encodeURIComponent(cat)}`;
    }
  });
});

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });
}

function addItemToTray(itemId) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;

  const existing = tray.find((t) => t.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    tray.push({ ...item, qty: 1 });
  }
  saveTray();
  renderTray();
  showToast(`Adăugat: ${item.name}`);
}

if (menuGrid) {
  menuGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-btn");
    if (!btn) return;
    addItemToTray(btn.dataset.id);
  });
}

function renderTray() {
  if (!trayCountEl || !trayTotalEl || !trayItemsContainer) return;
  const totalCount = tray.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = tray.reduce((sum, item) => sum + item.price * item.qty, 0);

  trayCountEl.textContent = totalCount;
  trayTotalEl.textContent = `${totalPrice} lei`;

  if (tray.length === 0) {
    trayItemsContainer.innerHTML = `
      <div class="empty-tray">
        <p style="font-size: 1.05rem; color: var(--text-secondary); margin-bottom: 0.4rem;">Selecția ta este goală</p>
        <p style="font-size: 0.88rem;">Alege preparate la ceaun, din smoker sau ciolane de porc din meniu pentru a calcula nota sau a le precomanda la masă.</p>
      </div>
    `;
    return;
  }

  trayItemsContainer.innerHTML = `
    <div class="tray-items">
      ${tray
        .map(
          (item) => `
        <div class="tray-item">
          <div class="tray-item-info">
            <strong>${item.name}</strong>
            <span>${item.price} lei × ${item.qty} = ${item.price * item.qty} lei</span>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" type="button" data-action="dec" data-id="${item.id}" aria-label="Scade cantitatea">−</button>
            <span class="font-mono" style="min-width: 18px; text-align: center;">${item.qty}</span>
            <button class="qty-btn" type="button" data-action="inc" data-id="${item.id}" aria-label="Crește cantitatea">+</button>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

if (trayItemsContainer) {
  trayItemsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".qty-btn");
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    const idx = tray.findIndex((i) => i.id === id);
    if (idx === -1) return;

    if (action === "inc") {
      tray[idx].qty += 1;
    } else if (action === "dec") {
      tray[idx].qty -= 1;
      if (tray[idx].qty <= 0) tray.splice(idx, 1);
    }
    saveTray();
    renderTray();
  });
}

function openDrawer() {
  if (!trayDrawer || !drawerBackdrop) return;
  trayDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
}

function closeDrawer() {
  if (!trayDrawer || !drawerBackdrop) return;
  trayDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
}

if (openTrayBtn) openTrayBtn.addEventListener("click", openDrawer);
if (closeTrayBtn) closeTrayBtn.addEventListener("click", closeDrawer);
if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

if (clearTrayBtn) {
  clearTrayBtn.addEventListener("click", () => {
    tray = [];
    saveTray();
    renderTray();
    showToast("Selecția a fost golită.");
  });
}

if (sendTrayToReserveBtn) {
  sendTrayToReserveBtn.addEventListener("click", () => {
    if (tray.length === 0) {
      showToast("Adaugă cel puțin un preparat mai întâi.");
      return;
    }
    if (reserveNotes) {
      reserveNotes.value = getPreorderSummary();
      closeDrawer();
      document.getElementById("rezervare").scrollIntoView({ behavior: "smooth" });
      showToast("Selecția a fost atașată formularului de rezervare!");
    } else {
      try {
        localStorage.setItem(PREORDER_FLAG_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      window.location.href = "index.html#rezervare";
    }
  });
}

// Header scroll effect
const recipeContainer = document.getElementById("recipeContainer");
const isSubpage = Boolean(document.querySelector(".page-hero") || recipeContainer);
if (siteHeader && !isSubpage) {
  window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 30);
  });
}

// Mobile menu toggle
if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-open");
  });

  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("mobile-open"));
  });
}

// Reservation submission
if (reserveForm && reserveConfirmation) {
  reserveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reserveName").value.trim();
    const guests = document.getElementById("reserveGuests").value;
    const date = document.getElementById("reserveDate").value;
    const time = document.getElementById("reserveTime").value;
    const zone = document.getElementById("reserveZone").value;

    reserveConfirmation.innerHTML = `
      <strong>Rezervare înregistrată pentru ${escapeHtml(name)}!</strong><br>
      Vă așteptăm pe <strong>${date}</strong> la ora <strong>${time}</strong> (${guests} persoane, zonă: ${escapeHtml(zone)}).
      Ceaunul și smoker-ul vor fi pregătite!
    `;
    reserveConfirmation.classList.add("visible");
    showToast("Rezervarea a fost confirmată!");
  });
}

// Apply category from URL (?categorie=...) when on meniu.html
if (menuGrid) {
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get("categorie");
  if (initialCat && VALID_CATEGORIES.includes(initialCat)) {
    setCategory(initialCat);
  } else {
    renderMenu();
  }
}

// Attach pending preorder when redirected from meniu.html to index.html#rezervare
if (reserveNotes) {
  try {
    if (localStorage.getItem(PREORDER_FLAG_KEY) === "1") {
      localStorage.removeItem(PREORDER_FLAG_KEY);
      if (tray.length > 0) {
        reserveNotes.value = getPreorderSummary();
        showToast("Selecția a fost atașată formularului de rezervare!");
      }
    }
  } catch {
    // Ignore storage errors
  }
}

function renderRecipePage() {
  if (!recipeContainer) return;
  const recipesMap = typeof RECIPES !== "undefined" ? RECIPES : {};
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const item = id ? MENU_ITEMS.find((m) => m.id === id) : null;
  const recipe = item ? recipesMap[item.id] : null;

  if (!item || !recipe) {
    const categories = [
      { key: "ceaun", title: "Mâncare la Ceaun" },
      { key: "smoker", title: "Smoker Low & Slow" },
      { key: "ciolan", title: "Ciolane de Porc" },
      { key: "garnituri", title: "Garnituri & Sosuri" },
      { key: "bauturi", title: "Băuturi Artizanale" }
    ];

    recipeContainer.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <div class="recipe-breadcrumb">
            <div class="recipe-breadcrumb-links">
              <a href="meniu.html" class="btn btn-outline btn-sm">← Înapoi la Meniu</a>
              <a href="index.html" class="btn btn-outline btn-sm">Acasă</a>
            </div>
          </div>
          <div class="section-header" style="margin-bottom: 0;">
            <div class="eyebrow">Cartea de Rețete La Trei Ceaune</div>
            <h1>Toate rețetele noastre, pas cu pas</h1>
            <p>
              Selectează orice preparat de mai jos pentru a vedea ingredientele, cantitățile exacte, metoda de gătire și timpii necesari.
            </p>
          </div>
        </div>
      </section>
      <section class="section section-subpage">
        <div class="container">
          ${categories
            .map((cat) => {
              const items = MENU_ITEMS.filter((m) => m.category === cat.key);
              return `
                <div class="directory-group">
                  <h2>${cat.title}</h2>
                  <div class="related-grid">
                    ${items
                      .map((m) => {
                        const r = recipesMap[m.id];
                        return `
                          <article class="related-card">
                            <div>
                              <div class="related-media ${m.video ? "has-video" : ""}" ${renderVideoMediaAttrs(m)}>
                                <img src="${m.image}" alt="${escapeHtml(m.name)}" loading="lazy" />
                                ${m.video ? '<span class="video-badge" aria-hidden="true">▶ Video</span>' : ""}
                              </div>
                              <div class="menu-badges">
                                <span class="badge badge-method">${m.method}</span>
                                ${r ? `<span class="badge">Total: ${r.totalTime}</span>` : ""}
                              </div>
                              <h3>${m.name}</h3>
                            </div>
                            <div class="related-meta">
                              <span>${m.weight} • ${m.price} lei</span>
                              <a class="recipe-btn" href="reteta.html?id=${encodeURIComponent(m.id)}">Vezi Rețeta →</a>
                            </div>
                          </article>
                        `;
                      })
                      .join("")}
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </section>
    `;
    return;
  }

  document.title = `${item.name} — Rețetă Completă | La Trei Ceaune`;

  const relatedItems = MENU_ITEMS.filter((m) => m.category === item.category && m.id !== item.id).slice(0, 3);

  recipeContainer.innerHTML = `
    <section class="page-hero">
      <div class="container">
        <div class="recipe-breadcrumb">
          <div class="recipe-breadcrumb-links">
            <a href="meniu.html?categorie=${encodeURIComponent(item.category)}" class="btn btn-outline btn-sm">← Înapoi la Meniu</a>
            <a href="reteta.html" class="btn btn-outline btn-sm">Toate Rețetele</a>
          </div>
        </div>

        <div class="recipe-hero-header">
          <div style="max-width: 720px;">
            <div class="menu-badges" style="margin-bottom: 0.9rem;">
              <span class="badge">${item.categoryLabel}</span>
              <span class="badge badge-method">${item.method}</span>
              ${item.featured ? '<span class="badge badge-house">Recomandarea Casei</span>' : ""}
            </div>
            <h1>${item.name}</h1>
            <p style="color: var(--text-secondary); font-size: 1.05rem; margin-top: 0.5rem;">${item.desc}</p>
          </div>

          <div class="recipe-hero-meta">
            <div class="recipe-hero-photo ${item.video ? "has-video" : ""}" ${renderVideoMediaAttrs(item)}>
              <img src="${item.image}" alt="${escapeHtml(item.name)}" />
              ${item.video ? '<span class="video-badge" aria-hidden="true">▶ Video</span>' : ""}
            </div>
            <span class="recipe-price-pill">${item.price} lei / ${item.weight}</span>
            <button class="btn btn-primary btn-sm add-btn" type="button" data-id="${item.id}">
              + Adaugă în selecție
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-subpage">
      <div class="container">
        <div class="recipe-metrics">
          <div class="metric-card">
            <span class="metric-label">Timp Pregătire / Marinare</span>
            <span class="metric-value">${recipe.prepTime}</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Timp Gătire / Maturare</span>
            <span class="metric-value">${recipe.cookTime}</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Timp Total</span>
            <span class="metric-value" style="color: var(--gold);">${recipe.totalTime}</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Temperatură &amp; Metodă</span>
            <span class="metric-value">${recipe.temperature}</span>
          </div>
        </div>

        <div class="recipe-layout">
          <aside class="ingredients-card">
            <h2>Ingrediente &amp; Cantități</h2>
            <p class="ingredients-yield">Randament: ${recipe.yield}</p>
            <ul class="ingredients-list">
              ${recipe.ingredients
                .map(
                  (ing) => `
                <li class="ingredient-row">
                  <span class="ingredient-name">${ing.item}</span>
                  <span class="ingredient-qty">${ing.qty}</span>
                </li>
              `
                )
                .join("")}
            </ul>
          </aside>

          <div class="steps-panel">
            <div>
              <h2>Metodă de Preparare</h2>
              <p class="steps-subtitle">${recipe.methodDetail}</p>
            </div>

            <div class="steps-list">
              ${recipe.steps
                .map(
                  (step, index) => `
                <article class="step-card">
                  <div class="step-num">${index + 1}</div>
                  <div>
                    <div class="step-head">
                      <h3>${step.title}</h3>
                      <span class="step-time">${step.time}</span>
                    </div>
                    <p class="step-desc">${step.desc}</p>
                  </div>
                </article>
              `
                )
                .join("")}
            </div>

            ${
              recipe.tip
                ? `
              <div class="recipe-tip">
                <strong>Sfatul Bucătarului / Pitmaster-ului</strong>
                <p>${recipe.tip}</p>
              </div>
            `
                : ""
            }
          </div>
        </div>

        ${
          relatedItems.length > 0
            ? `
          <div class="related-section">
            <h2>Alte rețete din categoria ${item.categoryLabel}</h2>
            <div class="related-grid">
              ${relatedItems
                .map((rel) => {
                  const relRecipe = recipesMap[rel.id];
                  return `
                    <article class="related-card">
                      <div>
                        <div class="related-media ${rel.video ? "has-video" : ""}" ${renderVideoMediaAttrs(rel)}>
                          <img src="${rel.image}" alt="${escapeHtml(rel.name)}" loading="lazy" />
                          ${rel.video ? '<span class="video-badge" aria-hidden="true">▶ Video</span>' : ""}
                        </div>
                        <div class="menu-badges">
                          <span class="badge badge-method">${rel.method}</span>
                          ${relRecipe ? `<span class="badge">${relRecipe.totalTime}</span>` : ""}
                        </div>
                        <h3>${rel.name}</h3>
                      </div>
                      <div class="related-meta">
                        <span>${rel.weight} • ${rel.price} lei</span>
                        <a class="recipe-btn" href="reteta.html?id=${encodeURIComponent(rel.id)}">Vezi Rețeta →</a>
                      </div>
                    </article>
                  `;
                })
                .join("")}
            </div>
          </div>
        `
            : ""
        }
      </div>
    </section>
  `;

  recipeContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-btn");
    if (!btn) return;
    addItemToTray(btn.dataset.id);
  });
}

renderRecipePage();
renderTray();

// Touch/click toggle for jar detail popup (hover handles desktop automatically)
const jarCards = document.querySelectorAll(".jar-card");
if (jarCards.length > 0) {
  jarCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      e.stopPropagation();
      const wasOpen = card.classList.contains("is-open");
      jarCards.forEach((c) => c.classList.remove("is-open"));
      if (!wasOpen) card.classList.add("is-open");
    });
  });

  document.addEventListener("click", () => {
    jarCards.forEach((c) => c.classList.remove("is-open"));
  });
}

// Video preview window on hover (and click/keyboard) for dishes with video
const videoModalState = {
  backdrop: null,
  player: null,
  titleEl: null,
  closeBtn: null,
  hoverTimer: null,
  activeHoverTrigger: null,
  suppressedTrigger: null,
  lastTriggerEl: null,
  isOpen: false
};

function ensureVideoModal() {
  if (videoModalState.backdrop) return;

  const backdrop = document.createElement("div");
  backdrop.className = "video-modal-backdrop";
  backdrop.id = "videoModalBackdrop";
  backdrop.setAttribute("aria-hidden", "true");
  backdrop.innerHTML = `
    <div class="video-modal" role="dialog" aria-modal="true" aria-labelledby="videoModalTitle">
      <div class="video-modal-header">
        <div>
          <span class="video-modal-eyebrow">Video Preparat</span>
          <h3 id="videoModalTitle"></h3>
        </div>
        <button class="close-drawer" id="closeVideoModalBtn" type="button" aria-label="Închide fereastra video">✕</button>
      </div>
      <div class="video-modal-body">
        <video id="videoModalPlayer" class="video-modal-player" controls autoplay muted loop playsinline preload="metadata"></video>
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);

  videoModalState.backdrop = backdrop;
  videoModalState.player = backdrop.querySelector("#videoModalPlayer");
  videoModalState.titleEl = backdrop.querySelector("#videoModalTitle");
  videoModalState.closeBtn = backdrop.querySelector("#closeVideoModalBtn");

  videoModalState.closeBtn.addEventListener("click", closeVideoModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeVideoModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && videoModalState.isOpen) {
      closeVideoModal();
    }
  });
}

function openVideoModal(videoSrc, title, triggerEl) {
  if (!videoSrc) return;
  ensureVideoModal();

  videoModalState.lastTriggerEl = triggerEl || null;
  videoModalState.titleEl.textContent = title || "Previzualizare Video";

  if (videoModalState.player.getAttribute("src") !== videoSrc) {
    videoModalState.player.setAttribute("src", videoSrc);
  }
  videoModalState.player.currentTime = 0;
  videoModalState.player.muted = true;

  videoModalState.backdrop.classList.add("open");
  videoModalState.backdrop.setAttribute("aria-hidden", "false");
  videoModalState.isOpen = true;

  const playPromise = videoModalState.player.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function closeVideoModal() {
  if (!videoModalState.backdrop || !videoModalState.isOpen) return;

  videoModalState.backdrop.classList.remove("open");
  videoModalState.backdrop.setAttribute("aria-hidden", "true");
  videoModalState.isOpen = false;
  videoModalState.suppressedTrigger = videoModalState.lastTriggerEl;

  if (videoModalState.player) {
    videoModalState.player.pause();
    videoModalState.player.removeAttribute("src");
    videoModalState.player.load();
  }
}

document.addEventListener("mouseover", (e) => {
  const trigger = e.target.closest(".has-video[data-video]");
  if (!trigger) return;
  if (videoModalState.activeHoverTrigger === trigger) return;

  videoModalState.activeHoverTrigger = trigger;
  if (videoModalState.suppressedTrigger === trigger) return;

  clearTimeout(videoModalState.hoverTimer);
  videoModalState.hoverTimer = setTimeout(() => {
    if (videoModalState.activeHoverTrigger === trigger && !videoModalState.isOpen) {
      openVideoModal(trigger.dataset.video, trigger.dataset.videoTitle, trigger);
    }
  }, 120);
});

document.addEventListener("mouseout", (e) => {
  const trigger = e.target.closest(".has-video[data-video]");
  if (!trigger) return;
  if (e.relatedTarget && trigger.contains(e.relatedTarget)) return;

  if (videoModalState.activeHoverTrigger === trigger) {
    videoModalState.activeHoverTrigger = null;
  }
  if (videoModalState.suppressedTrigger === trigger) {
    videoModalState.suppressedTrigger = null;
  }
  clearTimeout(videoModalState.hoverTimer);
});

document.addEventListener("click", (e) => {
  const trigger = e.target.closest(".has-video[data-video]");
  if (!trigger) return;
  clearTimeout(videoModalState.hoverTimer);
  openVideoModal(trigger.dataset.video, trigger.dataset.videoTitle, trigger);
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const trigger = e.target.closest(".has-video[data-video]");
  if (!trigger) return;
  e.preventDefault();
  clearTimeout(videoModalState.hoverTimer);
  openVideoModal(trigger.dataset.video, trigger.dataset.videoTitle, trigger);
});
