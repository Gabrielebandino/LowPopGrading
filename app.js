// LowPopGrading — Multi-Page Frontend Logic + Shared Header/Footer

const TIERS = {
  Standard: { price: 20, affiliatePrice: 15, days: "7–10 business days" },
  Express: { price: 35, affiliatePrice: 29, days: "2–3 business days" },
};

const CARD_DATABASE = [
  { id: "PKM-ASC-284", game: "Pokémon", name: "Mega Gengar ex — Special Illustration Rare", set: "Ascended Heroes (2026)", number: "#284/217" },
  { id: "PKM-BS-004", game: "Pokémon", name: "Charizard — 1st Edition Holo", set: "Base Set (1999)", number: "#4/102" },
  { id: "PKM-151-199", game: "Pokémon", name: "Charizard ex — Special Illustration Rare", set: "Scarlet & Violet 151 (2023)", number: "#199/165" },
  { id: "PKM-EVS-215", game: "Pokémon", name: "Umbreon VMAX — Alternate Art Secret", set: "Evolving Skies (2021)", number: "#215/203" },
  { id: "PKM-BS-002", game: "Pokémon", name: "Blastoise — Shadowless Holo", set: "Base Set (1999)", number: "#2/102" },
  { id: "PKM-NEO-009", game: "Pokémon", name: "Lugia — 1st Edition Holo", set: "Neo Genesis (2000)", number: "#9/111" },
  { id: "PKM-PR-025", game: "Pokémon", name: "Pikachu with Grey Felt Hat", set: "Van Gogh Promo (2023)", number: "#085" },
  { id: "OP-05-119", game: "One Piece", name: "Monkey D. Luffy — Manga Parallel", set: "OP-05 Awakening of the New Era", number: "#OP05-119" },
  { id: "OP-01-120", game: "One Piece", name: "Shanks — Manga Alternate Art", set: "OP-01 Romance Dawn", number: "#OP01-120" },
  { id: "OP-06-118", game: "One Piece", name: "Roronoa Zoro — Manga Parallel", set: "OP-06 Wings of the Captain", number: "#OP06-118" },
  { id: "MTG-LTR-451", game: "Magic: The Gathering", name: "The One Ring — Borderless Foil", set: "Tales of Middle-earth (2023)", number: "#451" },
  { id: "MTG-LEA-232", game: "Magic: The Gathering", name: "Black Lotus — Alpha", set: "Limited Edition Alpha (1993)", number: "#232" },
  { id: "MTG-MH3-244", game: "Magic: The Gathering", name: "Ulamog, the Defiler — Textured Foil", set: "Modern Horizons 3 (2024)", number: "#244" },
  { id: "LOR-TFC-207", game: "Lorcana", name: "Elsa — Spirit of Winter (Enchanted)", set: "The First Chapter (2023)", number: "#207/204" },
  { id: "LOR-ROF-212", game: "Lorcana", name: "Cinderella — Ballroom Sensation (Enchanted)", set: "Rise of the Floodborn (2023)", number: "#212/204" },
  { id: "FAB-DYN-000", game: "Flesh and Blood", name: "Command and Conquer — Cold Foil Marvel", set: "Dynasty (2022)", number: "#DYN-000" },
  { id: "DIG-BT1-084", game: "Digimon", name: "Omnimon — Alternate Art", set: "BT-01 Release Special", number: "#BT1-084" },
];

const QR_CERTS = [
  {
    cert: "C9828786",
    game: "Pokémon",
    card: "Mega Gengar ex — Special Illustration Rare",
    set: "Ascended Heroes (2026) · #284/217",
    grade: "10",
    designation: "GEM MINT",
    subgrades: { centering: 10, corners: 10, edges: 10, surface: 10 },
    pop: [
      { grade: "Grade 10", count: 3 },
      { grade: "Grade 9", count: 50 },
      { grade: "Grade 8", count: 120 },
      { grade: "Grade 7", count: 84 },
    ],
    photos: [
      {
        title: "Full Encapsulated Front Scan",
        tag: "Clean · No Defects",
        image: "gengar.png",
        objectPosition: "center",
        zoom: 1,
        comment: "50/50 front centering verified optically. Surface holo pattern shows zero print lines, scratches, or indentations.",
      },
      {
        title: "Top-Right & Bottom-Right Corners (10×)",
        tag: "Corners · 10",
        image: "gengar.png",
        objectPosition: "85% 75%",
        zoom: 2.1,
        comment: "Crisp factory corner cuts with zero whitening or fiber lift under oblique lab lighting.",
      },
    ],
  },
  {
    cert: "C9828791",
    game: "Pokémon",
    card: "Gengar — Holo",
    set: "Fossil (1999) · #5/62",
    grade: "9.5",
    designation: "GEM MINT",
    subgrades: { centering: 9.5, corners: 10, edges: 9.5, surface: 9.5 },
    pop: [
      { grade: "Grade 10", count: 4 },
      { grade: "Grade 9.5", count: 18 },
      { grade: "Grade 9", count: 44 },
      { grade: "Grade 8", count: 96 },
    ],
    photos: [
      {
        title: "Full Front Inspection Scan",
        tag: "Centering · 9.5",
        image: "https://assets.tcgdex.net/en/base/base3/5/high.webp",
        objectPosition: "center",
        zoom: 1,
        comment: "Front left-to-right centering measured at 52/48 — well within Gem Mint tolerance, keeping overall grade at 9.5.",
      },
      {
        title: "Right Edge Micro-Speck (10× Microscope)",
        tag: "Edges · 9.5",
        image: "https://assets.tcgdex.net/en/base/base3/5/high.webp",
        objectPosition: "95% 42%",
        zoom: 2.4,
        comment: "Single 0.1mm factory edge speck along the upper-right yellow border visible under 10× magnification.",
      },
    ],
  },
  {
    cert: "C9828794",
    game: "Pokémon",
    card: "Charizard ex — Special Illustration Rare",
    set: "Scarlet & Violet 151 (2023) · #199/165",
    grade: "9",
    designation: "MINT",
    subgrades: { centering: 9.5, corners: 9, edges: 9, surface: 9.5 },
    pop: [
      { grade: "Grade 10", count: 19 },
      { grade: "Grade 9", count: 68 },
      { grade: "Grade 8", count: 42 },
      { grade: "Grade 7", count: 11 },
    ],
    photos: [
      {
        title: "Full Front Scan",
        tag: "Overview",
        image: "https://assets.tcgdex.net/en/sv/sv03.5/199/high.webp",
        objectPosition: "center",
        zoom: 1,
        comment: "Clean textured foil surface with strong color saturation and well-balanced front borders.",
      },
      {
        title: "Bottom-Left Corner Whitening (10×)",
        tag: "Defect · Corners 9",
        image: "https://assets.tcgdex.net/en/sv/sv03.5/199/high.webp",
        objectPosition: "10% 92%",
        zoom: 2.5,
        comment: "Small white dot at the bottom-left corner tip from factory die-cut; primary reason corners graded 9.",
      },
      {
        title: "Top Edge Silvering Check (10×)",
        tag: "Defect · Edges 9",
        image: "https://assets.tcgdex.net/en/sv/sv03.5/199/high.webp",
        objectPosition: "50% 6%",
        zoom: 2.4,
        comment: "Light silvering along a 3mm section of the top edge foil trim under angled light.",
      },
    ],
  },
  {
    cert: "C9828799",
    game: "Pokémon",
    card: "Pikachu — Base Set",
    set: "Base Set (1999) · #58/102",
    grade: "8.5",
    designation: "NM-MT+",
    subgrades: { centering: 8.5, corners: 8.5, edges: 8.5, surface: 9 },
    pop: [
      { grade: "Grade 10", count: 2 },
      { grade: "Grade 9", count: 29 },
      { grade: "Grade 8.5", count: 41 },
      { grade: "Grade 8", count: 88 },
    ],
    photos: [
      {
        title: "Full Front Scan",
        tag: "Centering · 8.5",
        image: "https://assets.tcgdex.net/en/base/base1/58/high.webp",
        objectPosition: "center",
        zoom: 1,
        comment: "Noticeable top-to-bottom centering shift (58/42) preventing a Mint 9 overall grade.",
      },
      {
        title: "Bottom-Right Corner Wear (10×)",
        tag: "Defect · Corners 8.5",
        image: "https://assets.tcgdex.net/en/base/base1/58/high.webp",
        objectPosition: "90% 90%",
        zoom: 2.5,
        comment: "Light corner rounding and minor edge whitening visible without magnification on the lower-right corner.",
      },
      {
        title: "Left Edge Micro-Nicks (10×)",
        tag: "Defect · Edges 8.5",
        image: "https://assets.tcgdex.net/en/base/base1/58/high.webp",
        objectPosition: "6% 55%",
        zoom: 2.5,
        comment: "Two minor edge nicks along the mid-left border; surface gloss remains clean and free of creases.",
      },
    ],
  },
];

const ORDER_STAGES = [
  "Cards Shipped",
  "Arrived at Lab",
  "In Grading",
  "Encapsulated",
  "Grading Complete",
];

const DEFAULT_ORDERS = [
  {
    id: "ORD-2026-4210",
    date: "2026-12-27",
    tier: "Standard",
    status: "draft",
    paid: false,
    cards: [
      { id: "sv03.5-199", name: "Charizard ex", set: "151", number: "#199/165", image: "https://assets.tcgdex.net/en/sv/sv03.5/199/low.webp" },
    ],
    total: 20,
    stageIndex: 0,
  },
  {
    id: "ORD-2026-4189",
    date: "2026-12-26",
    tier: "Express",
    status: "active",
    paid: true,
    cards: [
      { id: "base3-5", name: "Gengar", set: "Fossil", number: "#5/62", image: "https://assets.tcgdex.net/en/base/base3/5/low.webp" },
      { id: "sv03.5-199", name: "Charizard ex", set: "151", number: "#199/165", image: "https://assets.tcgdex.net/en/sv/sv03.5/199/low.webp" },
    ],
    total: 70,
    stageIndex: 2,
  },
  {
    id: "ORD-2026-4102",
    date: "2026-12-18",
    tier: "Standard",
    status: "completed",
    paid: true,
    cards: [
      {
        id: "PKM-ASC-284",
        name: "Mega Gengar ex — Special Illustration Rare",
        set: "Ascended Heroes (2026)",
        number: "#284/217",
        image: "gengar.png",
        cert: "C9828786",
        grade: 10,
        designation: "GEM MINT",
        subgrades: { centering: 10, corners: 10, edges: 10, surface: 10 },
        notes: "Clean 50/50 front centering, sharp factory corners, zero holo print lines under 10× microscope.",
        popHigher: 0,
        popSame: 3,
      },
      {
        id: "base3-5",
        name: "Gengar — Holo",
        set: "Fossil (1999)",
        number: "#5/62",
        image: "https://assets.tcgdex.net/en/base/base3/5/low.webp",
        cert: "C9828791",
        grade: 9.5,
        designation: "GEM MINT",
        subgrades: { centering: 9.5, corners: 10, edges: 9.5, surface: 9.5 },
        notes: "52/48 L-R centering; faint hairline micro-scuff on rear right edge visible only at 10× magnification.",
        popHigher: 4,
        popSame: 18,
      },
    ],
    total: 40,
    stageIndex: 4,
  },
];

// shortcut: client-side dictionary covers nav/hero; full dynamic card copy needs backend i18n
const I18N = {
  en: {
    navHome: "Home",
    navServices: "Services & Order",
    navTutorial: "How to Pack",
    navAffiliates: "Affiliates",
    navVerify: "QR Verify",
    navAccount: "Account",
    ctaOrder: "Grade Now",
    heroTitle: "Built for Collectors Chasing Low Pop 10s",
    heroLead: "LowPopGrading combines optical microscope inspection, transparent 4-point subgrades, live Population Reports, and an interactive QR certificate experience on every slab.",
    heroStart: "Start an Order",
    heroQr: "Verify a Card",
    metricSub: "Transparent Subgrades",
    metricZoom: "Optical Defect Photos",
    metricPop: "Permanent Pop Report",
    aboutKicker: "About LowPopGrading",
    aboutTitle: "A Modern Grading House Built Around Transparency",
    aboutDesc: "We created LowPopGrading to solve what collectors hate most: mystery grades, slow turnarounds, and zero proof. Every slab is backed by optical defect photography, a permanent Pop Report, and an interactive QR experience.",
    bestTitle: "Some of Our Best Graded Cards",
  },
  it: {
    navHome: "Home",
    navServices: "Servizi e Ordine",
    navTutorial: "Come Imballare",
    navAffiliates: "Affiliati",
    navVerify: "Verifica QR",
    navAccount: "Account",
    ctaOrder: "Grada Ora",
    heroTitle: "Creato per chi cerca Low Pop 10",
    heroLead: "LowPopGrading unisce ispezione al microscopio, 4 subvoti trasparenti, Pop Report permanenti e una verifica QR interattiva su ogni slab.",
    heroStart: "Fai un Ordine",
    heroQr: "Verifica una Carta",
    metricSub: "Subvoti Trasparenti",
    metricZoom: "Foto Difetti Ottiche",
    metricPop: "Pop Report Permanente",
    aboutKicker: "Chi Siamo",
    aboutTitle: "Una Casa di Gradazione Basata sulla Trasparenza",
    aboutDesc: "Abbiamo creato LowPopGrading per eliminare i voti misteriosi: ogni slab include foto dei difetti al microscopio, Pop Report aggiornato e certificato QR.",
    bestTitle: "Alcune delle Migliori Carte Gradate",
  },
  de: {
    navHome: "Startseite",
    navServices: "Service & Bestellung",
    navTutorial: "Verpackung",
    navAffiliates: "Partner",
    navVerify: "QR-Prüfung",
    navAccount: "Konto",
    ctaOrder: "Jetzt Graden",
    heroTitle: "Für Sammler auf der Jagd nach Low Pop 10s",
    heroLead: "LowPopGrading kombiniert Mikroskop-Prüfung, 4 transparente Subgrades, Live-Pop-Reports und ein interaktives QR-Zertifikat.",
    heroStart: "Bestellung starten",
    heroQr: "Karte prüfen",
    metricSub: "Transparente Subgrades",
    metricZoom: "Optische Defektfotos",
    metricPop: "Permanenter Pop Report",
    aboutKicker: "Über LowPopGrading",
    aboutTitle: "Ein modernes Grading-Haus für volle Transparenz",
    aboutDesc: "Jeder Slab bietet hochauflösende Defektfotos, einen permanenten Pop Report und eine interaktive QR-Verifizierung.",
    bestTitle: "Einige unserer besten gegradeten Karten",
  },
  fr: {
    navHome: "Accueil",
    navServices: "Services & Commande",
    navTutorial: "Emballage",
    navAffiliates: "Affiliés",
    navVerify: "Vérif QR",
    navAccount: "Compte",
    ctaOrder: "Grader",
    heroTitle: "Conçu pour les Chasseurs de Low Pop 10",
    heroLead: "LowPopGrading réunit inspection au microscope, 4 sous-notes transparentes, Pop Report permanent et certificat QR interactif.",
    heroStart: "Passer Commande",
    heroQr: "Vérifier une Carte",
    metricSub: "Sous-notes Transparentes",
    metricZoom: "Photos Défauts Optiques",
    metricPop: "Pop Report Permanent",
    aboutKicker: "À Propos",
    aboutTitle: "Une Maison de Grading Axée sur la Transparence",
    aboutDesc: "Chaque boîtier inclut des photos de défauts au microscope, un Pop Report permanent et une vérification QR.",
    bestTitle: "Quelques-unes de Nos Meilleures Cartes Gradées",
  },
};

// Pure helpers (tested via Node assertions)
function filterCardDatabase(query, game = "ALL") {
  const q = (query || "").trim().toLowerCase();
  return CARD_DATABASE.filter((c) => {
    const gameOk = game === "ALL" || c.game === game;
    const textOk = !q || `${c.name} ${c.set} ${c.number} ${c.game}`.toLowerCase().includes(q);
    return gameOk && textOk;
  });
}

function calculateSubmissionTotal(tierKey, cardCount, isAffiliate = false) {
  const tier = TIERS[tierKey] || TIERS.Standard;
  const count = Math.max(0, Math.floor(Number(cardCount) || 0));
  const unitPrice = isAffiliate ? tier.affiliatePrice : tier.price;
  return {
    tierKey,
    count,
    unitPrice,
    total: Number((unitPrice * count).toFixed(2)),
    days: tier.days,
    isAffiliate,
  };
}

function calculateAffiliateMargin(monthlyCards, retailPrice = 20, affiliateCost = 15) {
  const cards = Math.max(1, Number(monthlyCards) || 1);
  const retail = Math.max(affiliateCost, Number(retailPrice) || 20);
  const profitPerCard = Number((retail - affiliateCost).toFixed(2));
  const monthlyProfit = Number((profitPerCard * cards).toFixed(2));
  return {
    cards,
    retail,
    affiliateCost,
    profitPerCard,
    monthlyProfit,
    annualProfit: Number((monthlyProfit * 12).toFixed(2)),
  };
}

// Normalize user card number input like "#199/165" or "004/102" -> "199" / "4"
function normalizeCardNumber(raw) {
  const cleaned = (raw || "").trim().replace(/^#/, "").split("/")[0].trim();
  return cleaned;
}

function matchesCardNumber(localId, queryNum) {
  if (!queryNum) return true;
  const a = String(localId || "").toLowerCase().replace(/^0+/, "");
  const b = String(queryNum).toLowerCase().replace(/^0+/, "");
  return a === b || String(localId || "").toLowerCase().includes(String(queryNum).toLowerCase());
}

function validateDemoLogin(username, password) {
  return String(username || "").trim() === "Luca" && String(password || "") === "Luca";
}

function transitionDraftToPaid(order) {
  return { ...order, status: "active", paid: true, stageIndex: 0 };
}

function buildMockGradeForCard(card, index) {
  if (card && card.grade && card.subgrades) return card;
  const certs = ["C9828786", "C9828791", "C9828794", "C9828799"];
  const presets = [
    { grade: 10, designation: "GEM MINT", subgrades: { centering: 10, corners: 10, edges: 10, surface: 10 }, notes: "Flawless surface reflectivity and sharp corners verified under 10× optics.", popSame: 3, popHigher: 0 },
    { grade: 9.5, designation: "GEM MINT", subgrades: { centering: 9.5, corners: 10, edges: 9.5, surface: 10 }, notes: "52/48 centering tolerance; clean corners and holo foil.", popSame: 14, popHigher: 3 },
    { grade: 9, designation: "MINT", subgrades: { centering: 9.5, corners: 9, edges: 9, surface: 9.5 }, notes: "Minor whitening speck on rear bottom-left corner detected during optical pass.", popSame: 37, popHigher: 17 },
  ];
  const p = presets[index % presets.length];
  return {
    ...(typeof card === "object" ? card : { name: String(card), set: "Pokémon TCG", number: "" }),
    cert: certs[index % certs.length],
    ...p,
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { filterCardDatabase, calculateSubmissionTotal, calculateAffiliateMargin, normalizeCardNumber, matchesCardNumber, validateDemoLogin, transitionDraftToPaid, buildMockGradeForCard, QR_CERTS, CARD_DATABASE };
}

// Browser Runtime
if (typeof document !== "undefined") {
  const currentPage = document.body.dataset.page || "home";
  const params = new URLSearchParams(location.search);
  const inPages = /\/pages\//.test(location.pathname);
  const rootUrl = (p) => (inPages ? "../" + p : p);
  const pageUrl = (p) => (inPages ? p : "pages/" + p);
  const assetUrl = (src) => (!src || /^https?:\/\//i.test(src) || src.startsWith("../") ? src : rootUrl(src));

  const loadJson = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };
  const saveJson = (key, val) => {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  };

  let currentLang = "en";
  try {
    currentLang = localStorage.getItem("lpg-lang") || (navigator.language || "en").slice(0, 2);
  } catch {}
  if (!I18N[currentLang]) currentLang = "en";

  let submissionCart = loadJson("lpg-cart", []);
  let demoUser = loadJson("lpg-user", null);
  let demoOrders = loadJson("lpg-orders-v2", DEFAULT_ORDERS);
  let activeOrderTab = "all";
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2800);
  }

  // ---------- Shared Header & Footer ----------
  function mountSharedChrome() {
    const headerHost = document.getElementById("site-header");
    if (headerHost) {
      const navItems = [
        { page: "home", href: rootUrl("index.html"), key: "navHome", label: "Home" },
        { page: "services", href: pageUrl("services.html"), key: "navServices", label: "Services & Order" },
        { page: "tutorial", href: pageUrl("tutorial.html"), key: "navTutorial", label: "How to Pack" },
        { page: "verify", href: pageUrl("verify.html"), key: "navVerify", label: "QR Verify" },
      ];
      const linksHtml = navItems
        .map((n) => `<a class="nav-link${currentPage === n.page ? " is-active" : ""}" href="${n.href}" data-i18n="${n.key}">${n.label}</a>`)
        .join("");

      const loginNext = inPages ? (location.pathname.split("/").pop() || "services.html") : "../index.html";
      const userControlHtml = demoUser
        ? `
          <div class="lang-wrap">
            <button type="button" id="userMenuBtn" class="btn btn-accent btn-sm" aria-haspopup="menu" aria-expanded="false">
              <span>${demoUser}</span> ▾
            </button>
            <div id="userDropdown" class="lang-dropdown" style="min-width:11.5rem;" role="menu">
              <a class="lang-option" href="${pageUrl("account.html")}"><span>My Orders</span></a>
              <a class="lang-option" href="${pageUrl("account.html?tab=draft")}"><span>Saved Drafts</span></a>
              <a class="lang-option" href="${pageUrl("services.html")}"><span>Create Order</span></a>
              <button type="button" id="navLogoutBtn" class="lang-option" style="color:#c81e1e; font-weight:600;"><span>Log Out</span></button>
            </div>
          </div>
        `
        : `<a class="btn btn-accent" href="${pageUrl("account.html?next=" + encodeURIComponent(loginNext))}">Login</a>`;

      headerHost.innerHTML = `
        <header class="site-header">
          <div class="container header-inner">
            <div class="header-left">
              <button type="button" id="mobileMenuBtn" class="btn btn-ghost btn-icon mobile-menu-btn" aria-label="Open menu">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
              </button>
              <a class="brand-link" href="${rootUrl("index.html")}" aria-label="LowPopGrading Home">
                <img alt="LowPopGrading" class="brand-logo" src="${rootUrl("assets/lpg.png")}" />
              </a>
            </div>
            <nav class="desktop-nav" aria-label="Primary">${linksHtml}</nav>
            <div class="header-actions">
              <button type="button" id="themeToggleBtn" class="btn btn-ghost btn-icon hide-xs" aria-label="Toggle theme" title="Switch White / Dark theme">
                <svg id="themeIcon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></svg>
              </button>
              <div class="lang-wrap hide-xs">
                <button type="button" id="langBtn" class="btn btn-ghost btn-sm" aria-label="Language" aria-expanded="false">
                  <span id="langBadge">EN</span> ▾
                </button>
                <div id="langDropdown" class="lang-dropdown" role="menu">
                  <button type="button" class="lang-option" data-lang="en"><span>English</span><span>EN</span></button>
                  <button type="button" class="lang-option" data-lang="it"><span>Italiano</span><span>IT</span></button>
                  <button type="button" class="lang-option" data-lang="de"><span>Deutsch</span><span>DE</span></button>
                  <button type="button" class="lang-option" data-lang="fr"><span>Français</span><span>FR</span></button>
                </div>
              </div>
              ${userControlHtml}
            </div>
          </div>
        </header>
        <div id="drawerOverlay" class="drawer-overlay"></div>
        <aside id="mobileDrawer" class="drawer" aria-label="Mobile menu">
          <div class="drawer-head">
            <img alt="LowPopGrading" src="${rootUrl("assets/lpg.png")}" style="height:2rem; width:auto;" />
            <button type="button" id="closeDrawerBtn" class="btn btn-ghost btn-icon" style="color:#ffffff;" aria-label="Close">✕</button>
          </div>
          <div class="drawer-links">
            ${linksHtml}
            <a class="nav-link${currentPage === "account" ? " is-active" : ""}" href="${pageUrl("account.html")}">${demoUser ? `My Orders (${demoUser})` : "Login"}</a>
            <a class="nav-link${currentPage === "affiliates" ? " is-active" : ""}" href="${pageUrl("affiliates.html")}">Work With Us · Affiliates</a>
          </div>
          <div class="drawer-footer">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
              <span style="font-size:0.76rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:var(--fg-muted);">Appearance</span>
              <button type="button" id="drawerThemeBtn" class="btn btn-outline btn-sm">Switch Theme</button>
            </div>
            <div>
              <span style="display:block; font-size:0.76rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:var(--fg-muted); margin-bottom:0.4rem;">Language</span>
              <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:0.35rem;">
                <button type="button" class="btn btn-outline btn-sm" data-lang="en">EN</button>
                <button type="button" class="btn btn-outline btn-sm" data-lang="it">IT</button>
                <button type="button" class="btn btn-outline btn-sm" data-lang="de">DE</button>
                <button type="button" class="btn btn-outline btn-sm" data-lang="fr">FR</button>
              </div>
            </div>
          </div>
        </aside>
      `;
    }

    const footerHost = document.getElementById("site-footer");
    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="grid-4" style="margin-bottom:2rem;">
              <div>
                <div class="brand-link" style="margin-bottom:0.65rem;">
                  <img alt="LowPopGrading" class="brand-logo" src="${rootUrl("assets/lpg.png")}" style="height:2.25rem; width:auto;" />
                </div>
                <p class="text-muted" style="font-size:0.85rem; margin:0;">
                  Precision trading card grading, live Pop Reports, and QR microscope verification.
                </p>
              </div>
              <div>
                <strong style="display:block; margin-bottom:0.6rem; font-size:0.9rem;">Grading</strong>
                <div style="display:flex; flex-direction:column; gap:0.4rem; font-size:0.85rem;" class="text-muted">
                  <a href="${pageUrl("services.html")}">Services &amp; Pricing</a>
                  <a href="${pageUrl("tutorial.html")}">How to Pack &amp; Ship</a>
                  <a href="${pageUrl("verify.html")}">QR Certificate &amp; Pop Report</a>
                  <a href="${pageUrl("account.html")}">Order Tracking Portal</a>
                </div>
              </div>
              <div>
                <strong style="display:block; margin-bottom:0.6rem; font-size:0.9rem;">Work With Us</strong>
                <div style="display:flex; flex-direction:column; gap:0.4rem; font-size:0.85rem;" class="text-muted">
                  <a href="${pageUrl("affiliates.html")}">Affiliate Program (Shops &amp; Pages)</a>
                  <a href="mailto:support@lowpopgrading.com?subject=LowPopGrading%20Partner%20Inquiry">Partner Inquiries</a>
                </div>
              </div>
              <div>
                <strong style="display:block; margin-bottom:0.6rem; font-size:0.9rem;">Contact</strong>
                <div style="display:flex; flex-direction:column; gap:0.4rem; font-size:0.85rem;" class="text-muted">
                  <a href="mailto:support@lowpopgrading.com">support@lowpopgrading.com</a>
                  <a href="https://www.instagram.com/Lowpopgrading" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:0.4rem;">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none"/></svg>
                    <span>@Lowpopgrading</span>
                  </a>
                </div>
              </div>
            </div>
            <div style="border-top:1px solid #26282e; padding-top:1.25rem; display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; font-size:0.8rem;" class="text-muted">
              <span>© 2026 LowPopGrading. Demo Frontend.</span>
              <span>Precision Trading Card Authentication &amp; Grading</span>
            </div>
          </div>
        </footer>
        <div id="toast" class="toast" role="status" aria-live="polite"></div>
      `;
    }
  }

  mountSharedChrome();

  // ---------- Theme Switcher (White / Dark) ----------
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");

  function applyTheme(mode) {
    const dark = mode === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    if (themeIcon) {
      themeIcon.innerHTML = dark
        ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'
        : '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>';
    }
    try { localStorage.setItem("lpg-theme", dark ? "dark" : "light"); } catch {}
  }

  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("lpg-theme") || "light"; } catch {}
  applyTheme(savedTheme);

  const toggleThemeAction = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(`Switched to ${next === "dark" ? "Dark" : "White"} theme`);
  };
  themeToggleBtn?.addEventListener("click", toggleThemeAction);
  document.getElementById("drawerThemeBtn")?.addEventListener("click", toggleThemeAction);

  // ---------- Language Switcher ----------
  const langBtn = document.getElementById("langBtn");
  const langDropdown = document.getElementById("langDropdown");
  const langBadge = document.getElementById("langBadge");

  function setLanguage(lang) {
    currentLang = I18N[lang] ? lang : "en";
    document.documentElement.lang = currentLang;
    try { localStorage.setItem("lpg-lang", currentLang); } catch {}
    if (langBadge) langBadge.textContent = currentLang.toUpperCase();
    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = dict[el.dataset.i18n];
      if (typeof val === "string") el.textContent = val;
    });
    document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === currentLang));
    langDropdown?.classList.remove("is-open");
  }

  const userMenuBtn = document.getElementById("userMenuBtn");
  const userDropdown = document.getElementById("userDropdown");

  userMenuBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    langDropdown?.classList.remove("is-open");
    const open = userDropdown?.classList.toggle("is-open");
    userMenuBtn.setAttribute("aria-expanded", String(Boolean(open)));
  });

  document.getElementById("navLogoutBtn")?.addEventListener("click", () => {
    demoUser = null;
    saveJson("lpg-user", null);
    location.href = rootUrl("index.html");
  });

  langBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    userDropdown?.classList.remove("is-open");
    langDropdown?.classList.toggle("is-open");
  });
  document.addEventListener("click", () => {
    langDropdown?.classList.remove("is-open");
    userDropdown?.classList.remove("is-open");
  });
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
      showToast(`Language: ${btn.dataset.lang.toUpperCase()}`);
    });
  });

  // ---------- Mobile Drawer ----------
  const drawer = document.getElementById("mobileDrawer");
  const overlay = document.getElementById("drawerOverlay");
  const closeDrawer = () => { drawer?.classList.remove("is-open"); overlay?.classList.remove("is-open"); };
  document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
    drawer?.classList.add("is-open");
    overlay?.classList.add("is-open");
  });
  document.getElementById("closeDrawerBtn")?.addEventListener("click", closeDrawer);
  overlay?.addEventListener("click", closeDrawer);

  // ---------- Home Page: Best Graded Cards ----------
  function renderBestCards() {
    const grid = document.getElementById("bestCardsGrid");
    if (!grid) return;
    const showcaseCards = [
      { cert: "C9828786", slot: "Slot 1 · #C9828786", pop: "Pop 3 in Grade 10" },
      { cert: "C9828786", slot: "Slot 2 · #C9828786", pop: "Pop 3 in Grade 10" },
      { cert: "C9828786", slot: "Slot 3 · #C9828786", pop: "Pop 3 in Grade 10" },
      { cert: "C9828786", slot: "Slot 4 · #C9828786", pop: "Pop 3 in Grade 10" },
    ];
    grid.innerHTML = showcaseCards.map((item) => `
      <a href="${pageUrl("verify.html?cert=" + item.cert)}" class="card card-hover" style="display:flex; flex-direction:column; gap:0.75rem; padding:1rem; color:inherit;">
        <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:0.55rem; border-bottom:1px solid var(--border);">
          <span style="font-size:0.72rem; font-weight:700; color:var(--fg-muted);">${item.slot}</span>
          <span style="background:#111111; color:#ffffff; font-weight:800; font-size:0.74rem; padding:0.18rem 0.5rem;">10 <span style="color:#07E42B;">GEM MINT</span></span>
        </div>
        <div style="background:var(--bg-subtle); border:1px solid var(--border); padding:0.65rem; display:flex; align-items:center; justify-content:center;">
          <img src="gengar.png" alt="Mega Gengar ex #284/217 graded 10 GEM MINT" style="width:100%; max-height:290px; object-fit:contain;" loading="lazy" />
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8rem;">
          <span class="badge badge-green">${item.pop}</span>
          <span style="font-weight:600;">QR Report →</span>
        </div>
      </a>
    `).join("");
  }

  // ---------- Services Page: Live Pokémon TCGdex Lookup (EN/IT/DE/FR/JA/ZH/KO) + Confirm + Manual Entry ----------
  const CARD_LANG_LABELS = {
    en: "English",
    ja: "Japanese",
    "zh-tw": "Chinese (TW)",
    "zh-cn": "Chinese (CN)",
    ko: "Korean",
    it: "Italian",
    de: "German",
    fr: "French",
  };

  const POKEAPI_LANG_MAP = {
    ja: ["ja", "ja-Hrkt"],
    "zh-tw": ["zh-Hant", "zh-Hans"],
    "zh-cn": ["zh-Hans", "zh-Hant"],
    ko: ["ko"],
    fr: ["fr"],
    de: ["de"],
    it: ["it"],
    en: ["en"],
  };

  // Translate an English Pokémon species name into JA/ZH/KO via free PokéAPI so users can type "Pikachu" for Asian cards
  async function translateSpeciesName(rawName, cardLang) {
    if (!["ja", "zh-tw", "zh-cn", "ko"].includes(cardLang)) return rawName;
    if (/[^\x00-\x7F]/.test(rawName)) return rawName; // Already non-Latin (user typed Japanese/Chinese/Korean directly)
    const baseWord = rawName.trim().toLowerCase().split(/\s+/)[0].replace(/[^a-z0-9-]/g, "");
    if (!baseWord) return rawName;
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${encodeURIComponent(baseWord)}`);
      if (!res.ok) return rawName;
      const data = await res.json();
      const targets = POKEAPI_LANG_MAP[cardLang] || [];
      for (const t of targets) {
        const match = (data.names || []).find((n) => n.language?.name === t);
        if (match?.name) return match.name;
      }
    } catch {}
    return rawName;
  }

  function openManualCardForm(prefillName = "", prefillNum = "", prefillLang = "en") {
    const box = document.getElementById("pokeManualFormBox");
    if (!box) return;
    const langLabel = CARD_LANG_LABELS[prefillLang] || "English";
    box.innerHTML = `
      <div class="card" style="margin-top:0.85rem; padding:1rem; background:var(--bg-subtle); border-color:var(--border-strong);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
          <strong style="font-size:0.9rem;">Add Card Manually (${langLabel})</strong>
          <button type="button" id="closeManualCardBtn" class="btn btn-ghost btn-sm">✕</button>
        </div>
        <div class="manual-card-grid" style="margin-bottom:0.5rem;">
          <input id="manualCardName" class="input" placeholder="Card name (e.g. Pikachu 5th Anniv.)" value="${prefillName.replace(/"/g, "&quot;")}" />
          <input id="manualCardSet" class="input" placeholder="Set / Promo (e.g. SV-P 5th Anniv.)" />
        </div>
        <div class="manual-card-grid">
          <input id="manualCardNumber" class="input" placeholder="Card number (e.g. #153/SV-P)" value="${prefillNum ? "#" + prefillNum.replace(/^#/, "") : ""}" />
          <button type="button" id="submitManualCardBtn" class="btn btn-accent">Add to List</button>
        </div>
      </div>
    `;
    document.getElementById("closeManualCardBtn")?.addEventListener("click", () => { box.innerHTML = ""; });
    document.getElementById("submitManualCardBtn")?.addEventListener("click", () => {
      const mName = (document.getElementById("manualCardName")?.value || "").trim();
      const mSet = (document.getElementById("manualCardSet")?.value || "").trim() || `${langLabel} Release`;
      const mNum = (document.getElementById("manualCardNumber")?.value || "").trim() || "Unnumbered";
      if (!mName) {
        showToast("Enter the card name first.");
        return;
      }
      submissionCart.push({
        id: `MANUAL-${Date.now()}`,
        game: "Pokémon",
        name: `${mName} [${langLabel}]`,
        set: mSet,
        number: mNum.startsWith("#") ? mNum : `#${mNum}`,
        image: "",
      });
      saveJson("lpg-cart", submissionCart);
      renderCart();
      box.innerHTML = "";
      showToast(`Added ${mName} (${langLabel}) to your order`);
    });
  }

  async function searchPokemonCards(nameQuery, numberQuery, cardLang = "en") {
    const grid = document.getElementById("pokeResultsGrid");
    const status = document.getElementById("pokeStatus");
    const confirmBox = document.getElementById("pokeConfirmContainer");
    if (!grid || !status) return;

    const name = (nameQuery || "").trim();
    const num = normalizeCardNumber(numberQuery);
    const langLabel = CARD_LANG_LABELS[cardLang] || "English";
    if (!name) return;

    if (confirmBox) confirmBox.innerHTML = "";
    status.textContent = `Searching ${langLabel} Pokémon cards for "${name}"${num ? ` #${num}` : ""}...`;
    grid.innerHTML = "";

    // Free TCGdex covers EN/IT/DE/FR/JA/ZH-TW well, but has limited ZH-CN/KO promo coverage
    const tcgdexSupported = ["en", "it", "de", "fr", "ja", "zh-tw", "zh-cn"];
    if (!tcgdexSupported.includes(cardLang)) {
      status.textContent = `${langLabel} promos aren't indexed in the free lookup API yet — use "+ Add Card Manually" below to include it in your order.`;
      openManualCardForm(name, num, cardLang);
      return;
    }

    try {
      const searchName = await translateSpeciesName(name, cardLang);
      const url = `https://api.tcgdex.net/v2/${cardLang}/cards?name=${encodeURIComponent(searchName)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("TCGdex unavailable");
      const rawCards = await res.json();

      const filtered = (Array.isArray(rawCards) ? rawCards : [])
        .filter((c) => matchesCardNumber(c.localId, num))
        .sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)))
        .slice(0, 24);

      if (!filtered.length) {
        status.textContent = `No ${langLabel} cards matched "${name}"${num ? ` #${num}` : ""} in the free TCGdex database. Many Asian promos (e.g. TW/CN exclusives) aren't in TCGdex yet — you can add it manually below.`;
        openManualCardForm(name, num, cardLang);
        return;
      }

      status.textContent = `Showing ${filtered.length} ${langLabel} card(s)${searchName !== name ? ` (searched "${searchName}")` : ""}. Click a card to verify and add it.`;
      grid.innerHTML = filtered.map((c) => `
        <button type="button" class="poke-card-option" data-tcgdex-id="${c.id}" data-tcgdex-lang="${cardLang}">
          ${c.image
            ? `<img src="${c.image}/low.webp" alt="${c.name}" loading="lazy" />`
            : `<div style="aspect-ratio:245/342; background:var(--bg-subtle); border:1px dashed var(--border-strong); display:flex; align-items:center; justify-content:center; font-size:0.7rem; padding:0.4rem; text-align:center;" class="text-muted">No preview image</div>`}
          <div style="font-weight:700; font-size:0.78rem; line-height:1.2;">${c.name}</div>
          <div class="text-muted" style="font-size:0.7rem;">#${c.localId} · ${c.id.split("-")[0].toUpperCase()}</div>
        </button>
      `).join("");

      grid.querySelectorAll("[data-tcgdex-id]").forEach((btn) => {
        btn.addEventListener("click", () => openPokemonConfirm(btn.dataset.tcgdexId, btn.dataset.tcgdexLang));
      });
    } catch {
      status.textContent = "Could not reach live Pokémon API (offline?). Use '+ Add Card Manually' below or pick from local fallback cards.";
      const fallback = CARD_DATABASE.filter((c) => c.game === "Pokémon");
      grid.innerHTML = fallback.map((c) => `
        <button type="button" class="poke-card-option" data-local-id="${c.id}">
          <div style="font-weight:700; font-size:0.8rem;">${c.name}</div>
          <div class="text-muted" style="font-size:0.72rem;">${c.set} · ${c.number}</div>
        </button>
      `).join("");
      grid.querySelectorAll("[data-local-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = fallback.find((x) => x.id === btn.dataset.localId);
          if (found) {
            submissionCart.push(found);
            saveJson("lpg-cart", submissionCart);
            renderCart();
            showToast(`Added ${found.name}`);
          }
        });
      });
    }
  }

  async function openPokemonConfirm(cardId, apiLang) {
    const confirmBox = document.getElementById("pokeConfirmContainer");
    if (!confirmBox) return;
    confirmBox.innerHTML = `<div class="poke-confirm-box"><div class="text-muted" style="grid-column:1/-1; font-size:0.86rem;">Loading card details...</div></div>`;

    try {
      const res = await fetch(`https://api.tcgdex.net/v2/${apiLang}/cards/${encodeURIComponent(cardId)}`);
      if (!res.ok) throw new Error("Details unavailable");
      const detail = await res.json();
      const total = detail.set?.cardCount?.official ? `/${detail.set.cardCount.official}` : "";
      const setName = detail.set?.name || cardId.split("-")[0].toUpperCase();
      const numLabel = `#${detail.localId}${total}`;
      const imgHigh = detail.image ? `${detail.image}/high.webp` : "";
      const imgLow = detail.image ? `${detail.image}/low.webp` : "";

      confirmBox.innerHTML = `
        <div class="poke-confirm-box">
          ${imgHigh
            ? `<img src="${imgHigh}" alt="${detail.name}" style="width:100%; background:#fff;" />`
            : `<div style="aspect-ratio:245/342; border:1px dashed var(--border-strong); background:var(--bg); display:flex; align-items:center; justify-content:center; font-size:0.78rem; padding:0.75rem; text-align:center;" class="text-muted">No scan preview in database</div>`}
          <div>
            <span class="badge badge-green" style="margin-bottom:0.45rem;">Confirm Card</span>
            <h3 style="margin:0 0 0.25rem; font-size:1.15rem;">${detail.name}</h3>
            <p class="text-muted" style="margin:0 0 0.75rem; font-size:0.85rem;">
              <strong>Set:</strong> ${setName}<br/>
              <strong>Number:</strong> ${numLabel}${detail.rarity ? `<br/><strong>Rarity:</strong> ${detail.rarity}` : ""}
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
              <button type="button" id="confirmAddCardBtn" class="btn btn-accent">Yes, this is it — Add to List</button>
              <button type="button" id="cancelConfirmBtn" class="btn btn-outline btn-sm">Cancel</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById("confirmAddCardBtn")?.addEventListener("click", () => {
        submissionCart.push({
          id: detail.id,
          game: "Pokémon",
          name: detail.name,
          set: setName,
          number: numLabel,
          image: imgLow,
        });
        saveJson("lpg-cart", submissionCart);
        renderCart();
        confirmBox.innerHTML = "";
        showToast(`Added ${detail.name} (${numLabel}) to your order`);
      });

      document.getElementById("cancelConfirmBtn")?.addEventListener("click", () => {
        confirmBox.innerHTML = "";
      });
    } catch {
      confirmBox.innerHTML = `<div class="text-muted" style="font-size:0.84rem; margin-top:0.5rem;">Could not load card details. Please try another card.</div>`;
    }
  }

  function renderCart() {
    const cartEl = document.getElementById("orderCartList");
    const totalsEl = document.getElementById("orderTotals");
    const tierKey = document.getElementById("orderTierSelect")?.value || "Standard";
    if (!cartEl || !totalsEl) return;

    if (!submissionCart.length) {
      cartEl.innerHTML = `<p class="text-muted" style="font-size:0.88rem; margin:0;">Your list is empty. Search for a Pokémon card on the left and confirm it to add.</p>`;
    } else {
      cartEl.innerHTML = submissionCart.map((c, idx) => `
        <div class="db-row">
          <div style="display:flex; align-items:center; gap:0.65rem; min-width:0;">
            ${c.image ? `<img src="${assetUrl(c.image)}" alt="${c.name}" class="cart-thumb" />` : ""}
            <div style="min-width:0;">
              <div style="font-weight:600; font-size:0.85rem;">${idx + 1}. ${c.name}</div>
              <div class="text-muted" style="font-size:0.74rem;">${c.set} · ${c.number}</div>
            </div>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-remove-idx="${idx}" aria-label="Remove">✕</button>
        </div>
      `).join("");
      cartEl.querySelectorAll("[data-remove-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          submissionCart.splice(Number(btn.dataset.removeIdx), 1);
          saveJson("lpg-cart", submissionCart);
          renderCart();
        });
      });
    }

    const est = calculateSubmissionTotal(tierKey, submissionCart.length, false);
    totalsEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; font-size:0.9rem; margin-bottom:0.35rem;">
        <span class="text-muted">Cards (${est.count}) × €${est.unitPrice}</span>
        <strong>€${est.total.toFixed(2)}</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:0.8rem;" class="text-muted">
        <span>Turnaround: ${est.days}</span>
        <span>${est.tierKey} rate</span>
      </div>
    `;
  }

  if (currentPage === "services") {
    const tierParam = params.get("tier");
    const draftId = params.get("draft");
    const tierSel = document.getElementById("orderTierSelect");
    if (tierSel && tierParam && TIERS[tierParam]) tierSel.value = tierParam;

    let editingDraft = null;
    if (draftId && demoUser) {
      editingDraft = demoOrders.find((o) => o.id === draftId && o.status === "draft") || null;
      if (editingDraft) {
        submissionCart = editingDraft.cards.map((c) => ({ ...c }));
        if (tierSel && TIERS[editingDraft.tier]) tierSel.value = editingDraft.tier;
        const lbl = document.getElementById("editingDraftLabel");
        if (lbl) lbl.textContent = `Editing ${editingDraft.id}`;
      }
    }

    const loginGate = document.getElementById("orderLoginGate");
    const saveDraftBtn = document.getElementById("saveDraftBtn");
    const payNowBtn = document.getElementById("payNowOrderBtn");
    if (!demoUser && loginGate) {
      loginGate.style.display = "block";
      if (saveDraftBtn) saveDraftBtn.disabled = true;
      if (payNowBtn) payNowBtn.disabled = true;
    }

    document.getElementById("pokeSearchForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      searchPokemonCards(
        document.getElementById("pokeNameInput").value,
        document.getElementById("pokeNumberInput").value,
        document.getElementById("pokeCardLang")?.value || "en"
      );
    });
    document.getElementById("openManualCardBtn")?.addEventListener("click", () => {
      openManualCardForm(
        document.getElementById("pokeNameInput")?.value || "",
        document.getElementById("pokeNumberInput")?.value || "",
        document.getElementById("pokeCardLang")?.value || "en"
      );
    });
    document.querySelectorAll("[data-quick-poke]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nameInp = document.getElementById("pokeNameInput");
        const numInp = document.getElementById("pokeNumberInput");
        const langSel = document.getElementById("pokeCardLang");
        const qLang = btn.dataset.quickLang || "en";
        if (nameInp) nameInp.value = btn.dataset.quickPoke;
        if (numInp) numInp.value = btn.dataset.quickNum || "";
        if (langSel) langSel.value = qLang;
        searchPokemonCards(btn.dataset.quickPoke, btn.dataset.quickNum || "", qLang);
      });
    });
    tierSel?.addEventListener("change", renderCart);

    document.querySelectorAll("[data-pick-tier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (tierSel) {
          tierSel.value = btn.dataset.pickTier;
          renderCart();
          tierSel.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    function persistOrder(paidNow) {
      if (!demoUser) {
        showToast("Please sign in first (Luca / Luca).");
        location.href = "account.html?next=services.html";
        return;
      }
      if (!submissionCart.length) {
        showToast("Search and add at least 1 Pokémon card first.");
        return;
      }
      const tierKey = tierSel.value;
      const est = calculateSubmissionTotal(tierKey, submissionCart.length, false);
      const record = {
        id: editingDraft ? editingDraft.id : `ORD-2026-${Math.floor(4200 + Math.random() * 5000)}`,
        date: new Date().toISOString().slice(0, 10),
        tier: tierKey,
        status: paidNow ? "active" : "draft",
        paid: paidNow,
        cards: submissionCart.map((c) => ({ ...c })),
        total: est.total,
        stageIndex: 0,
      };
      if (editingDraft) {
        const idx = demoOrders.findIndex((o) => o.id === editingDraft.id);
        if (idx >= 0) demoOrders[idx] = record;
      } else {
        demoOrders.unshift(record);
      }
      submissionCart = [];
      saveJson("lpg-orders-v2", demoOrders);
      saveJson("lpg-cart", submissionCart);
      location.href = "account.html";
    }

    saveDraftBtn?.addEventListener("click", () => persistOrder(false));

    document.getElementById("orderForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      persistOrder(true);
    });

    renderCart();
    const statusEl = document.getElementById("pokeStatus");
    if (statusEl) {
      statusEl.textContent = "Enter a Pokémon name (and optional set number) above, or try one of the quick examples.";
    }
  }

  // ---------- Affiliates Page ----------
  function renderAffiliateCalc() {
    const cards = document.getElementById("affCardsRange")?.value || 60;
    const partnerCost = document.getElementById("affPartnerCost")?.value || 15;
    const retail = document.getElementById("affRetailPrice")?.value || 20;
    const valEl = document.getElementById("affCardsVal");
    const outEl = document.getElementById("affCalcResult");
    if (!outEl) return;
    if (valEl) valEl.textContent = cards;
    const m = calculateAffiliateMargin(cards, retail, Number(partnerCost) || 15);
    outEl.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:0.75rem; text-align:center;">
        <div><div style="font-size:0.72rem; color:#9ca3af;">Est. Partner Cost</div><strong style="font-size:1.25rem;">€${m.affiliateCost}</strong><div style="font-size:0.7rem; color:#9ca3af;">/ card</div></div>
        <div><div style="font-size:0.72rem; color:#9ca3af;">Est. Margin</div><strong style="font-size:1.25rem; color:#07E42B;">+€${m.profitPerCard}</strong><div style="font-size:0.7rem; color:#9ca3af;">/ card</div></div>
        <div><div style="font-size:0.72rem; color:#9ca3af;">Monthly Profit</div><strong style="font-size:1.25rem; color:#07E42B;">€${m.monthlyProfit}</strong><div style="font-size:0.7rem; color:#9ca3af;">€${m.annualProfit}/yr</div></div>
      </div>
    `;
  }

  if (currentPage === "affiliates") {
    document.getElementById("affCardsRange")?.addEventListener("input", renderAffiliateCalc);
    document.getElementById("affPartnerCost")?.addEventListener("input", renderAffiliateCalc);
    document.getElementById("affRetailPrice")?.addEventListener("input", renderAffiliateCalc);
    document.getElementById("affiliateForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      e.target.reset();
      showToast("Affiliate application received (demo)");
    });
    renderAffiliateCalc();
  }

  // ---------- QR Verify Page (Grades -> Pop Report -> Inspection Photos & Comments) ----------
  function renderQrCertificate(certObj) {
    const out = document.getElementById("qrCertContainer");
    if (!out) return;
    const maxPop = Math.max(...certObj.pop.map((p) => p.count), 1);
    const totalPop = certObj.pop.reduce((s, p) => s + p.count, 0);
    const isBelowTen = Number(certObj.grade) < 10;

    out.innerHTML = `
      <!-- 1. Grades on Top -->
      <div class="card" style="margin-bottom:1.5rem; padding:0;">
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:1rem; align-items:center; padding:1.25rem 1.5rem; border-bottom:1px solid var(--border); background:var(--bg-subtle);">
          <div>
            <span class="badge badge-green">✓ Verified Certificate · ${certObj.cert}</span>
            <h2 style="margin:0.45rem 0 0.2rem; font-size:1.5rem;">${certObj.card}</h2>
            <p class="text-muted" style="margin:0; font-size:0.9rem;">${certObj.game} · ${certObj.set}</p>
          </div>
          <div class="lpg-slab-grade" style="padding:0.65rem 1.1rem; font-size:1.65rem;">${certObj.grade}<small>${certObj.designation}</small></div>
        </div>

        <div class="subgrades-bar">
          <div class="subgrade-cell"><div class="text-muted" style="font-size:0.74rem; text-transform:uppercase;">Centering</div><strong style="font-size:1.45rem;">${certObj.subgrades.centering}</strong></div>
          <div class="subgrade-cell"><div class="text-muted" style="font-size:0.74rem; text-transform:uppercase;">Corners</div><strong style="font-size:1.45rem;">${certObj.subgrades.corners}</strong></div>
          <div class="subgrade-cell"><div class="text-muted" style="font-size:0.74rem; text-transform:uppercase;">Edges</div><strong style="font-size:1.45rem;">${certObj.subgrades.edges}</strong></div>
          <div class="subgrade-cell"><div class="text-muted" style="font-size:0.74rem; text-transform:uppercase;">Surface</div><strong style="font-size:1.45rem;">${certObj.subgrades.surface}</strong></div>
        </div>
      </div>

      <!-- 2. Population Report -->
      <div class="card" style="margin-bottom:1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; padding-bottom:0.65rem; border-bottom:1px solid var(--border);">
          <h3 style="margin:0; font-size:1.05rem;">Population Report (Pop Report)</h3>
          <span class="text-muted" style="font-size:0.84rem;">Total graded for this card: <strong>${totalPop}</strong></span>
        </div>
        ${certObj.pop.map((p) => `
          <div class="pop-bar-row">
            <strong>${p.grade}</strong>
            <div class="pop-track"><div class="pop-fill" style="width:${Math.max(6, Math.round((p.count / maxPop) * 100))}%;"></div></div>
            <span class="text-muted" style="text-align:right;">${p.count} graded</span>
          </div>
        `).join("")}
      </div>

      <!-- 3. Inspection Photos & Defect Comments -->
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.25rem; padding-bottom:0.65rem; border-bottom:1px solid var(--border);">
          <div>
            <h3 style="margin:0; font-size:1.05rem;">Lab Inspection Photos &amp; Comments</h3>
            <p class="text-muted" style="margin:0.2rem 0 0; font-size:0.84rem;">
              ${isBelowTen ? "Every documented defect that impacted the final grade is photographed below with grader notes." : "Photographic verification confirming clean centering, corners, edges, and surface."}
            </p>
          </div>
          <span class="badge">${certObj.photos.length} Photo(s)</span>
        </div>

        <div class="grid-2" style="gap:1.25rem;">
          ${certObj.photos.map((photo, idx) => `
            <figure style="margin:0; border:1px solid var(--border-strong); background:var(--bg); display:flex; flex-direction:column;">
              <div style="display:flex; justify-content:space-between; align-items:center; padding:0.6rem 0.85rem; border-bottom:1px solid var(--border); background:var(--bg-subtle); font-size:0.78rem;">
                <strong>${idx + 1}. ${photo.title}</strong>
                <span class="badge${photo.tag.startsWith("Defect") ? "" : " badge-green"}">${photo.tag}</span>
              </div>
              <div style="height:260px; overflow:hidden; background:#141619; display:flex; align-items:center; justify-content:center; border-bottom:1px solid var(--border);">
                <img
                  src="${assetUrl(photo.image)}"
                  alt="${photo.title}"
                  loading="lazy"
                  style="width:100%; height:100%; object-fit:${photo.zoom > 1 ? "cover" : "contain"}; object-position:${photo.objectPosition}; transform:scale(${photo.zoom}); transform-origin:${photo.objectPosition};"
                />
              </div>
              <figcaption style="padding:0.85rem 1rem; font-size:0.86rem; color:var(--fg-secondary); line-height:1.5;">
                ${photo.comment}
              </figcaption>
            </figure>
          `).join("")}
        </div>
      </div>
    `;
  }

  function lookupQr(certId) {
    const cleaned = (certId || "").trim().toUpperCase();
    const aliasMap = {
      "LPG-10001": "C9828786",
      "LPG-10002": "C9828791",
      "LPG-10003": "C9828794",
      "LPG-10004": "C9828799",
    };
    const resolved = aliasMap[cleaned] || cleaned;
    const found = QR_CERTS.find((c) => c.cert === resolved);
    const out = document.getElementById("qrCertContainer");
    if (!found) {
      if (out) out.innerHTML = `<div class="card"><strong>QR Certificate not found</strong><p class="text-muted">Try C9828786, C9828791, C9828794, or C9828799.</p></div>`;
      return;
    }
    const inp = document.getElementById("qrInput");
    if (inp) inp.value = found.cert;
    renderQrCertificate(found);
  }

  if (currentPage === "verify") {
    document.getElementById("qrForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      lookupQr(document.getElementById("qrInput").value);
    });

    document.querySelectorAll("[data-qr-sample]").forEach((btn) => {
      btn.addEventListener("click", () => lookupQr(btn.dataset.qrSample));
    });

    lookupQr(params.get("cert") || "C9828786");
  }

  // ---------- Account Page ----------
  function renderAccount() {
    const gate = document.getElementById("authGate");
    const dash = document.getElementById("accountDashboard");
    const emailEl = document.getElementById("dashboardUserEmail");
    const listEl = document.getElementById("ordersList");
    if (!gate || !dash || !listEl) return;

    if (!demoUser) {
      gate.style.display = "block";
      dash.style.display = "none";
      return;
    }

    gate.style.display = "none";
    dash.style.display = "block";
    if (emailEl) emailEl.textContent = `Welcome back, ${demoUser}`;

    const visible = demoOrders.filter((o) => activeOrderTab === "all" || o.status === activeOrderTab);
    if (!visible.length) {
      listEl.innerHTML = `<div class="card"><p class="text-muted" style="margin:0;">No orders in this category yet. <a href="services.html" class="text-green" style="font-weight:600;">Create a new order →</a></p></div>`;
      return;
    }

    listEl.innerHTML = visible.map((ord) => {
      const isDraft = ord.status === "draft";
      const statusBadge = isDraft
        ? `<span class="badge">Saved Draft · Unpaid</span>`
        : ord.status === "completed"
          ? `<span class="badge badge-green">Completed · Paid</span>`
          : `<span class="badge badge-green">In Progress · Paid</span>`;

      const cardsHtml = (ord.cards || []).map((c) => {
        const label = typeof c === "string" ? c : `${c.name} — ${c.set} (${c.number})`;
        const thumb = typeof c === "object" && c.image ? `<img src="${assetUrl(c.image)}" alt="${c.name}" class="cart-thumb" />` : "";
        return `<div style="display:flex; align-items:center; gap:0.6rem; padding:0.4rem 0; border-bottom:1px solid var(--border);">${thumb}<span style="font-size:0.86rem;">${label}</span></div>`;
      }).join("");

      return `
        <article class="card">
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.6rem; align-items:center;">
            <div>
              <strong>${ord.id}</strong> · <span class="badge">${ord.tier}</span> ${statusBadge}
              <div class="text-muted" style="font-size:0.8rem; margin-top:0.2rem;">Date: ${ord.date} · ${ord.cards.length} card(s) · <strong>€${Number(ord.total).toFixed(2)}</strong></div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
              ${isDraft ? `
                <a class="btn btn-outline btn-sm" href="services.html?draft=${encodeURIComponent(ord.id)}">Edit / Review</a>
                <button type="button" class="btn btn-accent btn-sm" data-pay-draft="${ord.id}">Pay Now (€${Number(ord.total).toFixed(2)})</button>
                <button type="button" class="btn btn-ghost btn-sm" data-delete-draft="${ord.id}">Delete</button>
              ` : ord.status === "completed" ? `
                <a class="btn btn-accent btn-sm" href="order-grading.html?id=${encodeURIComponent(ord.id)}">View Grading Report →</a>
              ` : `
                <button type="button" class="btn btn-outline btn-sm" data-advance-order="${ord.id}">Simulate Next Status →</button>
              `}
            </div>
          </div>

          ${!isDraft ? `
            <div class="tracker">
              ${ORDER_STAGES.map((label, sIdx) => {
                const cls = sIdx < ord.stageIndex ? "is-done" : sIdx === ord.stageIndex ? "is-current" : "";
                return `<div class="tracker-step ${cls}">${sIdx + 1}. ${label}</div>`;
              }).join("")}
            </div>
          ` : ""}

          <details style="margin-top:0.9rem;" ${isDraft ? "open" : ""}>
            <summary style="cursor:pointer; font-size:0.84rem; font-weight:600; color:var(--fg-secondary);">Review Cards in This Order (${ord.cards.length})</summary>
            <div style="margin-top:0.5rem;">${cardsHtml}</div>
          </details>
        </article>
      `;
    }).join("");

    listEl.querySelectorAll("[data-pay-draft]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = demoOrders.findIndex((o) => o.id === btn.dataset.payDraft);
        if (idx >= 0) {
          demoOrders[idx] = transitionDraftToPaid(demoOrders[idx]);
          saveJson("lpg-orders-v2", demoOrders);
          renderAccount();
          showToast(`Payment confirmed for ${demoOrders[idx].id} (demo)`);
        }
      });
    });

    listEl.querySelectorAll("[data-delete-draft]").forEach((btn) => {
      btn.addEventListener("click", () => {
        demoOrders = demoOrders.filter((o) => o.id !== btn.dataset.deleteDraft);
        saveJson("lpg-orders-v2", demoOrders);
        renderAccount();
        showToast("Draft deleted");
      });
    });

    listEl.querySelectorAll("[data-advance-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ord = demoOrders.find((o) => o.id === btn.dataset.advanceOrder);
        if (ord && ord.stageIndex < ORDER_STAGES.length - 1) {
          ord.stageIndex += 1;
          ord.status = ord.stageIndex === ORDER_STAGES.length - 1 ? "completed" : "active";
          saveJson("lpg-orders-v2", demoOrders);
          renderAccount();
          showToast(`${ord.id} → ${ORDER_STAGES[ord.stageIndex]}`);
        }
      });
    });
  }

  if (currentPage === "account") {
    document.getElementById("accountLoginForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const u = document.getElementById("accUsername").value;
      const p = document.getElementById("accPass").value;
      const errEl = document.getElementById("loginError");
      if (!validateDemoLogin(u, p)) {
        if (errEl) {
          errEl.textContent = "Invalid credentials. Use username \"Luca\" and password \"Luca\".";
          errEl.style.display = "block";
        }
        return;
      }
      if (errEl) errEl.style.display = "none";
      demoUser = "Luca";
      saveJson("lpg-user", demoUser);
      const next = params.get("next");
      if (next && /^(\.\.\/)?[a-z-]+\.html(\?[a-zA-Z0-9_=&-]+)?$/.test(next)) {
        location.href = next;
        return;
      }
      location.reload();
    });

    document.getElementById("logoutBtn")?.addEventListener("click", () => {
      demoUser = null;
      saveJson("lpg-user", null);
      location.reload();
    });

    document.querySelectorAll("[data-order-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeOrderTab = tab.dataset.orderTab;
        document.querySelectorAll("[data-order-tab]").forEach((t) => t.classList.toggle("is-active", t === tab));
        renderAccount();
      });
    });

    const tabParam = params.get("tab");
    if (tabParam && ["all", "draft", "active", "completed"].includes(tabParam)) {
      activeOrderTab = tabParam;
      document.querySelectorAll("[data-order-tab]").forEach((t) => t.classList.toggle("is-active", t.dataset.orderTab === tabParam));
    }

    renderAccount();
  }

  // ---------- Order Grading Report Page (Completed Orders) ----------
  if (currentPage === "order-grading") {
    const summaryEl = document.getElementById("gradingSummaryStrip");
    const listEl = document.getElementById("gradingCardsList");
    const kickerEl = document.getElementById("gradingBannerKicker");
    const titleEl = document.getElementById("gradingBannerTitle");
    const subEl = document.getElementById("gradingBannerSub");

    const orderId = params.get("id");
    const order =
      demoOrders.find((o) => o.id === orderId) ||
      demoOrders.find((o) => o.status === "completed") ||
      DEFAULT_ORDERS.find((o) => o.status === "completed");

    if (!demoUser) {
      if (summaryEl) summaryEl.style.display = "none";
      if (listEl) {
        listEl.innerHTML = `
          <div class="card" style="max-width:30rem; margin-inline:auto;">
            <strong style="display:block; margin-bottom:0.4rem;">Login Required</strong>
            <p class="text-muted" style="font-size:0.88rem; margin:0 0 1rem;">Please sign in (<code>Luca</code> / <code>Luca</code>) to view your order grading report.</p>
            <a class="btn btn-primary" href="account.html?next=${encodeURIComponent("order-grading.html" + (orderId ? "?id=" + orderId : ""))}">Sign In →</a>
          </div>
        `;
      }
    } else if (!order || order.status !== "completed") {
      if (summaryEl) summaryEl.style.display = "none";
      if (listEl) {
        listEl.innerHTML = `
          <div class="card">
            <strong style="display:block; margin-bottom:0.35rem;">Grading Not Yet Complete</strong>
            <p class="text-muted" style="margin:0 0 1rem; font-size:0.9rem;">This order is still in progress. Once it reaches "Grading Complete", your grades and microscope notes will appear here.</p>
            <a class="btn btn-outline btn-sm" href="account.html">← Return to My Orders</a>
          </div>
        `;
      }
    } else {
      const gradedCards = (order.cards || []).map((c, i) => buildMockGradeForCard(c, i));
      const avgGrade = (gradedCards.reduce((s, c) => s + Number(c.grade), 0) / Math.max(gradedCards.length, 1)).toFixed(2);
      const topGrade = Math.max(...gradedCards.map((c) => Number(c.grade)));

      if (kickerEl) kickerEl.textContent = `${order.id} · ${order.tier} · Grading Complete`;
      if (titleEl) titleEl.textContent = `Order ${order.id} — Grading Results`;
      if (subEl) subEl.textContent = `Completed order from ${order.date} · ${gradedCards.length} certified card(s) ready for QR verification and return shipping.`;

      if (summaryEl) {
        summaryEl.innerHTML = `
          <div class="card" style="padding:1rem;"><div class="text-muted" style="font-size:0.74rem; text-transform:uppercase;">Cards Graded</div><strong style="font-size:1.5rem;">${gradedCards.length}</strong></div>
          <div class="card" style="padding:1rem;"><div class="text-muted" style="font-size:0.74rem; text-transform:uppercase;">Highest Grade</div><strong style="font-size:1.5rem; color:var(--accent-text);">${topGrade}</strong></div>
          <div class="card" style="padding:1rem;"><div class="text-muted" style="font-size:0.74rem; text-transform:uppercase;">Average Grade</div><strong style="font-size:1.5rem;">${avgGrade}</strong></div>
          <div class="card" style="padding:1rem;"><div class="text-muted" style="font-size:0.74rem; text-transform:uppercase;">Order Status</div><strong style="font-size:1rem;">Certified &amp; Sealed</strong></div>
        `;
      }

      if (listEl) {
        listEl.innerHTML = gradedCards.map((c, idx) => `
          <article class="card" style="padding:0;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; padding:1rem 1.25rem; border-bottom:1px solid var(--border); background:var(--bg-subtle);">
              <div>
                <span class="badge badge-green">Card ${idx + 1} · Cert ${c.cert}</span>
                <h2 style="margin:0.4rem 0 0.1rem; font-size:1.2rem;">${c.name}</h2>
                <div class="text-muted" style="font-size:0.82rem;">${c.set || "Pokémon TCG"} ${c.number ? "· " + c.number : ""}</div>
              </div>
              <div style="display:flex; align-items:center; gap:0.75rem;">
                <a class="btn btn-outline btn-sm" href="verify.html?cert=${encodeURIComponent(c.cert)}">Open QR Certificate →</a>
                <div class="lpg-slab-grade" style="padding:0.5rem 0.85rem; font-size:1.35rem;">${c.grade}<small>${c.designation}</small></div>
              </div>
            </div>

            <div class="grading-card-body">
              <div class="grading-card-thumb" style="border:1px solid var(--border); background:var(--bg-subtle); padding:0.35rem;">
                ${c.image ? `<img src="${assetUrl(c.image)}" alt="${c.name}" style="width:100%; aspect-ratio:245/342; object-fit:contain;" />` : `<div style="aspect-ratio:245/342; display:flex; align-items:center; justify-content:center; font-size:0.75rem;" class="text-muted">No Scan</div>`}
              </div>
              <div>
                <div class="subgrades-bar" style="margin-bottom:1rem;">
                  <div class="subgrade-cell"><div class="text-muted" style="font-size:0.72rem; text-transform:uppercase;">Centering</div><strong style="font-size:1.2rem;">${c.subgrades.centering}</strong></div>
                  <div class="subgrade-cell"><div class="text-muted" style="font-size:0.72rem; text-transform:uppercase;">Corners</div><strong style="font-size:1.2rem;">${c.subgrades.corners}</strong></div>
                  <div class="subgrade-cell"><div class="text-muted" style="font-size:0.72rem; text-transform:uppercase;">Edges</div><strong style="font-size:1.2rem;">${c.subgrades.edges}</strong></div>
                  <div class="subgrade-cell"><div class="text-muted" style="font-size:0.72rem; text-transform:uppercase;">Surface</div><strong style="font-size:1.2rem;">${c.subgrades.surface}</strong></div>
                </div>
                <p style="margin:0 0 0.75rem; font-size:0.9rem;"><strong>Lab Inspection Notes:</strong> <span class="text-muted">${c.notes}</span></p>
                <div style="display:flex; flex-wrap:wrap; gap:0.5rem; font-size:0.8rem;">
                  <span class="badge">Pop in Grade ${c.grade}: ${c.popSame}</span>
                  <span class="badge">Pop Higher: ${c.popHigher}</span>
                </div>
              </div>
            </div>
          </article>
        `).join("");
      }
    }
  }

  // Init global language & home grid
  setLanguage(currentLang);
  if (currentPage === "home") renderBestCards();
}
