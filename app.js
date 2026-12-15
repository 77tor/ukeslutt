document.addEventListener("DOMContentLoaded", () => {
  const DB_STORAGE_KEY = "ukesluttprover_db_v1";

const TASK_TYPES = [
    { id: "none", label: "🚫 Ingen oppgave (Skjul)" },
    { id: "oveord", label: "Øveord (4–10 ruter)" },
    { id: "ordkjeder", label: "Ordkjeder (4–10 ordkjeder)" },
    { id: "ordkjeder_ruter", label: "Ordkjeder - ruter (4–10 ordkjeder)" },
    { id: "les_forsta", label: "Les og forstå (3 bilder/figurer)" },
    { id: "les_skriv", label: "Les og skriv (Luketekst 3–6 luker)" },
    { id: "les_los", label: "Les og løs (Tekst + 3–6 spm)" },
    { id: "forsta_ord", label: "Å forstå ord (Ord og begreper)" },
    { id: "forsta_ord_begrep", label: "Å forstå ord (begrepsplan)" },
    { id: "boy_verb", label: "Bøying av verb" },
  ];

const MATH_TASK_TYPES = [
    { id: "none", label: "🚫 Ingen oppgave (Skjul)" },

    { divider: true, label: "── Hoderegning ──" },

    { id: "horizontal_add", label: "Addisjon" },
    { id: "horizontal_sub", label: "Subtraksjon" },
    { id: "multiplication", label: "Multiplikasjon" },
    { id: "division", label: "Divisjon" },

    { divider: true, label: "── Oppstilt regning ──" },

    { id: "vertical_add", label: "Oppstilt addisjon" },
    { id: "vertical_sub", label: "Oppstilt subtraksjon" },
    { id: "vertical_mult", label: "Oppstilt multiplikasjon" },
    { id: "vertical_div", label: "Oppstilt divisjon" },

    { divider: true, label: "── Tall og mønster ──" },

    { id: "double_half", label: "Dobling og halvering" },
    { id: "even_odd", label: "Partall og oddetall" },
    { id: "repeated_add", label: "Gjentatt addisjon" },
    { id: "place_value", label: "Tiere og enere" },
    { id: "neighbors", label: "Nabotall" },
    { id: "sequences", label: "Tallrekker" },
    { id: "equations", label: "Likhetstegn (Finn manglende tall)" },
    { id: "number_words", label: "Tallord til tall" },
    { id: "number_line", label: "Tallinje" },
    { id: "clock", label: "Klokka" },
    { id: "word_problems", label: "Tekstoppgaver" },
    { id: "shapes", label: "Former og figurer" },
    { id: "rounding", label: "Avrunding" },
    { id: "units", label: "Målenheter" }
  ];

const MATH_TASK_LABELS = {
    place_value: "Tiere og enere",
    horizontal_add: "Addisjon",
    horizontal_sub: "Subtraksjon",
    repeated_add: "Gjentatt addisjon",
    multiplication: "Multiplikasjon",
    vertical_mult: "Oppstilt multiplikasjon",
    division: "Divisjon",
    vertical_div: "Oppstilt divisjon",
    vertical_add: "Oppstilt addisjon",
    vertical_sub: "Oppstilt subtraksjon",
    neighbors: "Nabotall",
    sequences: "Tallrekker",
    number_words: "Tallord",
    number_line: "Tallinje",
    clock: "Klokka",
    units: "Målenheter",
    word_problems: "Tekstoppgaver",
    double_half: "Dobling og halvering",
    shapes: "Former og figurer",
    rounding: "Avrunding",
    even_odd: "Partall/oddetall"
  };

// Tilstand for aktiv prøve
  let currentTest = {
    id: null,
    isCustomSaved: false,
    grade: "",
    uke: "38",
    tittel: "Uke 38 - Høst",
    slots: [],
    showPage2: true,
    mathType: "mix",
    font: "trykkskrift",
    fontSize: "medium",
    mathFont: "trykkskrift",
    mathFontSize: "medium"
  };

  let activePage = 1;
  let showAnswers = false;
  let mathData = {};
  let activeModalTarget = { slotIndex: 0, cardIndex: 0 };

  // DOM-elementer
  const gradeSelect = document.getElementById("grade-select");
  const dbSelect = document.getElementById("db-select");
  const btnDeleteDb = document.getElementById("btn-delete-db");
  const weekInput = document.getElementById("week-input");
  const titleInput = document.getElementById("title-input");
  const togglePage2 = document.getElementById("toggle-page2");
  const sheetContainer = document.getElementById("sheet-container");
  const topToolbar = document.getElementById("top-toolbar");

  // Modal-elementer
  const svgModal = document.getElementById("svg-modal");
  const modalSlotsBar = document.getElementById("modal-slots-bar");
  const svgGalleryGrid = document.getElementById("svg-gallery-grid");
  const svgSearchInput = document.getElementById("svg-search-input");
  const customImageUpload = document.getElementById("custom-image-upload");

  // Hjelpefunksjoner
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
  const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

  function getGradeData() {
    return window.TRINN_DATA[currentTest.grade];
  }

function pickVerbsForSlot(count, verbType = "mixed", verbLevel = "easy", givenMode = "inf", existingItems = []) {
  const bank = Array.isArray(window.VERB_BANK) ? window.VERB_BANK : [];
  let pool = bank.filter((v) => {
    const typeOk = verbType === "mixed" || v.type === verbType;
    const levelOk = verbLevel === "mixed" || v.level === verbLevel;
    return typeOk && levelOk;
  });
  if (!pool.length) pool = bank;

  const modes = ["inf", "pres", "pret"];
  const resolveGivenCol = () => {
    if (givenMode === "word_box") return "none";
    if (givenMode === "mixed") return modes[Math.floor(Math.random() * modes.length)];
    return modes.includes(givenMode) ? givenMode : "inf";
  };

  // Behold gyldige eksisterende rader ved endring av antall
  const kept = existingItems.slice(0, count).map((it) => ({
    ...it,
    givenCol: resolveGivenCol()
  }));

  const usedInf = new Set(kept.map((it) => it.inf));
  const candidates = pool.filter((v) => !usedInf.has(v.inf));
  const shuffled = [...(candidates.length >= count - kept.length ? candidates : pool)].sort(() => Math.random() - 0.5);

  const extra = shuffled.slice(0, Math.max(0, count - kept.length)).map((v) => ({
    inf: v.inf,
    pres: v.pres,
    pret: v.pret,
    givenCol: resolveGivenCol()
  }));

  return [...kept, ...extra];
}

// Viser bilder/<key>.png (eller item.src hvis angitt)
  function renderVisualHTML(key, cssClass = "") {
    const item = window.SVG_BANK?.[key];
    if (!item) return "";
    const cls = cssClass ? `class="${cssClass}"` : "";
    const src = item.src || `bilder/${key}.png`;
    return `<img src="${src}" ${cls} alt="${item.navn}" />`;
  }

  // --- DATABASE (localStorage + faste maler) ---
  function getSavedTests() {
    try {
      return JSON.parse(localStorage.getItem(DB_STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

function saveTestsToStorage(list) {
    try {
      localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(list));
    } catch (err) {
      alert("Kunne ikke lagre i nettleseren: " + err.message);
    }
  }

function getFolderTests(grade) {
    const all = Array.isArray(window.TEST_DATABASE) ? window.TEST_DATABASE : [];
    return all
      .filter((t) => String(t.grade || "2") === String(grade))
      .sort((a, b) => Number(a.uke || 0) - Number(b.uke || 0));
  }









function updateGradeDependentControls() {
    const hasGrade = Boolean(gradeSelect && gradeSelect.value);
    const btnNewBlank = document.getElementById("btn-new-blank");
    if (dbSelect) dbSelect.disabled = !hasGrade;
    if (btnNewBlank) btnNewBlank.disabled = !hasGrade;
  }

  function populateDatabaseDropdown() {
    const currentGrade = String(gradeSelect?.value || currentTest.grade || "");
    dbSelect.innerHTML = "";

    const placeholderOpt = document.createElement("option");
    placeholderOpt.value = "";

    // Hvis ingen trinn er valgt ennå: vis tydelig melding og deaktiver menyen
    if (!currentGrade || !window.TRINN_DATA?.[currentGrade]) {
      placeholderOpt.textContent = "-- Velg trinn først --";
      dbSelect.appendChild(placeholderOpt);
      dbSelect.value = "";
      btnDeleteDb.classList.add("hidden");
      updateGradeDependentControls();
      return;
    }

    placeholderOpt.textContent = "-- Velg en prøve --";
    dbSelect.appendChild(placeholderOpt);

    const saved = getSavedTests().filter((t) => String(t.grade || "2") === currentGrade);
    const folderTests = getFolderTests(currentGrade);
    const presets = window.TRINN_DATA[currentGrade]?.presets || [];

    // 1. Prøver fra test/-mappene delt inn i Høst og Vår
    const hostTests = folderTests.filter((t) => (t.semester || "H").toUpperCase() === "H");
    const varTests = folderTests.filter((t) => (t.semester || "").toUpperCase() === "V");

    if (hostTests.length > 0) {
      const grpHost = document.createElement("optgroup");
      grpHost.label = `🍂 ${currentGrade}. trinn – Høst (${currentGrade}H)`;
      hostTests.forEach((test) => {
        const opt = document.createElement("option");
        opt.value = `folder:${test.id}`;
        opt.textContent = `Uke ${test.uke}: ${test.tittel}`;
        grpHost.appendChild(opt);
      });
      dbSelect.appendChild(grpHost);
    }

    if (varTests.length > 0) {
      const grpVar = document.createElement("optgroup");
      grpVar.label = `🌱 ${currentGrade}. trinn – Vår (${currentGrade}V)`;
      varTests.forEach((test) => {
        const opt = document.createElement("option");
        opt.value = `folder:${test.id}`;
        opt.textContent = `Uke ${test.uke}: ${test.tittel}`;
        grpVar.appendChild(opt);
      });
      dbSelect.appendChild(grpVar);
    }

    // 2. Lokalt lagrede prøver i nettleseren
    if (saved.length > 0) {
      const grpSaved = document.createElement("optgroup");
      grpSaved.label = "💾 Mine lokalt lagrede prøver";
      saved.forEach((test) => {
        const opt = document.createElement("option");
        opt.value = `saved:${test.id}`;
        opt.textContent = `Uke ${test.uke}: ${test.tittel}`;
        grpSaved.appendChild(opt);
      });
      dbSelect.appendChild(grpSaved);
    }

    // 3. Faste maler fra trinnfilen
    if (presets.length > 0) {
      const grpPresets = document.createElement("optgroup");
      grpPresets.label = "📋 Faste maler";
      presets.forEach((preset) => {
        const opt = document.createElement("option");
        opt.value = `preset:${preset.id}`;
        opt.textContent = preset.tittel;
        grpPresets.appendChild(opt);
      });
      dbSelect.appendChild(grpPresets);
    }

    if (currentTest.id) {
      const prefix = currentTest.isFolderTest ? "folder" : (currentTest.isCustomSaved ? "saved" : "preset");
      dbSelect.value = `${prefix}:${currentTest.id}`;
    } else {
      dbSelect.value = "";
    }
    btnDeleteDb.classList.toggle("hidden", !currentTest.isCustomSaved);
    updateGradeDependentControls();
  }

function migrateLegacyMathSlots(testObj) {
    if (Array.isArray(testObj.mathSlots)) {
      if (testObj.mathSlots.length === 3) {
        testObj.mathSlots.push(createDefaultMathSlotData("none"));
      }
      if (testObj.mathSlots.length === 4) return;
    }

    const legacy = testObj.mathType || "mix";
    if (legacy === "place_value") {
      testObj.mathSlots = [
        createDefaultMathSlotData("place_value"),
        createDefaultMathSlotData("neighbors"),
        createDefaultMathSlotData("number_words"),
        createDefaultMathSlotData("none")
      ];
    } else if (legacy === "vertical") {
      testObj.mathSlots = [
        createDefaultMathSlotData("vertical_add"),
        createDefaultMathSlotData("vertical_sub"),
        createDefaultMathSlotData("equations"),
        createDefaultMathSlotData("none")
      ];
    } else {
      testObj.mathSlots = [
        createDefaultMathSlotData("place_value"),
        createDefaultMathSlotData("horizontal_add"),
        createDefaultMathSlotData("horizontal_sub"),
        createDefaultMathSlotData("none")
      ];
    }
  }

  function loadTestFromDropdown(val) {
    if (!val) return;
    const [type, id] = val.split(":");
    let found = null;

    if (type === "folder") {
      const raw = getFolderTests(gradeSelect.value || currentTest.grade).find((t) => t.id === id);
      if (raw) {
        found = deepClone(raw);
        found.isFolderTest = true;
        found.isCustomSaved = false;
      }
    } else if (type === "saved") {
      const raw = getSavedTests().find((t) => t.id === id);
      if (raw) found = deepClone(raw);
    } else if (type === "preset") {
      const raw = (getGradeData()?.presets || []).find((p) => p.id === id);
      if (raw) {
        found = deepClone(raw);
        found.isCustomSaved = false;
      }
    }

    if (!found) return;
    currentTest = found;
    syncInputsFromState();
    renderAll();
  }

  function syncInputsFromState() {
    if (gradeSelect && currentTest.grade) {
      gradeSelect.value = String(currentTest.grade);
    }
    weekInput.value = currentTest.uke;
    titleInput.value = currentTest.tittel;
    togglePage2.checked = currentTest.showPage2;
    btnDeleteDb.classList.toggle("hidden", !currentTest.isCustomSaved);
    updateGradeDependentControls();
  }


function generateWordChainsAsArrays(count, wordsPerChain, filterOpts = {}) {
    const bank = window.ORDKJEDE_BANK;
    const pool = bank
      ? bank.hentFiltrerteOrd({
          liste: filterOpts.wordList || "alleord",
          lengde: filterOpts.wordLength || "alle",
          type: filterOpts.wordType || "alle",
          minAntall: Math.max(wordsPerChain + 2, 8)
        })
      : getGradeData().ordkjedeOrd;

    return Array.from({ length: count }, () => shuffle(pool).slice(0, wordsPerChain));
  }

function prepareVocabItem(rawItem) {
    const item = deepClone(rawItem);
    const correctWord =
      item.fasit !== undefined
        ? typeof item.fasit === "number"
          ? item.alternativer[item.fasit]
          : item.fasit
        : item.korrekt !== undefined
          ? typeof item.korrekt === "number"
            ? item.alternativer[item.korrekt]
            : item.korrekt
          : item.alternativer[0];

    item.fasit = correctWord;
    item.alternativer = shuffle([...item.alternativer]);
    return item;
  }

// Hjelpefunksjon for å hente tekst til en figur basert på valgt vanskelighetsgrad
  function getLesForstaText(key, difficulty = "medium") {
    const entry = window.SVG_BANK?.[key];
    if (!entry) return "";
    if (difficulty === "easy") return entry.kortTekst || entry.standardTekst || "";
    if (difficulty === "hard") return entry.langTekst || entry.standardTekst || "";
    return entry.standardTekst || "";
  }

  // --- OPPRETT STANDARDDATA FOR EN OPPGAVETYPE ---
  function createDefaultSlotData(type) {
    if (type === "none") {
      return { type: "none" };
    }
    const data = getGradeData();

    if (type === "oveord") {
      return { type: "oveord", count: 4 };
    }

    if (type === "ordkjeder") {
      const count = 4;
      const items = Array.from({ length: count }, () => shuffle(data.ordkjedeOrd).slice(0, 3).join(""));
      return { type: "ordkjeder", count, items };
    }

    if (type === "ordkjeder_ruter") {
      const count = 3;
      const wordsPerChain = 3;
      return {
        type: "ordkjeder_ruter",
        count,
        wordsPerChain,
        items: generateWordChainsAsArrays(count, wordsPerChain)
      };
    }

    if (type === "les_forsta") {
      const difficulty = "medium";
      const keys = shuffle(data.lesFigurKeys || Object.keys(window.SVG_BANK)).slice(0, 3);
      return {
        type: "les_forsta",
        difficulty,
        items: keys.map((key) => ({
          type: "svg",
          key,
          tekst: getLesForstaText(key, difficulty)
        }))
      };
    }

    if (type === "les_skriv") {
      const sample = shuffle(data.luketekster)[0];
      return {
        type: "les_skriv",
        blankCount: 5,
        rawText: sample
      };
    }

    if (type === "les_los") {
      const sample = shuffle(data.lesOgLosBank)[0];
      return {
        type: "les_los",
        questionCount: 3,
        passage: sample.tekst,
        questions: sample.sporsmal.slice(0, 3)
      };
    }

if (type === "boy_verb") {
      const count = 3;
      const verbType = "mixed";
      const verbLevel = "easy";
      const givenMode = "inf";
      return {
        type: "boy_verb",
        count,
        verbType,
        verbLevel,
        givenMode,
        items: pickVerbsForSlot(count, verbType, verbLevel, givenMode),
        fontSize: "medium"
      };
    }

if (type === "forsta_ord" || type === "forsta_ord_begrep") {
      const bank = type === "forsta_ord_begrep" ? (data.begrepsplanBank || data.ordforstaelseBank) : data.ordforstaelseBank;
      const picked = shuffle(bank).slice(0, 4);
      return {
        type,
        count: 4,
        items: picked.map(prepareVocabItem),
        fontSize: "medium"
      };
    }
  }

  let openNorskSlotIdx = 0;
  let openMathSlotIdx = 0;


function scrollSheetToTask(subject, slotIdx) {
    // Bytt til riktig fane/side hvis brukeren klikker på en oppgave på den andre siden
    if (typeof activeSheetTab !== "undefined" && activeSheetTab !== subject) {
      activeSheetTab = subject;
      if (typeof renderAll === "function") {
        renderAll();
      } else if (typeof renderSheet === "function") {
        renderSheet();
      }
    }

    requestAnimationFrame(() => {
      const scrollArea = document.querySelector(".sheet-scroll-area");
      const pages = document.querySelectorAll("#sheet-container .a4-page");
      if (!scrollArea || !pages.length) return;

      // Finn riktig ark (Side 1 = første ark, Side 2 = andre ark dersom begge vises samtidig)
      const targetPage = subject === "math" && pages.length > 1 ? pages[1] : pages[0];
      if (!targetPage) return;

      // Finn oppgaveseksjonen som tilsvarer Oppgave 1, 2 eller 3 (hopp over evt. "none"-plasser)
      const slots = subject === "math" ? currentTest.mathSlots : currentTest.slots;
      let visibleIndex = 0;
      for (let i = 0; i < slotIdx; i++) {
        if (slots[i] && slots[i].type !== "none") visibleIndex++;
      }

      const sections = targetPage.querySelectorAll(".slots-container > .sheet-section, .sheet-section");
      const targetSection = sections[visibleIndex];

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        targetPage.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  function setupSlotAccordions() {
    [
      { prefix: "slot", subject: "norsk", getOpen: () => openNorskSlotIdx, setOpen: (i) => (openNorskSlotIdx = i) },
      { prefix: "math-slot", subject: "math", getOpen: () => openMathSlotIdx, setOpen: (i) => (openMathSlotIdx = i) }
    ].forEach(({ prefix, subject, getOpen, setOpen }) => {
      for (let idx = 0; idx < 3; idx++) {
        const typeSelect = document.getElementById(`${prefix}-type-${idx}`);
        const controlsDiv = document.getElementById(`${prefix}-controls-${idx}`);
        if (!typeSelect || !controlsDiv) continue;

        const topRow = typeSelect.closest(".inline-control") || typeSelect.parentElement;
        const label = topRow.querySelector("label");
        const card = topRow.parentElement;
        card.dataset.accordionReady = "true";

        if (label && !label.dataset.accBound) {
          label.dataset.accBound = "true";
          label.style.cursor = "pointer";
          label.style.userSelect = "none";

          label.addEventListener("click", (e) => {
            e.preventDefault();
            const isCurrentlyOpen = getOpen() === idx;
            const nextOpen = isCurrentlyOpen ? -1 : idx;
            setOpen(nextOpen);
            updateSlotAccordionStates(prefix, nextOpen);

            if (nextOpen === idx) {
              requestAnimationFrame(() => {
                card.scrollIntoView({ behavior: "smooth", block: "nearest" });
              });
              scrollSheetToTask(subject, idx);
            }
          });
        }
      }

      updateSlotAccordionStates(prefix, getOpen());
    });
  }

  function updateSlotAccordionStates(prefix, openIdx) {
    for (let idx = 0; idx < 3; idx++) {
      const typeSelect = document.getElementById(`${prefix}-type-${idx}`);
      const controlsDiv = document.getElementById(`${prefix}-controls-${idx}`);
      if (!typeSelect || !controlsDiv) continue;

      const topRow = typeSelect.closest(".inline-control") || typeSelect.parentElement;
      const label = topRow.querySelector("label");
      const isOpen = idx === openIdx;
      const isHiddenType = typeSelect.value === "none";

      controlsDiv.style.display = isOpen && !isHiddenType ? "" : "none";
      if (label) {
        label.textContent = `${isOpen && !isHiddenType ? "▼" : "▶"} Oppgave ${idx + 1}:`;
      }
    }
  }

  // --- VENSTREMENY: BYGG KONTROLLER FOR DE 3 OPPGAVEPLASSENE ---
  function renderSidebarSlots() {
    currentTest.slots.forEach((slot, idx) => {
      const typeSelect = document.getElementById(`slot-type-${idx}`);
      const controlsDiv = document.getElementById(`slot-controls-${idx}`);

      // Fyll oppgavetype-velger
      typeSelect.innerHTML = TASK_TYPES.map(
        (t) => `<option value="${t.id}" ${t.id === slot.type ? "selected" : ""}>${t.label}</option>`
      ).join("");

      if (slot.type === "none") {
        controlsDiv.innerHTML = "";
        return;
      }

      const sizeControls = `
        <div class="inline-control">
          <label>Skriftstørrelse:</label>
          <select data-tb-slot-size="${idx}">${renderSizeOptions(slot.fontSize || currentTest.fontSize || "medium")}</select>
        </div>
        ${
          slot.type === "les_forsta"
            ? `<div class="inline-control">
                <label>Bildestørrelse:</label>
                <select data-tb-les-img-size="${idx}">${renderSizeOptions(slot.imageSize || "medium")}</select>
              </div>`
            : ""
        }
      `;

// Bygg spesifikke valg for valgt oppgavetype
      if (slot.type === "oveord") {
        const count = slot.count || 4;
        if (!Array.isArray(slot.items)) slot.items = [];
        while (slot.items.length < count) slot.items.push("");
        const wordInputsHTML = Array.from({ length: count }, (_, wIdx) => `
          <div class="inline-control" style="gap:6px;">
            <label style="min-width:22px;">${wIdx + 1}.</label>
            <input type="text" placeholder="Øveord ${wIdx + 1} (kun fasit)" value="${(slot.items[wIdx] || "").replace(/"/g, "&quot;")}" data-action="oveord-word" data-slot="${idx}" data-word-idx="${wIdx}" />
          </div>
        `).join("");

        controlsDiv.innerHTML = `
          <div class="inline-control">
            <label>Antall ord (2–16):</label>
            <input type="number" min="2" max="16" value="${count}" data-action="oveord-count" data-slot="${idx}" />
          </div>
          ${sizeControls}
          <div style="margin-top:6px; display:flex; flex-direction:column; gap:4px;">
            ${wordInputsHTML}
          </div>
        `;

} else if (slot.type === "ordkjeder" || slot.type === "ordkjeder_ruter") {
        const isRuter = slot.type === "ordkjeder_ruter";
        const wCount = slot.wordsPerChain || 3;
        const curList = slot.wordList || "alleord";
        const curLen = slot.wordLength || "alle";
        const curType = slot.wordType || "alle";

        const bank = window.ORDKJEDE_BANK;
        const listOptions = (bank?.listeValg || [{ value: "alleord", label: "Standard ordliste" }])
          .map((o) => `<option value="${o.value}" ${o.value === curList ? "selected" : ""}>${o.label}</option>`)
          .join("");
        const lenOptions = (bank?.lengdeValg || [{ value: "alle", label: "Alle ordlengder" }])
          .map((o) => `<option value="${o.value}" ${o.value === curLen ? "selected" : ""}>${o.label}</option>`)
          .join("");
        const typeOptions = (bank?.typeValg || [{ value: "alle", label: "Alle ordtyper" }])
          .map((o) => `<option value="${o.value}" ${o.value === curType ? "selected" : ""}>${o.label}</option>`)
          .join("");

        controlsDiv.innerHTML = `
          <div class="inline-control">
            <label>Antall ordkjeder (2–16):</label>
            <input type="number" min="2" max="16" value="${slot.count || (isRuter ? 3 : 4)}" data-action="${isRuter ? "ordkjede-ruter-count" : "ordkjede-count"}" data-slot="${idx}" />
          </div>
          <div class="inline-control">
            <label>Ord per kjede:</label>
            <select data-action="${isRuter ? "ordkjede-ruter-words" : "ordkjede-words"}" data-slot="${idx}">
              <option value="3" ${wCount === 3 ? "selected" : ""}>3 ord</option>
              <option value="4" ${wCount === 4 ? "selected" : ""}>4 ord</option>
              <option value="5" ${wCount === 5 ? "selected" : ""}>5 ord</option>
            </select>
          </div>
          <div class="inline-control" style="width:100%;">
            <label>Ordliste:</label>
            <select data-action="ordkjede-filter" data-filter-key="wordList" data-slot="${idx}">${listOptions}</select>
          </div>
          <div class="inline-control" style="width:100%;">
            <label>Ordlengde:</label>
            <select data-action="ordkjede-filter" data-filter-key="wordLength" data-slot="${idx}">${lenOptions}</select>
          </div>
          <div class="inline-control" style="width:100%;">
            <label>Ordtype:</label>
            <select data-action="ordkjede-filter" data-filter-key="wordType" data-slot="${idx}">${typeOptions}</select>
          </div>
          ${sizeControls}
          <button type="button" class="btn btn-secondary" data-action="${isRuter ? "regen-ordkjeder-ruter" : "regen-ordkjeder"}" data-slot="${idx}">🎲 Nye ordkjeder</button>
        `;

      } else if (slot.type === "les_forsta") {
        const lesCount = slot.items?.length === 6 ? 6 : 3;
        const difficulty = slot.difficulty || "medium";
        controlsDiv.innerHTML = `
          <div class="inline-control">
            <label>Antall bilder:</label>
            <select data-les-count="${idx}">
              <option value="3" ${lesCount === 3 ? "selected" : ""}>3 bilder (1 rad)</option>
              <option value="6" ${lesCount === 6 ? "selected" : ""}>6 bilder (2 rader)</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Tekstnivå:</label>
            <select data-les-difficulty="${idx}">
              <option value="easy" ${difficulty === "easy" ? "selected" : ""}>Kort (Enkel)</option>
              <option value="medium" ${difficulty === "medium" ? "selected" : ""}>Middels (Standard)</option>
              <option value="hard" ${difficulty === "hard" ? "selected" : ""}>Lang (Vanskelig)</option>
            </select>
          </div>
          ${sizeControls}
          <button type="button" class="btn btn-secondary" data-action="open-svg-modal" data-slot="${idx}">🖼️ Velg figurer</button>
          <button type="button" class="btn btn-secondary" data-action="regen-les-forsta" data-slot="${idx}">🎲 Tilfeldige figurer</button>
        `;
      } else if (slot.type === "les_skriv") {
        controlsDiv.innerHTML = `
          <div class="inline-control">
            <label>Ønsket antall luker (2–10):</label>
            <input type="number" min="2" max="10" value="${slot.blankCount || 5}" data-action="cloze-count" data-slot="${idx}" />
          </div>
          ${sizeControls}
          <button type="button" class="btn btn-secondary" data-action="regen-cloze" data-slot="${idx}">🎲 Ny ferdig luketekst</button>
        `;
      } else if (slot.type === "les_los") {
        controlsDiv.innerHTML = `
          <div class="inline-control">
            <label>Antall spørsmål (2–8):</label>
            <input type="number" min="2" max="8" value="${slot.questionCount || 3}" data-action="question-count" data-slot="${idx}" />
          </div>
          ${sizeControls}
          <button type="button" class="btn btn-secondary" data-action="regen-les-los" data-slot="${idx}">🎲 Ny tekst & spørsmål</button>
        `;

} else if (slot.type === "boy_verb") {
        const vType = slot.verbType || "mixed";
        const vLevel = slot.verbLevel || "easy";
        const gMode = slot.givenMode || "inf";
        controlsDiv.innerHTML = `
          <div class="inline-control">
            <label>Antall verb (3–8):</label>
            <input type="number" min="3" max="8" value="${slot.count || 3}" data-action="verb-count" data-slot="${idx}" />
          </div>
          <div class="inline-control">
            <label>Verbtype:</label>
            <select data-action="verb-type" data-slot="${idx}">
              <option value="mixed" ${vType === "mixed" ? "selected" : ""}>Blanding (svake og sterke)</option>
              <option value="weak" ${vType === "weak" ? "selected" : ""}>Svake verb</option>
              <option value="strong" ${vType === "strong" ? "selected" : ""}>Sterke verb</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Vanskelighetsgrad:</label>
            <select data-action="verb-level" data-slot="${idx}">
              <option value="easy" ${vLevel === "easy" ? "selected" : ""}>Enkle ord</option>
              <option value="hard" ${vLevel === "hard" ? "selected" : ""}>Lengre / vanskeligere ord</option>
              <option value="mixed" ${vLevel === "mixed" ? "selected" : ""}>Blanding</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Hvor står ordet:</label>
            <select data-action="verb-given-mode" data-slot="${idx}">
              <option value="inf" ${gMode === "inf" ? "selected" : ""}>I infinitiv (å hoppe)</option>
              <option value="pres" ${gMode === "pres" ? "selected" : ""}>I presens (hopper)</option>
              <option value="pret" ${gMode === "pret" ? "selected" : ""}>I preteritum (hoppet)</option>
              <option value="mixed" ${gMode === "mixed" ? "selected" : ""}>Blanding i rutenettet</option>
              <option value="word_box" ${gMode === "word_box" ? "selected" : ""}>Ordboks på siden (presens)</option>
            </select>
          </div>
${sizeControls}
          <button type="button" class="btn btn-secondary" data-action="open-verb-modal" data-slot="${idx}">📋 Velg verb</button>
          <button type="button" class="btn btn-secondary" data-action="regen-verb-slot" data-slot="${idx}">🎲 Nye verb</button>
        `;

      } else if (slot.type === "forsta_ord" || slot.type === "forsta_ord_begrep") {
        controlsDiv.innerHTML = `
          <div class="inline-control">
            <label>Antall begreper (2–10):</label>
            <input type="number" min="2" max="10" value="${slot.count || 4}" data-action="vocab-count" data-slot="${idx}" />
          </div>
          ${sizeControls}
          <button type="button" class="btn btn-secondary" data-action="open-vocab-modal" data-slot="${idx}">📋 Velg ord/begreper</button>
          <button type="button" class="btn btn-secondary" data-action="regen-vocab" data-slot="${idx}">🎲 Nye tilfeldige</button>
        `;
      }

      // Velger for 3 eller 6 bilder i Les og forstå
      const lesCountSel = controlsDiv.querySelector(`[data-les-count="${idx}"]`);
      if (lesCountSel) {
        lesCountSel.addEventListener("change", (e) => {
          const newCount = Number(e.target.value);
          const diff = slot.difficulty || "medium";
          slot.count = newCount;
          if (newCount === 6 && slot.items.length < 6) {
            const usedKeys = new Set(slot.items.map((it) => it.key));
            const available = (getGradeData().lesFigurKeys || Object.keys(window.SVG_BANK)).filter((k) => !usedKeys.has(k));
            const extraKeys = shuffle(available.length >= 3 ? available : Object.keys(window.SVG_BANK)).slice(0, 6 - slot.items.length);
            extraKeys.forEach((key) => {
              slot.items.push({
                type: "svg",
                key,
                tekst: getLesForstaText(key, diff)
              });
            });
          } else if (newCount === 3 && slot.items.length > 3) {
            slot.items = slot.items.slice(0, 3);
          }
          renderSheet();
        });
      }

      // Velger for tekstnivå (Kort / Middels / Lang) i Les og forstå
      const lesDiffSel = controlsDiv.querySelector(`[data-les-difficulty="${idx}"]`);
      if (lesDiffSel) {
        lesDiffSel.addEventListener("change", (e) => {
          const newDiff = e.target.value;
          slot.difficulty = newDiff;
          slot.items.forEach((item) => {
            if (item.type === "svg" && item.key && window.SVG_BANK[item.key]) {
              item.tekst = getLesForstaText(item.key, newDiff);
            }
          });
          renderSheet();
        });
      }

      // Koble størrelsesvelgerne til arket (med automatisk plasskontroll)
      const sizeSel = controlsDiv.querySelector(`[data-tb-slot-size="${idx}"]`);
      if (sizeSel) {
        sizeSel.addEventListener("change", (e) => {
          currentTest.slots[idx].fontSize = e.target.value;
          renderSheet({ type: "slot", index: idx });
        });
      }

      const imgSizeSel = controlsDiv.querySelector(`[data-tb-les-img-size="${idx}"]`);
      if (imgSizeSel) {
        imgSizeSel.addEventListener("change", (e) => {
          currentTest.slots[idx].imageSize = e.target.value;
          renderSheet({ type: "image", index: idx });
        });
      }
    });

    setupSlotAccordions();
  }

  // Lytter for endring av oppgavetype i de 3 modulene
  document.querySelectorAll(".slot-type-select").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const idx = Number(e.target.dataset.slot);
      currentTest.slots[idx] = createDefaultSlotData(e.target.value);
      renderAll();
    });
  });

// Delegert lytter for alle kontroller inni modul-boksene
  document.querySelector(".sidebar").addEventListener("input", (e) => {
    const action = e.target.dataset.action;
    if (!action) return;
    const idx = Number(e.target.dataset.slot);
    const slot = currentTest.slots[idx];

    if (action === "oveord-word") {
      const wIdx = Number(e.target.dataset.wordIdx);
      if (!Array.isArray(slot.items)) slot.items = [];
      slot.items[wIdx] = e.target.value;
      if (showAnswers) renderSheet();
      return;
    }

    if (action === "ordkjede-filter") {
      const key = e.target.dataset.filterKey;
      slot[key] = e.target.value;
      slot.items = generateWordChainsAsArrays(slot.count, slot.wordsPerChain || 3, slot);
      renderSheet();
      return;
    }

if (action === "verb-type") {
      slot.verbType = e.target.value;
      slot.items = pickVerbsForSlot(slot.count || 3, slot.verbType, slot.verbLevel || "easy", slot.givenMode || "inf");
      renderSheet();
      return;
    }

    if (action === "verb-level") {
      slot.verbLevel = e.target.value;
      slot.items = pickVerbsForSlot(slot.count || 5, slot.verbType || "mixed", slot.verbLevel, slot.givenMode || "inf");
      renderSheet();
      return;
    }

    if (action === "verb-given-mode") {
      slot.givenMode = e.target.value;
      slot.items = pickVerbsForSlot(slot.count || 5, slot.verbType || "mixed", slot.verbLevel || "easy", slot.givenMode, slot.items || []);
      renderSheet();
      return;
    }

    if (action === "ordkjede-words" || action === "ordkjede-ruter-words") {
      const wordsCount = Number(e.target.value) || 3;
      slot.wordsPerChain = wordsCount;
      slot.items = generateWordChainsAsArrays(slot.count, wordsCount, slot);
      renderSheet();
      return;
    }

    const min = Number(e.target.min) || 3;
    const max = Number(e.target.max) || 10;
    const val = Math.min(Math.max(Number(e.target.value) || min, min), max);

    if (action === "oveord-count") {
      slot.count = val;
      if (!Array.isArray(slot.items)) slot.items = [];
      while (slot.items.length < val) slot.items.push("");
      slot.items = slot.items.slice(0, val);
      renderSidebarSlots();
      renderSheet();
    } else if (action === "ordkjede-count" || action === "ordkjede-ruter-count") {
      while (slot.items.length < val) {
        slot.items.push(...generateWordChainsAsArrays(1, slot.wordsPerChain || 3, slot));
      }
      slot.items = slot.items.slice(0, val);
      slot.count = val;
      renderSheet();
    } else if (action === "cloze-count") {
      slot.blankCount = val;
      renderSheet();
    } else if (action === "question-count") {
      const fallbackPool = getGradeData().lesOgLosBank[0].sporsmal;
      while (slot.questions.length < val) {
        slot.questions.push(fallbackPool[slot.questions.length % fallbackPool.length] || "Skriv ditt svar her:");
      }
      slot.questions = slot.questions.slice(0, val);
      slot.questionCount = val;
      renderSheet();
} else if (action === "vocab-count") {
      const data = getGradeData();
      const bank = slot.type === "forsta_ord_begrep" ? (data.begrepsplanBank || data.ordforstaelseBank) : data.ordforstaelseBank;
      while (slot.items.length < val) {
        slot.items.push(prepareVocabItem(bank[slot.items.length % bank.length]));
      }
      slot.items = slot.items.slice(0, val);
      slot.count = val;
      renderSheet();
    } else if (action === "verb-count") {
      slot.count = val;
      slot.items = pickVerbsForSlot(val, slot.verbType || "mixed", slot.verbLevel || "easy", slot.givenMode || "inf", slot.items || []);
      renderSheet();
    }
  });

document.querySelector(".sidebar").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    const idx = Number(btn.dataset.slot);
    const slot = currentTest.slots[idx];

    if (action === "regen-ordkjeder" || action === "regen-ordkjeder-ruter") {
      slot.items = generateWordChainsAsArrays(slot.count, slot.wordsPerChain || 3, slot);
      renderSheet();
    } else if (action === "open-svg-modal") {
      openSvgModal(idx, 0);
    } else if (action === "regen-les-forsta") {
      const count = slot.items?.length === 6 ? 6 : 3;
      const diff = slot.difficulty || "medium";
      const keys = shuffle(getGradeData().lesFigurKeys || Object.keys(window.SVG_BANK)).slice(0, count);
      slot.items = keys.map((key) => ({ type: "svg", key, tekst: getLesForstaText(key, diff) }));
      renderSheet();
    } else if (action === "regen-cloze") {
      slot.rawText = shuffle(getGradeData().luketekster)[0];
      renderSheet();
    } else if (action === "regen-les-los") {
      const sample = shuffle(getGradeData().lesOgLosBank)[0];
      slot.passage = sample.tekst;
      slot.questions = sample.sporsmal.slice(0, slot.questionCount);
      renderSheet();
    } else if (action === "open-vocab-modal") {
      openVocabModal(idx);
    } else if (action === "open-verb-modal") {
      openVerbModal(idx);
    } else if (action === "regen-verb-slot") {
      slot.items = pickVerbsForSlot(slot.count || 5, slot.verbType || "mixed", slot.verbLevel || "easy", slot.givenMode || "inf");
      renderSheet();
    } else if (action === "regen-vocab") {
      const data = getGradeData();
      const bank = slot.type === "forsta_ord_begrep" ? (data.begrepsplanBank || data.ordforstaelseBank) : data.ordforstaelseBank;
      slot.items = shuffle(bank).slice(0, slot.count).map(prepareVocabItem);
      renderSheet();
    }
  });



  // --- MODAL FOR LES OG FORSTÅ (FIGURER + OPPLASTING AV EGET BILDE) ---
  let modalBackupItems = null;

  function renderModalSlots() {
    const slot = currentTest.slots[activeModalTarget.slotIndex];
    if (!slot || slot.type !== "les_forsta") return;

    modalSlotsBar.innerHTML = "";
    slot.items.forEach((item, idx) => {
      const isCustom = item.type === "custom";
      const info = isCustom
        ? { navn: item.navn || "Eget bilde", visual: `<img src="${item.src}" alt="Eget bilde" />` }
        : { navn: window.SVG_BANK[item.key]?.navn || "Figur", visual: renderVisualHTML(item.key) };

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `modal-slot-card ${activeModalTarget.cardIndex === idx ? "active-slot" : ""}`;
      btn.innerHTML = `
        ${info.visual}
        <div class="modal-slot-info">
          <span class="modal-slot-label">Rute ${idx + 1}</span>
          <span class="modal-slot-name">${info.navn}</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        activeModalTarget.cardIndex = idx;
        renderModalSlots();
        renderModalGallery(svgSearchInput.value);
      });
      modalSlotsBar.appendChild(btn);
    });
  }

  function renderModalGallery(filterText = "") {
    const slot = currentTest.slots[activeModalTarget.slotIndex];
    const currentItem = slot?.items[activeModalTarget.cardIndex];
    const query = filterText.trim().toLowerCase();

    svgGalleryGrid.innerHTML = "";
    Object.entries(window.SVG_BANK)
      .sort(([, a], [, b]) => a.navn.localeCompare(b.navn, "nb"))
      .forEach(([key, item]) => {
        if (query && !item.navn.toLowerCase().includes(query)) return;

        const card = document.createElement("button");
        card.type = "button";
        card.className = `svg-gallery-item ${currentItem?.type === "svg" && currentItem.key === key ? "active" : ""}`;
        card.innerHTML = `${renderVisualHTML(key)}<span>${item.navn}</span>`;

        card.addEventListener("click", () => {
          slot.items[activeModalTarget.cardIndex] = {
            type: "svg",
            key,
            tekst: getLesForstaText(key, slot.difficulty || "medium")
          };
          renderSheet();

          if (activeModalTarget.cardIndex < slot.items.length - 1) {
            activeModalTarget.cardIndex += 1;
          }
          renderModalSlots();
          renderModalGallery(svgSearchInput.value);
        });

        svgGalleryGrid.appendChild(card);
      });
  }

  function openSvgModal(slotIndex, cardIndex = 0) {
    const slot = currentTest.slots[slotIndex];
    modalBackupItems = slot ? deepClone(slot.items) : null;
    activeModalTarget = { slotIndex, cardIndex };
    svgSearchInput.value = "";
    renderModalSlots();
    renderModalGallery();
    svgModal.classList.remove("hidden");
  }

  function confirmSvgModal() {
    modalBackupItems = null;
    svgModal.classList.add("hidden");
  }

  function cancelSvgModal() {
    const slot = currentTest.slots[activeModalTarget.slotIndex];
    if (slot && modalBackupItems) {
      slot.items = modalBackupItems;
      renderSheet();
    }
    modalBackupItems = null;
    svgModal.classList.add("hidden");
  }

  // Opplasting av eget bilde fra brukerens PC
  customImageUpload.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const slot = currentTest.slots[activeModalTarget.slotIndex];
      slot.items[activeModalTarget.cardIndex] = {
        type: "custom",
        navn: file.name.replace(/\.[^/.]+$/, ""),
        src: evt.target.result,
        tekst: "Skriv tekst til bildet her."
      };
      renderSheet();

      if (activeModalTarget.cardIndex < slot.items.length - 1) {
        activeModalTarget.cardIndex += 1;
      }
      renderModalSlots();
      renderModalGallery(svgSearchInput.value);
      customImageUpload.value = "";
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("btn-ok-modal").addEventListener("click", confirmSvgModal);
  document.getElementById("btn-cancel-modal").addEventListener("click", cancelSvgModal);
  document.getElementById("btn-close-modal").addEventListener("click", cancelSvgModal);
  svgModal.addEventListener("click", (e) => {
    if (e.target === svgModal) cancelSvgModal();
  });
  svgSearchInput.addEventListener("input", (e) => renderModalGallery(e.target.value));


// --- OPPRETT STANDARDDATA FOR EN MATTE-MODUL ---
// Genererer tallpar (a, b) ut fra min/max og tierovergang (Av/På)
  function generateArithmeticPairs(count, op, minVal, maxVal, regroupping) {
    const low = Math.max(0, Math.min(minVal, maxVal));
    const high = Math.max(low + 1, Math.max(minVal, maxVal));
    const results = [];

    for (let i = 0; i < count; i++) {
      let chosen = null;

      for (let attempt = 0; attempt < 150; attempt++) {
        let a, b;
        if (op === "+") {
          a = randInt(low, high);
          b = randInt(low, high);
          if (a + b > high) continue; // Holder også summen innenfor største tall (f.eks. 0–10 eller 0–20)
          const crossesTen = (a % 10) + (b % 10) >= 10;
          if (!regroupping && crossesTen) continue;
          if (regroupping && !crossesTen && attempt < 110) continue;
          chosen = { a, b, op: "+" };
          break;
        } else {
          a = randInt(low, high);
          b = randInt(low, a); // Sikrer at svaret >= 0
          const borrowsTen = (a % 10) < (b % 10);
          if (!regroupping && borrowsTen) continue;
          if (regroupping && !borrowsTen && attempt < 110) continue;
          chosen = { a, b, op: "-" };
          break;
        }
      }

      // Reserve hvis kombinasjonen er helt umulig (f.eks. tierovergang På i 0–10)
      if (!chosen) {
        if (op === "+") {
          const a = randInt(low, Math.floor(high / 2));
          const b = randInt(low, high - a);
          chosen = { a, b, op: "+" };
        } else {
          const a = randInt(low, high);
          const b = randInt(low, a);
          chosen = { a, b, op: "-" };
        }
      }
      results.push(chosen);
    }

    return results;
  }

// Hjelpefunksjon som skriver ethvert tall (0–999) om til norsk tallord med stor forbokstav
  function numberToNorwegianWord(n) {
    const ones = [
      "null", "en", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni",
      "ti", "elleve", "tolv", "tretten", "fjorten", "femten", "seksten", "sytten", "atten", "nitten"
    ];
    const tens = ["", "", "tjue", "tretti", "førti", "femti", "seksti", "sytti", "åtti", "nitti"];

    function build(num) {
      if (num < 20) return ones[num];
      if (num < 100) {
        const t = Math.floor(num / 10);
        const o = num % 10;
        return o === 0 ? tens[t] : `${tens[t]}${ones[o]}`;
      }
      if (num < 1000) {
        const h = Math.floor(num / 100);
        const rest = num % 100;
        const prefix = h === 1 ? "ett hundre" : `${ones[h]} hundre`;
        return rest === 0 ? prefix : `${prefix} og ${build(rest)}`;
      }
      return String(num);
    }

    const word = build(n);
    return word.charAt(0).toUpperCase() + word.slice(1);
  }


// --- OPPRETT / OPPDATER DATA FOR EN MATTE-MODUL (BEHOLDER EKSISTERENDE TALL VED INNSTILLINGSENDRING) ---
  function createDefaultMathSlotData(type, existingSlot = null) {
    if (type === "none") {
      return { type: "none" };
    }

    const forceNew = Boolean(existingSlot?.forceNew);
    const prevItems = !forceNew && existingSlot?.type === type && Array.isArray(existingSlot.items) ? existingSlot.items : [];

    const isVertical = type === "vertical_add" || type === "vertical_sub";
    const defaultMin = isVertical ? 11 : 0;
    const defaultMax = isVertical ? 99 : 20;
    const defaultCarry = isVertical ? true : false;

    const minNum = existingSlot?.minNum !== undefined ? Number(existingSlot.minNum) : defaultMin;
    const maxNum = existingSlot?.maxNum !== undefined ? Number(existingSlot.maxNum) : defaultMax;
    const regroupping = existingSlot?.regroupping !== undefined ? Boolean(existingSlot.regroupping) : defaultCarry;

if (type === "place_value") {
      const count = existingSlot?.count || 8;
      const minVal = existingSlot?.minNum !== undefined ? Math.max(0, Number(existingSlot.minNum)) : 10;
      const maxVal = existingSlot?.maxNum !== undefined ? Math.max(minVal, Number(existingSlot.maxNum)) : 99;

      // Hvilke av de 3 oppgavetypene som er aktive ("tens" = mangler tiere, "ones" = mangler enere, "both" = mangler begge)
      const defaultModes = ["tens", "ones"];
      let pvModes = Array.isArray(existingSlot?.pvModes) && existingSlot.pvModes.length > 0
        ? existingSlot.pvModes.filter((m) => ["tens", "ones", "both"].includes(m))
        : defaultModes;
      if (!pvModes.length) pvModes = ["tens"];

      const getMode = (it) => it.mode || (it.hideTens ? "tens" : "ones");

      // Behold gyldige eksisterende oppgaver gruppert per aktiv mode
      const keptByMode = {};
      pvModes.forEach((m) => { keptByMode[m] = []; });
      prevItems.forEach((it) => {
        if (it.total >= minVal && it.total <= maxVal) {
          const m = getMode(it);
          if (keptByMode[m]) keptByMode[m].push({ ...it, mode: m });
        }
      });

      // Fordel totalt antall oppgaver jevnt over de valgte kolonnene/typene
      const basePerCol = Math.floor(count / pvModes.length);
      const remainder = count % pvModes.length;
      const finalItems = [];

      pvModes.forEach((m, colIdx) => {
        const targetCount = basePerCol + (colIdx < remainder ? 1 : 0);
        const keptForMode = keptByMode[m].slice(0, targetCount);
        const needed = targetCount - keptForMode.length;
        const extra = Array.from({ length: needed }, () => {
          const total = randInt(minVal, maxVal);
          const ones = total % 10;
          const tens = total - ones;
          return { total, tens, ones, mode: m, hideTens: m === "tens" };
        });
        finalItems.push(...keptForMode, ...extra);
      });

      return {
        type: "place_value",
        count,
        minNum: minVal,
        maxNum: maxVal,
        pvModes,
        items: finalItems,
        fontSize: existingSlot?.fontSize || "medium"
      };
    }

if (type === "horizontal_add" || type === "horizontal_sub") {
      const op = type === "horizontal_add" ? "+" : "-";
      const cols = existingSlot?.cols === 2 ? 2 : 3;
      const headingObj = { type, count: existingSlot?.count || 6, cols, minNum, maxNum, regroupping, fontSize: existingSlot?.fontSize || "medium" };
      const count = headingObj.count;
      const kept = prevItems.filter((eq) => {
        const m = String(eq).match(/(\d+)\s*([+-])\s*(\d+)/);
        if (!m || m[2] !== op) return false;
        const a = Number(m[1]), b = Number(m[3]);
        return a >= minNum && a <= maxNum && b >= minNum && b <= maxNum;
      }).slice(0, count);
      const needed = count - kept.length;
      const extra = needed > 0 ? generateArithmeticPairs(needed, op, minNum, maxNum, regroupping).map((p) => `${p.a} ${op} ${p.b} =`) : [];
      return { ...headingObj, items: [...kept, ...extra] };
    }

if (type === "repeated_add") {
      const count = Math.max(2, Number(existingSlot?.count) || 4);
      const minVal = existingSlot?.minNum !== undefined ? Math.max(1, Number(existingSlot.minNum)) : 2;
      const maxVal = existingSlot?.maxNum !== undefined ? Math.max(minVal, Number(existingSlot.maxNum)) : 10;
      const minTerms = existingSlot?.minTerms !== undefined ? Math.max(2, Math.min(8, Number(existingSlot.minTerms))) : 2;
      const maxTerms = existingSlot?.maxTerms !== undefined ? Math.max(minTerms, Math.min(8, Number(existingSlot.maxTerms))) : 3;
      const includeAnswer = existingSlot?.includeAnswer !== undefined ? Boolean(existingSlot.includeAnswer) : false;

      const kept = prevItems
        .filter((it) => it && it.num >= minVal && it.num <= maxVal && it.terms >= minTerms && it.terms <= maxTerms)
        .slice(0, count);

      const needed = count - kept.length;
      const extra = Array.from({ length: needed }, () => ({
        num: randInt(minVal, maxVal),
        terms: randInt(minTerms, maxTerms)
      }));

      return {
        type: "repeated_add",
        count,
        minNum: minVal,
        maxNum: maxVal,
        minTerms,
        maxTerms,
        includeAnswer,
        items: [...kept, ...extra],
        fontSize: existingSlot?.fontSize || "medium"
      };
    }

    if (type === "multiplication") {
      const count = Math.max(2, Number(existingSlot?.count) || 6);
      const minVal = existingSlot?.minNum !== undefined ? Math.max(0, Number(existingSlot.minNum)) : 1;
      const maxVal = existingSlot?.maxNum !== undefined ? Math.max(minVal, Number(existingSlot.maxNum)) : 10;
      const multMode = ["standard", "missing_first", "missing_second", "missing_any", "mixed"].includes(existingSlot?.multMode)
        ? existingSlot.multMode
        : "standard";

      const pickBlankPos = () => {
        if (multMode === "standard") return 2;
        if (multMode === "missing_first") return 0;
        if (multMode === "missing_second") return 1;
        if (multMode === "missing_any") return randInt(0, 1);
        return randInt(0, 2);
      };

      const isBlankOk = (pos) => {
        if (multMode === "standard") return pos === 2;
        if (multMode === "missing_first") return pos === 0;
        if (multMode === "missing_second") return pos === 1;
        if (multMode === "missing_any") return pos === 0 || pos === 1;
        return true;
      };

      const kept = prevItems
        .filter((it) => it && it.a >= minVal && it.a <= maxVal && it.b >= minVal && it.b <= maxVal && isBlankOk(it.blankPos))
        .slice(0, count);

      const needed = count - kept.length;
      const extra = Array.from({ length: needed }, () => {
        let a = randInt(minVal, maxVal);
        let b = randInt(minVal, maxVal);
        const blankPos = pickBlankPos();
        if (blankPos === 0 && b === 0 && maxVal >= 1) b = randInt(Math.max(1, minVal), maxVal);
        if (blankPos === 1 && a === 0 && maxVal >= 1) a = randInt(Math.max(1, minVal), maxVal);
        return { a, b, blankPos };
      });

      return {
        type: "multiplication",
        count,
        minNum: minVal,
        maxNum: maxVal,
        multMode,
        items: [...kept, ...extra],
        fontSize: existingSlot?.fontSize || "medium"
      };
    }

if (type === "vertical_mult") {
      const count = Math.max(2, Number(existingSlot?.count) || 6);

      // Faktor 1 (standard: 2 siffer, 12–99)
      const f1Digits = [1, 2, 3].includes(Number(existingSlot?.f1Digits)) ? Number(existingSlot.f1Digits) : 2;
      const f1Min = existingSlot?.f1Min !== undefined ? Math.max(1, Number(existingSlot.f1Min)) : 12;
      const f1Max = existingSlot?.f1Max !== undefined ? Math.max(f1Min, Number(existingSlot.f1Max)) : 99;

      // Faktor 2 (standard: 1 siffer, 2–9)
      const f2Digits = [1, 2, 3].includes(Number(existingSlot?.f2Digits)) ? Number(existingSlot.f2Digits) : 1;
      const f2Min = existingSlot?.f2Min !== undefined ? Math.max(1, Number(existingSlot.f2Min)) : 2;
      const f2Max = existingSlot?.f2Max !== undefined ? Math.max(f2Min, Number(existingSlot.f2Max)) : 9;

      const kept = prevItems
        .filter((it) => it && it.a >= f1Min && it.a <= f1Max && it.b >= f2Min && it.b <= f2Max)
        .slice(0, count);

      const needed = count - kept.length;
      const extra = Array.from({ length: needed }, () => ({
        a: randInt(f1Min, f1Max),
        b: randInt(f2Min, f2Max)
      }));

      return {
        type: "vertical_mult",
        count,
        f1Digits,
        f1Min,
        f1Max,
        f2Digits,
        f2Min,
        f2Max,
        items: [...kept, ...extra],
        fontSize: existingSlot?.fontSize || "medium"
      };
    }

if (type === "clock") {
      const formatNorwegianClockText = (hour24, minute) => {
        const hourNames = [
          "tolv", "ett", "to", "tre", "fire", "fem",
          "seks", "sju", "åtte", "ni", "ti", "elleve"
        ];
        const minNames = {
          5: "fem", 10: "ti", 15: "kvart", 20: "tjue", 25: "fem på halv"
        };
        const curH = hourNames[hour24 % 12];
        const nextH = hourNames[(hour24 + 1) % 12];

        if (minute === 0) return `klokka ${curH}`;
        if (minute === 15) return `kvart over ${curH}`;
        if (minute === 30) return `halv ${nextH}`;
        if (minute === 45) return `kvart på ${nextH}`;
        if (minute === 25) return `fem på halv ${nextH}`;
        if (minute === 35) return `fem over halv ${nextH}`;
        if (minute < 30) return `${minNames[minute]} over ${curH}`;
        return `${minNames[60 - minute]} på ${nextH}`;
      };

      const clockMode = existingSlot?.clockMode || "read_analog_single";
      const clockStep = Number(existingSlot?.clockStep) || 15; // 60 | 30 | 15 | 5
      const clockPeriod = existingSlot?.clockPeriod || "day"; // "day" | "evening" | "mixed"
      const defaultCount = clockMode === "read_analog_both" ? 2 : clockMode === "text_to_digital" ? 4 : 3;
      const count = Math.min(12, Math.max(2, Number(existingSlot?.count) || defaultCount));

      // Behold gyldige eksisterende klokkeslett hvis presisjon og døgnperiode matcher
      const kept = prevItems
        .filter((it) => {
          if (it.minute % clockStep !== 0) return false;
          const isDay = it.hour24 >= 1 && it.hour24 <= 12;
          if (clockPeriod === "day" && !isDay) return false;
          if (clockPeriod === "evening" && isDay) return false;
          return true;
        })
        .slice(0, count);

      const allowedMinutes = [];
      for (let m = 0; m < 60; m += clockStep) {
        allowedMinutes.push(m);
      }

      const items = [...kept];
      const used = new Set(items.map((it) => `${it.hour24}:${it.minute}`));
      let safety = 0;

      while (items.length < count && safety < 300) {
        safety++;
        const baseHour = Math.floor(Math.random() * 12); // 0–11
        const minute = allowedMinutes[Math.floor(Math.random() * allowedMinutes.length)];

        let hour24 = baseHour;
        if (clockPeriod === "day") {
          hour24 = baseHour === 0 ? 12 : baseHour; // 01:00–12:55
        } else if (clockPeriod === "evening") {
          hour24 = baseHour === 0 ? 0 : baseHour + 12; // 13:00–00:55
        } else {
          hour24 = Math.random() < 0.5 ? (baseHour === 0 ? 12 : baseHour) : (baseHour === 0 ? 0 : baseHour + 12);
        }

        const key = `${hour24}:${minute}`;
        if (used.has(key) && safety < 200) continue;
        used.add(key);

        const dayH = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
        const nightH = hour24 === 12 ? 0 : hour24 < 12 ? hour24 + 12 : hour24;
        const pad = (n) => String(n).padStart(2, "0");

items.push({
          hour24,
          minute,
          digitalPrimary: `${pad(hour24)}:${pad(minute)}`,
          digitalDay: `${pad(dayH)}:${pad(minute)}`,
          digitalNight: `${pad(nightH)}:${pad(minute)}`,
          textLabel: formatNorwegianClockText(hour24, minute),
          drawPromptType: items.length % 2 === 0 ? "digital" : "text"
        });
      }

      return {
        type: "clock",
        count,
        clockMode,
        clockStep,
        clockPeriod,
        fontSize: existingSlot?.fontSize || "medium",
        items
      };
    }

if (type === "shapes") {
      const bank = window.formData || {};
      const subType = ["count_scene", "dot_grid", "odd_one_out", "name_shapes"].includes(existingSlot?.shSubType)
        ? existingSlot.shSubType
        : "count_scene";
      const dimMode = ["2d", "3d", "mixed"].includes(existingSlot?.shDimMode)
        ? existingSlot.shDimMode
        : "2d";

      const defaultCounts = { count_scene: 1, dot_grid: 1, odd_one_out: 3, name_shapes: 6 };
      const count = existingSlot?.shSubType === subType && existingSlot?.count
        ? Number(existingSlot.count)
        : defaultCounts[subType];

      const makeTally = (n) => {
        const groups = Math.floor(n / 5);
        const rem = n % 5;
        return [...Array(groups).fill("卌"), "|".repeat(rem)].filter(Boolean).join(" ");
      };

      if (subType === "count_scene") {
        const scenes = Array.isArray(bank.scenes) ? bank.scenes : [];
        const prevId = prevItems[0]?.id;
        const candidates = scenes.filter((s) => s.id !== prevId);
        const pool = candidates.length ? candidates : scenes;
        const picked = pool[Math.floor(Math.random() * pool.length)];

        return {
          type: "shapes",
          count: 1,
          shSubType: subType,
          shDimMode: dimMode,
          fontSize: existingSlot?.fontSize || "medium",
          items: picked
            ? [{
                ...picked,
                tallies: {
                  sirkel: makeTally(picked.counts.sirkel),
                  trekant: makeTally(picked.counts.trekant),
                  firkant: makeTally(picked.counts.firkant)
                }
              }]
            : []
        };
      }

      if (subType === "dot_grid") {
        const grids = Array.isArray(bank.dotGrids) ? bank.dotGrids : [];
        const prevId = prevItems[0]?.id;
        const candidates = grids.filter((g) => g.id !== prevId);
        const pool = candidates.length ? candidates : grids;
        const picked = pool[Math.floor(Math.random() * pool.length)];

        return {
          type: "shapes",
          count: 1,
          shSubType: subType,
          shDimMode: dimMode,
          fontSize: existingSlot?.fontSize || "medium",
          items: picked ? [picked] : []
        };
      }

      if (subType === "odd_one_out") {
        const rowsPool = Array.isArray(bank.oddOneOut) ? bank.oddOneOut : [];
        const wanted = Math.min(5, Math.max(2, count));
        const shuffled = [...rowsPool].sort(() => Math.random() - 0.5).slice(0, wanted);
        const randomizedRows = shuffled.map((r) => {
          const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
          return {
            rule: r.rule,
            svgs: order.map((idx) => r.svgs[idx]),
            oddIndex: order.indexOf(r.oddIndex)
          };
        });

        return {
          type: "shapes",
          count: wanted,
          shSubType: subType,
          shDimMode: dimMode,
          fontSize: existingSlot?.fontSize || "medium",
          items: randomizedRows
        };
      }

      // subType === "name_shapes"
      const list2D = Array.isArray(bank.shapes2D) ? bank.shapes2D : [];
      const list3D = Array.isArray(bank.shapes3D) ? bank.shapes3D : [];
      const pool = dimMode === "3d" ? list3D : dimMode === "mixed" ? [...list2D, ...list3D] : list2D;
      const wanted = Math.min(9, Math.max(3, count));
      const picked = [...pool].sort(() => Math.random() - 0.5).slice(0, wanted);

      return {
        type: "shapes",
        count: wanted,
        shSubType: subType,
        shDimMode: dimMode,
        fontSize: existingSlot?.fontSize || "medium",
        items: picked
      };
    }

if (type === "rounding") {
      const mode = ["round_only", "calc_add", "calc_sub", "calc_mixed"].includes(existingSlot?.rndMode)
        ? existingSlot.rndMode
        : "round_only";
      let target = ["nearest_1", "nearest_10", "nearest_100"].includes(existingSlot?.rndTarget)
        ? existingSlot.rndTarget
        : "nearest_10";
      let digits = ["2", "3", "4", "decimal"].includes(existingSlot?.rndDigits)
        ? existingSlot.rndDigits
        : "2";

      // Sikre fornuftig kombinasjon mellom "avrund til" og "talltype"
      if (target === "nearest_1" && digits !== "decimal") {
        digits = "decimal";
      } else if (target !== "nearest_1" && digits === "decimal") {
        digits = target === "nearest_100" ? "3" : "2";
      }

      const defaultCount = mode === "round_only" ? 6 : 4;
      const count = Math.min(16, Math.max(2, Number(existingSlot?.count) || defaultCount));

      const fmtNo = (n) => {
        const rounded = Math.round(n * 1000) / 1000;
        return String(rounded).replace(".", ",");
      };

      const roundToTarget = (num, tgt) => {
        const step = tgt === "nearest_100" ? 100 : tgt === "nearest_10" ? 10 : 1;
        return Math.round(num / step) * step;
      };

      const randomNumber = () => {
        if (digits === "decimal") {
          // 1 eller 2 desimaler mellom 1,1 og 49,9 (unngår rene heltall)
          const whole = 1 + Math.floor(Math.random() * 48);
          const tenths = 1 + Math.floor(Math.random() * 9);
          const hundredths = Math.random() < 0.35 ? Math.floor(Math.random() * 10) : 0;
          return Math.round((whole + tenths / 10 + hundredths / 100) * 100) / 100;
        }
        const min = digits === "4" ? 1001 : digits === "3" ? 101 : 11;
        const max = digits === "4" ? 9999 : digits === "3" ? 999 : 99;
        let n = min + Math.floor(Math.random() * (max - min + 1));
        // Unngå at tallet allerede slutter på 0 (eller 00 for hundrer) så eleven faktisk må avrunde
        const mod = target === "nearest_100" ? 100 : 10;
        if (n % mod === 0) {
          n = n + 3 <= max ? n + 3 : n - 3;
        }
        return n;
      };

      const generateItem = () => {
        if (mode === "round_only") {
          const a = randomNumber();
          const rA = roundToTarget(a, target);
          return {
            kind: "round_only",
            a,
            aStr: fmtNo(a),
            rAStr: fmtNo(rA)
          };
        }

        const op =
          mode === "calc_mixed"
            ? Math.random() < 0.5
              ? "+"
              : "−"
            : mode === "calc_sub"
            ? "−"
            : "+";

        let a = randomNumber();
        let b = randomNumber();
        if (op === "−" && roundToTarget(a, target) < roundToTarget(b, target)) {
          [a, b] = [b, a];
        }
        const rA = roundToTarget(a, target);
        const rB = roundToTarget(b, target);
        const ans = op === "+" ? rA + rB : rA - rB;

        return {
          kind: "calc",
          op,
          a,
          b,
          aStr: fmtNo(a),
          bStr: fmtNo(b),
          rAStr: fmtNo(rA),
          rBStr: fmtNo(rB),
          ansStr: fmtNo(ans)
        };
      };

      const kept = prevItems.slice(0, count);
      const needed = Math.max(0, count - kept.length);
      const generated = [];
      const seen = new Set(kept.map((it) => `${it.kind}:${it.op || ""}:${it.aStr}:${it.bStr || ""}`));

      for (let i = 0; i < needed; i++) {
        let candidate = generateItem();
        let tries = 0;
        while (seen.has(`${candidate.kind}:${candidate.op || ""}:${candidate.aStr}:${candidate.bStr || ""}`) && tries < 25) {
          candidate = generateItem();
          tries++;
        }
        seen.add(`${candidate.kind}:${candidate.op || ""}:${candidate.aStr}:${candidate.bStr || ""}`);
        generated.push(candidate);
      }

      return {
        type: "rounding",
        count,
        rndMode: mode,
        rndTarget: target,
        rndDigits: digits,
        fontSize: existingSlot?.fontSize || "medium",
        items: [...kept, ...generated]
      };
    }

if (type === "units") {
      const UNIT_DEFS = {
        length: {
          defaultUnits: ["mm", "cm", "dm", "m", "km"],
          units: [
            { id: "mm", label: "mm", factor: 1 },
            { id: "cm", label: "cm", factor: 10 },
            { id: "dm", label: "dm", factor: 100 },
            { id: "m", label: "m", factor: 1000 },
            { id: "km", label: "km", factor: 1000000 },
            { id: "mil", label: "mil", factor: 10000000 }
          ]
        },
        mass: {
          defaultUnits: ["g", "hg", "kg", "tonn"],
          units: [
            { id: "g", label: "g", factor: 1 },
            { id: "hg", label: "hg", factor: 100 },
            { id: "kg", label: "kg", factor: 1000 },
            { id: "tonn", label: "tonn", factor: 1000000 }
          ]
        },
        time: {
          defaultUnits: ["sekunder", "minutter", "timer", "døgn"],
          units: [
            { id: "sekunder", label: "sekunder", factor: 1 },
            { id: "minutter", label: "minutter", factor: 60 },
            { id: "timer", label: "timer", factor: 3600 },
            { id: "døgn", label: "døgn", factor: 86400 },
            { id: "dager", label: "dager", factor: 86400 },
            { id: "uker", label: "uker", factor: 604800 },
            { id: "mnd", label: "mnd", factor: 2592000 },     // 30 dager (skolestandard)
            { id: "år", label: "år", factor: 31536000 }       // 365 dager (skolestandard)
          ]
        }
      };

      const category = ["length", "mass", "time"].includes(existingSlot?.unitCategory)
        ? existingSlot.unitCategory
        : "length";
      const catDef = UNIT_DEFS[category];
      const validIds = catDef.units.map((u) => u.id);

      let selectedUnits = Array.isArray(existingSlot?.selectedUnits)
        ? existingSlot.selectedUnits.filter((id) => validIds.includes(id))
        : [...catDef.defaultUnits];

      if (selectedUnits.length < 2) {
        selectedUnits = [...catDef.defaultUnits].slice(0, 2);
      }

      const allowDecimals = Boolean(existingSlot?.unitDecimals);
      const direction = ["both", "to_smaller", "to_larger"].includes(existingSlot?.unitDirection)
        ? existingSlot.unitDirection
        : "both";
      const count = Math.min(16, Math.max(2, Number(existingSlot?.count) || 6));

      const formatNo = (num) => {
        const rounded = Math.round(num * 100) / 100;
        return String(rounded).replace(".", ",");
      };

      const isValidPair = (uFrom, uTo) => {
        if (uFrom.id === uTo.id) return false;
        // Unngå meningsløs 1:1-konvertering mellom døgn og dager
        if ((uFrom.id === "døgn" && uTo.id === "dager") || (uFrom.id === "dager" && uTo.id === "døgn")) {
          return false;
        }
        const ratio = uFrom.factor > uTo.factor ? uFrom.factor / uTo.factor : uTo.factor / uFrom.factor;
        // Unngå ekstremt store hopp (f.eks. sekunder til år eller mm til mil)
        return Number.isInteger(ratio) && ratio <= 10000;
      };

      const activeUnitObjs = catDef.units.filter((u) => selectedUnits.includes(u.id));
      const candidatePairs = [];
      for (const uFrom of activeUnitObjs) {
        for (const uTo of activeUnitObjs) {
          if (!isValidPair(uFrom, uTo)) continue;
          const isToSmaller = uFrom.factor > uTo.factor;
          if (direction === "to_smaller" && !isToSmaller) continue;
          if (direction === "to_larger" && isToSmaller) continue;
          candidatePairs.push([uFrom, uTo]);
        }
      }

      const kept = prevItems
        .filter((it) => {
          if (!selectedUnits.includes(it.fromId) || !selectedUnits.includes(it.toId)) return false;
          if (!allowDecimals && (String(it.fromStr).includes(",") || String(it.toStr).includes(","))) return false;
          const uFrom = activeUnitObjs.find((u) => u.id === it.fromId);
          const uTo = activeUnitObjs.find((u) => u.id === it.toId);
          if (!uFrom || !uTo) return false;
          if (direction === "to_smaller" && uFrom.factor <= uTo.factor) return false;
          if (direction === "to_larger" && uFrom.factor >= uTo.factor) return false;
          return true;
        })
        .slice(0, count);

      const items = [...kept];
      const usedKeys = new Set(items.map((it) => `${it.fromStr}_${it.fromId}_${it.toId}`));
      let safety = 0;

      while (items.length < count && safety < 400) {
        safety++;
        if (candidatePairs.length === 0) break;

        const [uFrom, uTo] = candidatePairs[Math.floor(Math.random() * candidatePairs.length)];
        let fromVal, toVal;

        if (uFrom.factor > uTo.factor) {
          // Fra større til mindre enhet (f.eks. m -> cm, timer -> minutter)
          const ratio = uFrom.factor / uTo.factor;
          if (allowDecimals && Math.random() < 0.5) {
            const decSteps = ratio % 4 === 0 ? [0.25, 0.5, 0.75, 1.5, 2.5, 3.5] : [0.5, 1.5, 2.5, 3.5, 4.5];
            fromVal = decSteps[Math.floor(Math.random() * decSteps.length)];
            if (ratio >= 10 && Math.random() < 0.4) {
              fromVal = randInt(1, 9) + randInt(1, 9) / 10;
            }
          } else {
            const maxBase = ratio >= 1000 ? 15 : ratio >= 60 ? 12 : 35;
            fromVal = randInt(1, maxBase);
          }
          toVal = Math.round(fromVal * ratio * 100) / 100;
        } else {
          // Fra mindre til større enhet (f.eks. cm -> m, minutter -> timer)
          const ratio = uTo.factor / uFrom.factor;
          if (allowDecimals && Math.random() < 0.55) {
            const decTargets =
              ratio % 4 === 0
                ? [0.25, 0.5, 0.75, 1.25, 1.5, 2.5, 3.5]
                : [0.5, 1.5, 2.5, 3.5, 4.5];
            toVal = decTargets[Math.floor(Math.random() * decTargets.length)];
            if (ratio >= 100 && Math.random() < 0.5) {
              toVal = Math.round((randInt(1, 45) / 10) * 10) / 10;
              if (Number.isInteger(toVal)) toVal += 0.5;
            }
          } else {
            const maxTarget = ratio >= 1000 ? 15 : ratio >= 60 ? 12 : 30;
            toVal = randInt(1, maxTarget);
          }
          fromVal = Math.round(toVal * ratio * 100) / 100;
        }

        if (!allowDecimals && (!Number.isInteger(fromVal) || !Number.isInteger(toVal))) continue;

        const fromStr = formatNo(fromVal);
        const toStr = formatNo(toVal);
        const key = `${fromStr}_${uFrom.id}_${uTo.id}`;
        if (usedKeys.has(key) && safety < 300) continue;
        usedKeys.add(key);

        items.push({
          fromId: uFrom.id,
          toId: uTo.id,
          fromUnit: uFrom.label,
          toUnit: uTo.label,
          fromStr,
          toStr
        });
      }

      return {
        type: "units",
        count,
        unitCategory: category,
        selectedUnits,
        unitDecimals: allowDecimals,
        unitDirection: direction,
        fontSize: existingSlot?.fontSize || "medium",
        items
      };
    }

if (type === "double_half") {
      const diff = ["easy", "medium", "hard"].includes(existingSlot?.dhDifficulty)
        ? existingSlot.dhDifficulty
        : "easy";
      const mode = ["mixed", "double", "half"].includes(existingSlot?.dhMode)
        ? existingSlot.dhMode
        : "mixed";
      const useDecimals = Boolean(existingSlot?.dhDecimals);
      const count = Math.min(16, Math.max(2, Number(existingSlot?.count) || 4));

      const defaultRanges = {
        easy: { min: 2, max: 20 },
        medium: { min: 10, max: 100 },
        hard: { min: 25, max: 500 }
      };
      const def = defaultRanges[diff];
      const minVal = existingSlot?.min !== undefined ? Number(existingSlot.min) : def.min;
      const maxVal = existingSlot?.max !== undefined ? Math.max(minVal + 1, Number(existingSlot.max)) : def.max;

      const fmtNo = (n) => {
        const rounded = Math.round(n * 1000) / 1000;
        return String(rounded).replace(".", ",");
      };

      const computeAnswer = (num, op) => (op === "double" ? num * 2 : num / 2);

      const generateItem = () => {
        const op =
          mode === "mixed"
            ? Math.random() < 0.5
              ? "double"
              : "half"
            : mode;

        let num = minVal;

        if (!useDecimals) {
          // HELE TALL
          if (diff === "easy") {
            // Enkle tall: partall eller runde tiere/femmere
            const candidates = [];
            for (let n = Math.ceil(minVal); n <= Math.floor(maxVal); n++) {
              if (op === "half" && n % 2 === 0) candidates.push(n);
              if (op === "double" && (n <= 10 || n % 5 === 0 || n % 2 === 0)) candidates.push(n);
            }
            num = candidates.length > 0
              ? candidates[Math.floor(Math.random() * candidates.length)]
              : Math.max(2, Math.round((minVal + maxVal) / 2) * 2);
          } else if (diff === "medium") {
            if (op === "half") {
              // Partall innenfor [minVal, maxVal]
              const lo = Math.ceil(minVal / 2);
              const hi = Math.floor(maxVal / 2);
              num = hi >= lo ? (lo + Math.floor(Math.random() * (hi - lo + 1))) * 2 : Math.round(minVal);
            } else {
              num = Math.floor(minVal) + Math.floor(Math.random() * (Math.floor(maxVal) - Math.floor(minVal) + 1));
            }
          } else {
            // Vanskelige hele tall (inkl. oddetall ved halvering -> ,5, eller større tall med tierovergang)
            num = Math.floor(minVal) + Math.floor(Math.random() * (Math.floor(maxVal) - Math.floor(minVal) + 1));
            if (op === "half" && num % 2 === 0 && maxVal - minVal >= 2) {
              num = num + 1 <= maxVal ? num + 1 : num - 1;
            }
          }
        } else {
          // TALL MED DESIMALER
          if (diff === "easy") {
            // Enkle halve tall (f.eks. 1,5 - 2,5 - 4,5) eller rene tiendedeler uten tierovergang (f.eks. 1,2 - 2,4)
            const step = op === "half" ? 0.2 : 0.5;
            const lo = Math.ceil(minVal / step);
            const hi = Math.floor(maxVal / step);
            const pick = hi >= lo ? lo + Math.floor(Math.random() * (hi - lo + 1)) : lo;
            num = Math.round(pick * step * 10) / 10;
            if (Number.isInteger(num) && num + step <= maxVal) num = Math.round((num + step) * 10) / 10;
          } else if (diff === "medium") {
            // 1 desimal (tiendedeler)
            const lo = Math.ceil(minVal * 10);
            const hi = Math.floor(maxVal * 10);
            let raw = (lo + Math.floor(Math.random() * Math.max(1, hi - lo + 1))) / 10;
            if (Number.isInteger(raw) && raw + 0.5 <= maxVal) raw += 0.5;
            num = Math.round(raw * 10) / 10;
          } else {
            // Vanskelige: 1 eller 2 desimaler (f.eks. 3,75 eller 14,7)
            const scale = Math.random() < 0.5 ? 10 : 100;
            const lo = Math.ceil(minVal * scale);
            const hi = Math.floor(maxVal * scale);
            let raw = (lo + Math.floor(Math.random() * Math.max(1, hi - lo + 1))) / scale;
            if (Number.isInteger(raw) && raw + 0.25 <= maxVal) raw += 0.25;
            num = Math.round(raw * 100) / 100;
          }
        }

        const ans = computeAnswer(num, op);
        return {
          op,
          num,
          numStr: fmtNo(num),
          ans,
          ansStr: fmtNo(ans)
        };
      };

      const kept = prevItems.slice(0, count);
      const needed = Math.max(0, count - kept.length);
      const generated = [];
      const seen = new Set(kept.map((it) => `${it.op}:${it.numStr}`));

      for (let i = 0; i < needed; i++) {
        let candidate = generateItem();
        let tries = 0;
        while (seen.has(`${candidate.op}:${candidate.numStr}`) && tries < 25) {
          candidate = generateItem();
          tries++;
        }
        seen.add(`${candidate.op}:${candidate.numStr}`);
        generated.push(candidate);
      }

      return {
        type: "double_half",
        count,
        min: minVal,
        max: maxVal,
        dhDifficulty: diff,
        dhMode: mode,
        dhDecimals: useDecimals,
        fontSize: existingSlot?.fontSize || "medium",
        items: [...kept, ...generated]
      };
    }


if (type === "word_problems") {
      const bank = Array.isArray(window.tekstData) ? window.tekstData : [];
      const level = ["all", "enkle", "middels", "vanskelige"].includes(existingSlot?.wpLevel)
        ? existingSlot.wpLevel
        : "all";
      const op = ["all", "addisjon", "subtraksjon", "multiplikasjon", "divisjon"].includes(existingSlot?.wpOp)
        ? existingSlot.wpOp
        : "all";
      const layout = ["line", "box"].includes(existingSlot?.wpLayout)
        ? existingSlot.wpLayout
        : "box";
      const answerMode = ["text", "number"].includes(existingSlot?.wpAnswerMode)
        ? existingSlot.wpAnswerMode
        : "text";
      const count = Math.min(8, Math.max(1, Number(existingSlot?.count) || 3));

      const pool = bank.filter((q) => {
        if (level !== "all" && q.niva !== level) return false;
        if (op !== "all" && q.regneart !== op) return false;
        return true;
      });

      const kept = prevItems
        .filter((it) => {
          if (level !== "all" && it.niva && it.niva !== level) return false;
          if (op !== "all" && it.regneart && it.regneart !== op) return false;
          return true;
        })
        .slice(0, count);

      const usedIds = new Set(kept.map((it) => it.id).filter((id) => id !== undefined));
      const available = pool.filter((q) => !usedIds.has(q.id));

      for (let i = available.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [available[i], available[j]] = [available[j], available[i]];
      }

      const needed = Math.max(0, count - kept.length);
      const picked = available.slice(0, needed).map((q) => ({
        id: q.id,
        niva: q.niva,
        regneart: q.regneart,
        oppgave: q.oppgave,
        svar: String(q.svar),
        svar_tekst: q.svar_tekst || String(q.svar)
      }));

      return {
        type: "word_problems",
        count,
        wpLevel: level,
        wpOp: op,
        wpLayout: layout,
        wpAnswerMode: answerMode,
        fontSize: existingSlot?.fontSize || "medium",
        items: [...kept, ...picked]
      };
    }

    if (type === "division") {
      const count = Math.max(2, Number(existingSlot?.count) || 6);
      // minNum / maxNum styrer divisor (gangetabellen, f.eks. 2–10)
      const minDiv = existingSlot?.minNum !== undefined ? Math.max(1, Number(existingSlot.minNum)) : 2;
      const maxDiv = existingSlot?.maxNum !== undefined ? Math.max(minDiv, Number(existingSlot.maxNum)) : 10;
      const divMode = ["standard", "missing_dividend", "missing_divisor", "mixed"].includes(existingSlot?.divMode)
        ? existingSlot.divMode
        : "standard";

      const pickBlankPos = () => {
        if (divMode === "standard") return 2;
        if (divMode === "missing_dividend") return 0;
        if (divMode === "missing_divisor") return 1;
        return randInt(0, 2);
      };

      const isBlankOk = (pos) => {
        if (divMode === "standard") return pos === 2;
        if (divMode === "missing_dividend") return pos === 0;
        if (divMode === "missing_divisor") return pos === 1;
        return true;
      };

      const kept = prevItems
        .filter((it) => it && it.b >= minDiv && it.b <= maxDiv && it.quotient >= 1 && it.quotient <= 10 && isBlankOk(it.blankPos))
        .slice(0, count);

      const needed = count - kept.length;
      const extra = Array.from({ length: needed }, () => {
        const b = randInt(minDiv, maxDiv);
        const quotient = randInt(1, 10);
        const a = b * quotient;
        return { a, b, quotient, blankPos: pickBlankPos() };
      });

      return {
        type: "division",
        count,
        minNum: minDiv,
        maxNum: maxDiv,
        divMode,
        items: [...kept, ...extra],
        fontSize: existingSlot?.fontSize || "medium"
      };
    }

if (type === "vertical_div") {
      const count = Math.max(2, Number(existingSlot?.count) || 6);

      // Tall 1 (Dividend, standard: 2 siffer, 24–96)
      const d1Digits = [2, 3, 4].includes(Number(existingSlot?.d1Digits)) ? Number(existingSlot.d1Digits) : 2;
      const d1Min = existingSlot?.d1Min !== undefined ? Math.max(10, Number(existingSlot.d1Min)) : 24;
      const d1Max = existingSlot?.d1Max !== undefined ? Math.max(d1Min, Number(existingSlot.d1Max)) : 96;

      // Tall 2 (Divisor, standard: 1 siffer, 2–8)
      const d2Digits = [1, 2].includes(Number(existingSlot?.d2Digits)) ? Number(existingSlot.d2Digits) : 1;
      const d2Min = existingSlot?.d2Min !== undefined ? Math.max(2, Number(existingSlot.d2Min)) : 2;
      const d2Max = existingSlot?.d2Max !== undefined ? Math.max(d2Min, Number(existingSlot.d2Max)) : 8;

      // Modus: "exact" (går opp), "remainder" (går opp med rest), "dec1" (1 desimal), "dec2" (2 desimaler)
      const divResultMode = ["exact", "remainder", "dec1", "dec2"].includes(existingSlot?.divResultMode)
        ? existingSlot.divResultMode
        : "exact";

      const checkDivMode = (a, b) => {
        if (a < d1Min || a > d1Max || b < d2Min || b > d2Max) return false;
        if (a < b) return false;
        const rem = a % b;
        if (divResultMode === "exact") {
          return rem === 0;
        }
        if (divResultMode === "remainder") {
          return rem !== 0;
        }
        if (divResultMode === "dec1") {
          // Går opp med nøyaktig 1 desimal (ikke heltall, men (a*10) % b === 0)
          return rem !== 0 && (a * 10) % b === 0;
        }
        if (divResultMode === "dec2") {
          // Går opp med nøyaktig 2 desimaler (ikke 0 eller 1 desimal, men (a*100) % b === 0)
          return rem !== 0 && (a * 10) % b !== 0 && (a * 100) % b === 0;
        }
        return true;
      };

      const kept = prevItems
        .filter((it) => it && checkDivMode(Number(it.a), Number(it.b)))
        .slice(0, count);

      const needed = count - kept.length;
      const extra = [];

      for (let k = 0; k < needed; k++) {
        let chosen = null;

        for (let safety = 0; safety < 400; safety++) {
          const b = randInt(d2Min, d2Max);

          if (divResultMode === "exact") {
            const minQ = Math.max(2, Math.ceil(d1Min / b));
            const maxQ = Math.floor(d1Max / b);
            if (minQ <= maxQ) {
              const q = randInt(minQ, maxQ);
              chosen = { a: b * q, b };
              break;
            }
          } else if (divResultMode === "remainder") {
            const candA = randInt(Math.max(d1Min, b + 1), d1Max);
            if (candA >= d1Min && candA <= d1Max && candA % b !== 0) {
              chosen = { a: candA, b };
              break;
            }
          } else if (divResultMode === "dec1") {
            // For å få nøyaktig 1 desimal må b kunne dele (a * 10), dvs. b må være delelig på 2 eller 5 (eller dele (q10 * b) / 10)
            const minQ10 = Math.max(11, Math.ceil((d1Min * 10) / b));
            const maxQ10 = Math.floor((d1Max * 10) / b);
            if (minQ10 <= maxQ10) {
              // Prøv å finne et q10 som ikke slutter på 0, der (b * q10) er delelig på 10
              for (let t = 0; t < 40; t++) {
                const q10 = randInt(minQ10, maxQ10);
                if (q10 % 10 !== 0 && (b * q10) % 10 === 0) {
                  const candA = (b * q10) / 10;
                  if (candA >= d1Min && candA <= d1Max) {
                    chosen = { a: candA, b };
                    break;
                  }
                }
              }
              if (chosen) break;
            }
          } else if (divResultMode === "dec2") {
            const minQ100 = Math.max(101, Math.ceil((d1Min * 100) / b));
            const maxQ100 = Math.floor((d1Max * 100) / b);
            if (minQ100 <= maxQ100) {
              for (let t = 0; t < 60; t++) {
                const q100 = randInt(minQ100, maxQ100);
                if (q100 % 10 !== 0 && (b * q100) % 100 === 0) {
                  const candA = (b * q100) / 100;
                  if (candA >= d1Min && candA <= d1Max) {
                    chosen = { a: candA, b };
                    break;
                  }
                }
              }
              if (chosen) break;
            }
          }
        }

        // Reserve-generator hvis brukeren har valgt et snevert tallområde (f.eks. divisor uten 2/5-faktor for desimaler)
        if (!chosen) {
          if (divResultMode === "dec1") {
            const niceB = [2, 4, 5, 8].find((x) => x >= d2Min && x <= d2Max) || 5;
            const minQ10 = Math.max(11, Math.ceil((d1Min * 10) / niceB));
            const maxQ10 = Math.floor((d1Max * 10) / niceB);
            let a = d1Min;
            for (let q10 = minQ10; q10 <= maxQ10; q10++) {
              if (q10 % 10 !== 0 && (niceB * q10) % 10 === 0) {
                a = (niceB * q10) / 10;
                break;
              }
            }
            chosen = { a, b: niceB };
          } else if (divResultMode === "dec2") {
            const niceB = [4, 8, 12, 16, 20, 25].find((x) => x >= d2Min && x <= d2Max) || 4;
            const minQ100 = Math.max(101, Math.ceil((d1Min * 100) / niceB));
            const maxQ100 = Math.floor((d1Max * 100) / niceB);
            let a = d1Min;
            for (let q100 = minQ100; q100 <= maxQ100; q100++) {
              if (q100 % 10 !== 0 && (niceB * q100) % 100 === 0) {
                a = (niceB * q100) / 100;
                break;
              }
            }
            chosen = { a, b: niceB };
          } else {
            chosen = { a: d1Min, b: d2Min };
          }
        }

        extra.push(chosen);
      }

      return {
        type: "vertical_div",
        count,
        d1Digits,
        d1Min,
        d1Max,
        d2Digits,
        d2Min,
        d2Max,
        divResultMode,
        items: [...kept, ...extra],
        fontSize: existingSlot?.fontSize || "medium"
      };
    }


    if (type === "equations") {
      const count = existingSlot?.count || 6;
      const opMode = existingSlot?.opMode || "mixed";
      const minVal = existingSlot?.minNum !== undefined ? Math.max(0, Number(existingSlot.minNum)) : 1;
      const maxVal = existingSlot?.maxNum !== undefined ? Math.max(minVal + 2, Number(existingSlot.maxNum)) : 15;

      const kept = prevItems.filter((eq) => {
        const inRange = [eq.a, eq.b, eq.c, eq.d].every((n) => n >= minVal && n <= maxVal);
        const opOk = opMode === "mixed" || (opMode === "add" && eq.leftOp === "+" && eq.rightOp === "+") || (opMode === "sub" && eq.leftOp === "-" && eq.rightOp === "-");
        return inRange && opOk;
      }).slice(0, count);

      const needed = count - kept.length;
      const extra = Array.from({ length: needed }, () => {
        const pickOp = () => (opMode === "add" ? "+" : opMode === "sub" ? "-" : randInt(0, 1) === 0 ? "+" : "-");
        let leftOp = pickOp(), rightOp = pickOp(), a, b, c, d, target, safety = 0;
        while (safety < 100) {
          safety++;
          leftOp = pickOp();
          rightOp = pickOp();
          if (leftOp === "+") {
            a = randInt(minVal, Math.max(minVal, maxVal - minVal));
            b = randInt(minVal, Math.max(minVal, maxVal - a));
            target = a + b;
          } else {
            a = randInt(Math.max(minVal + 1, minVal * 2), maxVal);
            b = randInt(minVal, Math.max(minVal, a - minVal));
            target = a - b;
          }
          if (rightOp === "+") {
            if (target < minVal * 2) continue;
            c = randInt(minVal, target - minVal);
            d = target - c;
            if (d < minVal || d > maxVal) continue;
          } else {
            c = randInt(target + minVal, Math.max(target + minVal, maxVal));
            d = c - target;
            if (c > maxVal || d < minVal || d > maxVal) continue;
          }
          if (leftOp === rightOp && a === c && b === d) continue;
          break;
        }
        if (target === undefined || d === undefined) {
          leftOp = "+"; rightOp = "+"; a = 3; b = 4; c = 5; d = 2;
        }
        return { a, leftOp, b, c, rightOp, d, blankPos: randInt(0, 3) };
      });

      return { type: "equations", count, opMode, minNum: minVal, maxNum: maxVal, items: [...kept, ...extra], fontSize: existingSlot?.fontSize || "medium" };
    }

    if (type === "vertical_add" || type === "vertical_sub") {
      const op = type === "vertical_add" ? "+" : "-";
      const count = existingSlot?.count || 8;
      const kept = prevItems.filter((p) => p.op === op && p.a >= minNum && p.a <= maxNum && p.b >= minNum && p.b <= maxNum).slice(0, count);
      const needed = count - kept.length;
      const extra = needed > 0 ? generateArithmeticPairs(needed, op, minNum, maxNum, regroupping) : [];
      return { type, count, minNum, maxNum, regroupping, items: [...kept, ...extra], fontSize: existingSlot?.fontSize || "medium" };
    }

    if (type === "neighbors") {
      const count = existingSlot?.count || 6;
      const neighborCount = existingSlot?.neighborCount === 1 ? 1 : 2;
      const givenPos = existingSlot?.givenPos || (neighborCount === 2 ? "middle" : "first");
      const totalBoxes = neighborCount + 1;

      const rawMin = existingSlot?.minNum !== undefined ? Number(existingSlot.minNum) : 1;
      const rawMax = existingSlot?.maxNum !== undefined ? Number(existingSlot.maxNum) : 100;
      const minVal = Math.max(0, Math.min(rawMin, rawMax));
      const maxVal = Math.max(minVal + totalBoxes - 1, rawMax);
      const maxStart = maxVal - (totalBoxes - 1);

      const resolveGivenIdx = () => {
        let pos = givenPos;
        if (pos === "random") {
          const choices = neighborCount === 2 ? ["first", "middle", "last"] : ["first", "last"];
          pos = choices[randInt(0, choices.length - 1)];
        }
        return pos === "first" ? 0 : pos === "last" ? totalBoxes - 1 : 1;
      };

      const kept = prevItems
        .map((item) => {
          const baseNums = typeof item === "number" ? [item - 1, item, item + 1] : item.nums;
          const start = baseNums[0];
          if (start < minVal || start > maxStart) return null;
          const nums = Array.from({ length: totalBoxes }, (_, i) => start + i);
          const givenIndex = givenPos === "random" && item.givenIndex < totalBoxes ? item.givenIndex : resolveGivenIdx();
          return { nums, givenIndex };
        })
        .filter(Boolean)
        .slice(0, count);

      const needed = count - kept.length;
      const extra = Array.from({ length: needed }, () => {
        const start = randInt(minVal, maxStart);
        const nums = Array.from({ length: totalBoxes }, (_, i) => start + i);
        return { nums, givenIndex: resolveGivenIdx() };
      });

      return { type: "neighbors", count, neighborCount, givenPos, minNum: minVal, maxNum: maxVal, items: [...kept, ...extra], fontSize: existingSlot?.fontSize || "medium" };
    }

if (type === "number_line") {
      const nlLines = Math.min(3, Math.max(1, Number(existingSlot?.nlLines ?? 1)));
      const nlBoxes = Math.min(5, Math.max(1, Number(existingSlot?.nlBoxes ?? 3)));
      const nlStep = Math.max(1, Number(existingSlot?.nlStep ?? 1));
      const nlStart = existingSlot?.nlStart !== undefined ? Number(existingSlot.nlStart) : 0;
      let nlEnd = existingSlot?.nlEnd !== undefined ? Number(existingSlot.nlEnd) : 20;
      if (nlEnd <= nlStart) nlEnd = nlStart + nlStep * 10;

      const totalSteps = Math.max(2, Math.round((nlEnd - nlStart) / nlStep));
      const adjustedEnd = nlStart + totalSteps * nlStep;

      const nlLabels = ["ends", "every5", "every10", "all"].includes(existingSlot?.nlLabels)
        ? existingSlot.nlLabels
        : "ends";
      const nlMode = ["write_num", "draw_line"].includes(existingSlot?.nlMode)
        ? existingSlot.nlMode
        : "write_num";

      // Behold eksisterende tallinjer hvis innstillingene fortsatt passer og forceNew ikke er trykket
      const kept = prevItems
        .filter(
          (ln) =>
            ln &&
            ln.start === nlStart &&
            ln.end === adjustedEnd &&
            ln.step === nlStep &&
            Array.isArray(ln.targets) &&
            ln.targets.length === nlBoxes
        )
        .slice(0, nlLines)
        .map((ln) => {
          // Oppdater boksposisjon hvis brukeren bytter mellom "write_num" og "draw_line"
          const sortedByTick = [...ln.targets].sort((a, b) => a.tickIdx - b.tickIdx);
          const targets = ln.targets.map((t) => {
            const rankIdx = sortedByTick.findIndex((x) => x.tickIdx === t.tickIdx);
            const boxPct =
              nlMode === "draw_line"
                ? ((rankIdx + 0.7) / (ln.targets.length + 0.4)) * 100
                : t.tickPct;
            return { ...t, boxPct };
          });
          return { ...ln, targets };
        });

      const allIndices = [];
      for (let i = 1; i < totalSteps; i++) allIndices.push(i);
      const pool = allIndices.length >= nlBoxes ? allIndices : Array.from({ length: totalSteps + 1 }, (_, i) => i);

      const needed = nlLines - kept.length;
      const extra = Array.from({ length: needed }, () => {
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        const picked = shuffled.slice(0, Math.min(nlBoxes, pool.length)).sort((a, b) => a - b);

        const targets = picked.map((tickIdx, idx) => {
          const value = nlStart + tickIdx * nlStep;
          const tickPct = (tickIdx / totalSteps) * 100;
          const boxPct =
            nlMode === "draw_line"
              ? ((idx + 0.7) / (picked.length + 0.4)) * 100
              : tickPct;
          return { tickIdx, value, tickPct, boxPct };
        });

        // Stokk tallene på toppen når eleven skal tegne strek selv
        if (nlMode === "draw_line" && targets.length > 1) {
          const vals = targets.map((t) => t.value);
          vals.push(vals.shift());
          targets.forEach((t, i) => {
            t.value = vals[i];
            t.tickIdx = Math.round((t.value - nlStart) / nlStep);
            t.tickPct = (t.tickIdx / totalSteps) * 100;
          });
        }

        return {
          start: nlStart,
          end: adjustedEnd,
          step: nlStep,
          totalSteps,
          targets
        };
      });

      return {
        type: "number_line",
        nlLines,
        nlStart,
        nlEnd: adjustedEnd,
        nlStep,
        nlLabels,
        nlMode,
        nlBoxes,
        items: [...kept, ...extra],
        fontSize: existingSlot?.fontSize || "medium"
      };
    }

if (type === "sequences") {
      const count = existingSlot?.count || 3;
      const cellCount = Math.min(8, Math.max(4, Number(existingSlot?.cellCount) || 6));
      const direction = ["asc", "desc", "both"].includes(existingSlot?.direction) ? existingSlot.direction : "both";
      const minVal = existingSlot?.minNum !== undefined ? Math.max(0, Number(existingSlot.minNum)) : 1;
      const maxVal = existingSlot?.maxNum !== undefined ? Math.max(minVal + (cellCount - 1), Number(existingSlot.maxNum)) : 50;

      // Generer varierte ruteplasseringer (minst 2 tall vises slik at mønsteret er entydig)
      const pickGivenIndices = (len) => {
        const patterns = [
          [0, 1],                 // De to første rutene (f.eks. 12, 15, __, __)
          [0, 2],                 // 1. og 3. rute (f.eks. 12, __, 18, __)
          [1, 2],                 // 2. og 3. rute (f.eks. __, 15, 18, __)
          [1, 3],                 // 2. og 4. rute (f.eks. __, 15, __, 21)
          [len - 3, len - 1],     // Nest-nest-siste og siste (f.eks. __, __, 18, __, 24)
          [len - 2, len - 1]      // De to siste rutene (f.eks. __, __, 21, 24)
        ].filter((arr) => arr.every((idx) => idx >= 0 && idx < len));

        // Ved 7–8 ruter kan vi også bruke 3 synlige tall spredt utover
        if (len >= 7) {
          patterns.push([0, 2, 5], [1, 3, len - 1], [0, 3, len - 2]);
        }
        return patterns[randInt(0, patterns.length - 1)];
      };

      const existingGivenMap = !forceNew && Array.isArray(existingSlot?.givenMap) ? existingSlot.givenMap : [];
      const kept = [];
      const keptGiven = [];

      prevItems.forEach((seq, idx) => {
        if (kept.length >= count || !Array.isArray(seq) || seq.length < 2) return;
        const start = seq[0];
        const step = seq[1] - seq[0];
        if (step === 0) return;
        if (direction === "asc" && step < 0) return;
        if (direction === "desc" && step > 0) return;

        const end = start + step * (cellCount - 1);
        const low = Math.min(start, end);
        const high = Math.max(start, end);
        if (low < minVal || high > maxVal) return;

        kept.push(Array.from({ length: cellCount }, (_, i) => start + step * i));
        const prevG = existingGivenMap[idx];
        keptGiven.push(
          Array.isArray(prevG) && prevG.length >= 2 && prevG.every((g) => g >= 0 && g < cellCount)
            ? prevG
            : pickGivenIndices(cellCount)
        );
      });

      const needed = count - kept.length;
      const span = maxVal - minVal;

      // Utvidet bank med både stigende og synkende steglengder
      const ascSteps = [1, 2, 3, 4, 5, 10];
      const descSteps = [-1, -2, -3, -4, -5, -10];
      if (span >= 40) {
        ascSteps.push(20, 25);
        descSteps.push(-20, -25);
      }
      if (span >= 150) {
        ascSteps.push(50, 100);
        descSteps.push(-50, -100);
      }

      let candidateSteps;
      if (direction === "asc") {
        candidateSteps = ascSteps;
      } else if (direction === "desc") {
        candidateSteps = descSteps;
      } else {
        // Blander stigende og synkende slik at "begge deler" gir god variasjon
        candidateSteps = [];
        const maxLen = Math.max(ascSteps.length, descSteps.length);
        for (let i = 0; i < maxLen; i++) {
          if (i < ascSteps.length) candidateSteps.push(ascSteps[i]);
          if (i < descSteps.length) candidateSteps.push(descSteps[i]);
        }
      }

      const validSteps = candidateSteps.filter((s) => Math.abs(s) * (cellCount - 1) <= span);
      const fallbackStep = direction === "desc" ? -1 : 1;
      const stepPool = validSteps.length ? validSteps : [fallbackStep];

      // Stokk steglengdene slik at man får god blanding uten å gjenta samme steg med en gang
      const shuffledSteps = [...stepPool];
      for (let i = shuffledSteps.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledSteps[i], shuffledSteps[j]] = [shuffledSteps[j], shuffledSteps[i]];
      }

      const extra = [];
      const extraGiven = [];

      for (let i = 0; i < needed; i++) {
        const step = shuffledSteps[i % shuffledSteps.length];
        let start;
        if (step > 0) {
          const maxStart = maxVal - step * (cellCount - 1);
          start = randInt(minVal, Math.max(minVal, maxStart));
        } else {
          const minStart = minVal + Math.abs(step) * (cellCount - 1);
          start = randInt(Math.min(maxVal, minStart), maxVal);
        }
        extra.push(Array.from({ length: cellCount }, (_, idx) => start + step * idx));
        extraGiven.push(pickGivenIndices(cellCount));
      }

      return {
        type: "sequences",
        count,
        cellCount,
        direction,
        minNum: minVal,
        maxNum: maxVal,
        items: [...kept, ...extra],
        givenMap: [...keptGiven, ...extraGiven],
        fontSize: existingSlot?.fontSize || "medium"
      };
    }

if (type === "number_words") {
      const onesArr = ["null", "en", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni"];
      const teensArr = ["ti", "elleve", "tolv", "tretten", "fjorten", "femten", "seksten", "sytten", "atten", "nitten"];
      const tensArr = ["", "", "tjue", "tretti", "førti", "femti", "seksti", "sytti", "åtti", "nitti"];

      const under1000ToWords = (n, useEttForOne = false) => {
        if (n === 0) return "";
        const h = Math.floor(n / 100);
        const rest = n % 100;
        const parts = [];
        if (h === 1) parts.push("ett hundre");
        else if (h > 1) parts.push(`${onesArr[h]} hundre`);

        if (rest > 0) {
          if (h > 0) parts.push("og");
          if (rest === 1 && useEttForOne) parts.push("ett");
          else if (rest < 10) parts.push(onesArr[rest]);
          else if (rest < 20) parts.push(teensArr[rest - 10]);
          else {
            const t = Math.floor(rest / 10);
            const o = rest % 10;
            parts.push(o === 0 ? tensArr[t] : `${tensArr[t]}${onesArr[o]}`);
          }
        }
        return parts.join(" ");
      };

      const fullNumberToNorwegianWord = (num) => {
        const n = Math.floor(Number(num));
        if (!Number.isFinite(n) || n < 0) return String(num);
        if (n === 0) return "null";
        if (n > 999999) return String(n);

        const thousands = Math.floor(n / 1000);
        const rest = n % 1000;
        const parts = [];

        if (thousands === 1) {
          parts.push("ett tusen");
        } else if (thousands > 1) {
          parts.push(`${under1000ToWords(thousands, true)} tusen`);
        }

        if (rest > 0) {
          if (thousands > 0 && rest < 100) parts.push("og");
          parts.push(under1000ToWords(rest, false));
        }

        return parts.join(" ");
      };

      const parseExistingWord = (w) => {
        const s = String(w).toLowerCase().trim();
        if (/^\d+$/.test(s)) return Number(s);
        const tokenMap = {
          null: 0, en: 1, ett: 1, to: 2, tre: 3, fire: 4, fem: 5, seks: 6, sju: 7, syv: 7, åtte: 8, ni: 9,
          ti: 10, elleve: 11, tolv: 12, tretten: 13, fjorten: 14, femten: 15, seksten: 16, sytten: 17, atten: 18, nitten: 19,
          tjue: 20, tretti: 30, førti: 40, femti: 50, seksti: 60, sytti: 70, åtti: 80, nitti: 90
        };
        const parseSub = (chunk) => {
          let total = 0;
          let cur = 0;
          const words = chunk.replace(/\bog\b/g, " ").trim().split(/\s+/).filter(Boolean);
          for (const tok of words) {
            if (tok === "hundre") {
              total += (cur || 1) * 100;
              cur = 0;
            } else if (tokenMap[tok] !== undefined) {
              cur += tokenMap[tok];
            } else {
              let matchedCompound = false;
              for (const [tWord, tVal] of Object.entries(tokenMap)) {
                if (tVal >= 20 && tok.startsWith(tWord)) {
                  const rest = tok.slice(tWord.length);
                  if (tokenMap[rest] !== undefined) {
                    cur += tVal + tokenMap[rest];
                    matchedCompound = true;
                    break;
                  }
                }
              }
              if (!matchedCompound) return null;
            }
          }
          return total + cur;
        };

        const tusenParts = s.split(/\btusen\b/);
        if (tusenParts.length === 2) {
          const left = tusenParts[0].trim() ? parseSub(tusenParts[0]) : 1;
          const right = tusenParts[1].trim() ? parseSub(tusenParts[1]) : 0;
          if (left === null || right === null) return null;
          return left * 1000 + right;
        }
        return parseSub(s);
      };

      const count = Math.max(1, Number(existingSlot?.count) || 6);
      const minVal = existingSlot?.minNum !== undefined ? Math.max(0, Math.floor(Number(existingSlot.minNum))) : 1;
      const maxVal = existingSlot?.maxNum !== undefined ? Math.max(minVal, Math.floor(Number(existingSlot.maxNum))) : 99;

      // Bygg aktive bolker strengt avgrenset til [minVal, maxVal]
      const bucketDefs = [
        [0, 9],
        [10, 19],
        [20, 99],
        [100, 999],
        [1000, 9999],
        [10000, 99999],
        [100000, 999999]
      ];
      const buckets = [];
      for (const [rMin, rMax] of bucketDefs) {
        const bMin = Math.max(minVal, rMin);
        const bMax = Math.min(maxVal, rMax);
        if (bMin <= bMax) {
          buckets.push({ min: bMin, max: bMax, size: bMax - bMin + 1 });
        }
      }
      if (buckets.length === 0) {
        buckets.push({ min: minVal, max: maxVal, size: maxVal - minVal + 1 });
      }

      // Behold kun eksisterende tall som faktisk ligger innenfor [minVal, maxVal] og uten duplikater
      const usedNums = new Set();
      const keptNums = [];
      for (const w of prevItems) {
        if (keptNums.length >= count) break;
        const parsed = parseExistingWord(w);
        if (parsed !== null && parsed >= minVal && parsed <= maxVal && !usedNums.has(parsed)) {
          usedNums.add(parsed);
          keptNums.push(parsed);
        }
      }

      const generatedNums = [];
      const totalAvailable = maxVal - minVal + 1;

      while (keptNums.length + generatedNums.length < count) {
        // Tell hvor mange tall hver bolk allerede har fått, og finn ledig kapasitet i bolken
        const bucketStats = buckets.map((b, idx) => {
          const inBucket = [...keptNums, ...generatedNums].filter((n) => n >= b.min && n <= b.max).length;
          const freeCapacity = Math.max(0, b.size - inBucket);
          return { ...b, idx, inBucket, freeCapacity };
        });

        // Velg blant bolker som har ledig plass (eller alle hvis totalAvailable < count)
        const candidates = totalAvailable >= count
          ? bucketStats.filter((b) => b.freeCapacity > 0)
          : bucketStats;

        // Prioriter bolkene som har færrest valgte tall hittil
        const minCountInBucket = Math.min(...candidates.map((b) => b.inBucket));
        const leastFilled = candidates.filter((b) => b.inBucket === minCountInBucket);
        const chosenBucket = leastFilled[randInt(0, leastFilled.length - 1)];

        let num = randInt(chosenBucket.min, chosenBucket.max);
        let safety = 0;
        while (totalAvailable >= count && usedNums.has(num) && safety < 200) {
          num = randInt(chosenBucket.min, chosenBucket.max);
          safety++;
        }

        usedNums.add(num);
        generatedNums.push(num);
      }

      // Stokk de nygenererte tallene slik at bolkene blandes naturlig på arket
      for (let i = generatedNums.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [generatedNums[i], generatedNums[j]] = [generatedNums[j], generatedNums[i]];
      }

      const finalWords = [...keptNums, ...generatedNums].map((n) => fullNumberToNorwegianWord(n));

      return {
        type: "number_words",
        count,
        minNum: minVal,
        maxNum: maxVal,
        items: finalWords,
        fontSize: existingSlot?.fontSize || "medium"
      };
    }


if (type === "even_odd") {
      const count = existingSlot?.count || 10;
      const target = existingSlot?.target || "even";
      const layout = existingSlot?.layout || "grid";
      const minVal = existingSlot?.minNum !== undefined ? Math.max(0, Number(existingSlot.minNum)) : 3;
      const maxVal = existingSlot?.maxNum !== undefined ? Math.max(minVal, Number(existingSlot.maxNum)) : 98;
      const kept = prevItems.filter((n) => n >= minVal && n <= maxVal).slice(0, count);
      const needed = count - kept.length;

      // Bygg tierpotens-bøtter (0–9, 10–99, 100–999, 1000–9999, ...) innenfor [minVal, maxVal]
      const buildBuckets = (lo, hi) => {
        const buckets = [];
        let start = 0;
        let end = 9;
        while (start <= hi) {
          const bMin = Math.max(lo, start);
          const bMax = Math.min(hi, end);
          if (bMin <= bMax) {
            buckets.push([bMin, bMax]);
          }
          start = end + 1;
          end = end * 10 + 9;
        }
        return buckets.length ? buckets : [[lo, hi]];
      };

      const generateBucketedNumbers = (n, lo, hi, existing) => {
        if (n <= 0) return [];
        const buckets = buildBuckets(lo, hi);
        const basePerBucket = Math.floor(n / buckets.length);
        let remainder = n % buckets.length;

        const bucketIndices = buckets.map((_, idx) => idx);
        for (let i = bucketIndices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [bucketIndices[i], bucketIndices[j]] = [bucketIndices[j], bucketIndices[i]];
        }
        const extraSet = new Set(bucketIndices.slice(0, remainder));

        const used = new Set(existing);
        const generated = [];

        buckets.forEach(([bMin, bMax], idx) => {
          const quota = basePerBucket + (extraSet.has(idx) ? 1 : 0);
          const bucketSize = bMax - bMin + 1;
          for (let k = 0; k < quota; k++) {
            let num = randInt(bMin, bMax);
            let safety = 0;
            while (bucketSize > quota && used.has(num) && safety < 40) {
              num = randInt(bMin, bMax);
              safety++;
            }
            used.add(num);
            generated.push(num);
          }
        });

        for (let i = generated.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [generated[i], generated[j]] = [generated[j], generated[i]];
        }
        return generated;
      };

      const extra = generateBucketedNumbers(needed, minVal, maxVal, kept);
      const items = [...kept, ...extra];

      // Bytt automatisk til neste spredningsmønster (0 -> 1 -> 2 -> 0) når nye tall genereres
      const scatterPreset =
        existingSlot && needed > 0
          ? ((existingSlot.scatterPreset || 0) + 1) % 3
          : existingSlot?.scatterPreset || 0;

      return {
        type: "even_odd",
        count,
        target,
        layout,
        minNum: minVal,
        maxNum: maxVal,
        items,
        scatterPreset,
        fontSize: existingSlot?.fontSize || "medium"
      };
    }
  }

  function generateMathData() {
    migrateLegacyMathSlots(currentTest);
    currentTest.mathSlots = currentTest.mathSlots.map((slot) => createDefaultMathSlotData(slot.type, slot));
  }

  // --- VENSTREMENY: BYGG KONTROLLER FOR DE 3 MATTEPLASSENE ---
const ARITHMETIC_TYPES = ["horizontal_add", "horizontal_sub", "vertical_add", "vertical_sub"];


// --- VENSTREMENY: BYGG KONTROLLER FOR DE 3 MATTEPLASSENE ---
  function renderMathSidebarSlots() {
    migrateLegacyMathSlots(currentTest);
    currentTest.mathSlots.forEach((slot, idx) => {
      const typeSelect = document.getElementById(`math-slot-type-${idx}`);
      const controlsDiv = document.getElementById(`math-slot-controls-${idx}`);
      if (!typeSelect || !controlsDiv) return;

typeSelect.innerHTML = MATH_TASK_TYPES.map((t) =>
        t.divider
          ? `<option disabled>${t.label}</option>`
          : `<option value="${t.id}" ${t.id === slot.type ? "selected" : ""}>${t.label}</option>`
      ).join("");

      if (slot.type === "none") {
        controlsDiv.innerHTML = "";
        return;
      }

const limits = {
        place_value: [2, 16],
        horizontal_add: [2, 16],
        horizontal_sub: [2, 16],
        repeated_add: [2, 12],
        multiplication: [2, 18],
        vertical_add: [2, 16],
        vertical_sub: [2, 16],
        neighbors: [2, 12],
        sequences: [2, 12],
        number_words: [2, 12],
        even_odd: [2, 20],
        vertical_mult: [2, 16],
        division: [2, 18],
        vertical_div: [2, 12],
        equations: [2, 16],
        units: [2, 16],
        word_problems: [1, 8],
        double_half: [2, 16],
        clock: [2, 12]
      };

      const [minVal, maxVal] = limits[slot.type] || [2, 16];

      const defaultRanges = {
        place_value: [10, 99],
        horizontal_add: [0, 20],
        horizontal_sub: [0, 20],
        repeated_add: [2, 10],
        multiplication: [1, 10],
        vertical_add: [10, 89],
        vertical_sub: [10, 89],
        neighbors: [1, 100],
        sequences: [1, 50],
        number_words: [1, 20],
        even_odd: [1, 50],
vertical_mult: [12, 99],
division: [2, 10],
vertical_div: [24, 96],
        equations: [1, 15]
      };

      const [defMin, defMax] = defaultRanges[slot.type] || [0, 20];
      const curMin = slot.minNum !== undefined ? slot.minNum : defMin;
      const curMax = slot.maxNum !== undefined ? slot.maxNum : defMax;

      let extraControls = "";

if (ARITHMETIC_TYPES.includes(slot.type)) {
        const hasCarry = Boolean(slot.regroupping);
        const isHoriz = slot.type === "horizontal_add" || slot.type === "horizontal_sub";
        const colsVal = slot.cols === 2 ? 2 : 3;

        extraControls = `
          ${isHoriz ? `
            <div class="inline-control">
              <label>Kolonner:</label>
              <select data-maction="horiz-cols" data-mslot="${idx}">
                <option value="3" ${colsVal === 3 ? "selected" : ""}>3 kolonner</option>
                <option value="2" ${colsVal === 2 ? "selected" : ""}>2 kolonner</option>
              </select>
            </div>
          ` : ""}
          <div class="inline-control">
            <label>Tierovergang:</label>
            <select data-maction="math-carry" data-mslot="${idx}">
              <option value="off" ${!hasCarry ? "selected" : ""}>Av</option>
              <option value="on" ${hasCarry ? "selected" : ""}>På</option>
            </select>
          </div>
        `;
      } else if (slot.type === "place_value") {
        const pvModes = Array.isArray(slot.pvModes) && slot.pvModes.length > 0 ? slot.pvModes : ["tens", "ones"];
        extraControls = `
          <div style="width:100%; display:flex; flex-direction:column; gap:4px; margin-top:2px;">
            <label style="font-size:0.8rem; color:#cbd5e1;">Oppgavetyper (velg 1–3):</label>
            <div style="display:flex; flex-wrap:wrap; gap:6px 12px;">
              <label class="checkbox-row" style="font-size:0.8rem; font-weight:500;">
                <input type="checkbox" data-maction="pv-mode" data-pvmode="tens" data-mslot="${idx}" ${pvModes.includes("tens") ? "checked" : ""} />
                Mangler tiere
              </label>
              <label class="checkbox-row" style="font-size:0.8rem; font-weight:500;">
                <input type="checkbox" data-maction="pv-mode" data-pvmode="ones" data-mslot="${idx}" ${pvModes.includes("ones") ? "checked" : ""} />
                Mangler enere
              </label>
              <label class="checkbox-row" style="font-size:0.8rem; font-weight:500;">
                <input type="checkbox" data-maction="pv-mode" data-pvmode="both" data-mslot="${idx}" ${pvModes.includes("both") ? "checked" : ""} />
                Mangler begge
              </label>
            </div>
          </div>
        `;

} else if (slot.type === "even_odd") {
        extraControls = `
          <div class="inline-control">
            <label>Finn:</label>
            <select data-maction="even-odd-target" data-mslot="${idx}">
              <option value="even" ${slot.target !== "odd" ? "selected" : ""}>Partall</option>
              <option value="odd" ${slot.target === "odd" ? "selected" : ""}>Oddetall</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Visning:</label>
            <select data-maction="even-odd-layout" data-mslot="${idx}">
              <option value="grid" ${slot.layout !== "box" ? "selected" : ""}>Rutenett</option>
              <option value="box" ${slot.layout === "box" ? "selected" : ""}>Stor boks</option>
            </select>
          </div>
        `;
      } else if (slot.type === "number_line") {
        extraControls = `
          <div class="inline-control">
            <label>Antall tallinjer (1–3):</label>
            <input type="number" min="1" max="3" value="${slot.nlLines ?? 1}" data-maction="nl-lines" data-mslot="${idx}" />
          </div>
          <div class="inline-control">
            <label>Start – Slutt:</label>
            <div style="display:flex; align-items:center; gap:4px;">
              <input type="number" min="0" max="9999" value="${slot.nlStart ?? 0}" data-maction="nl-start" data-mslot="${idx}" style="width:62px;" />
              <span>–</span>
              <input type="number" min="1" max="9999" value="${slot.nlEnd ?? 20}" data-maction="nl-end" data-mslot="${idx}" style="width:62px;" />
            </div>
          </div>
          <div class="inline-control">
            <label>Hver strek står for:</label>
            <select data-maction="nl-step" data-mslot="${idx}">
              ${[1, 2, 5, 10, 20, 25, 50, 100]
                .map((s) => `<option value="${s}" ${(slot.nlStep ?? 1) == s ? "selected" : ""}>${s}</option>`)
                .join("")}
            </select>
          </div>
          <div class="inline-control">
            <label>Tall på tallinjen:</label>
            <select data-maction="nl-labels" data-mslot="${idx}">
              <option value="ends" ${(slot.nlLabels ?? "ends") === "ends" ? "selected" : ""}>Kun start og slutt</option>
              <option value="every5" ${slot.nlLabels === "every5" ? "selected" : ""}>Hver 5. strek</option>
              <option value="every10" ${slot.nlLabels === "every10" ? "selected" : ""}>Hver 10. strek</option>
              <option value="all" ${slot.nlLabels === "all" ? "selected" : ""}>Alle streker</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Oppgavetype:</label>
            <select data-maction="nl-mode" data-mslot="${idx}">
              <option value="write_num" ${(slot.nlMode ?? "write_num") === "write_num" ? "selected" : ""}>Skriv tall i rutene</option>
              <option value="draw_line" ${slot.nlMode === "draw_line" ? "selected" : ""}>Tegn strek til tallinja</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Antall tall (1–5):</label>
            <input type="number" min="1" max="5" value="${slot.nlBoxes ?? 3}" data-maction="nl-boxes" data-mslot="${idx}" />
          </div>
        `;

      } else if (slot.type === "vertical_mult") {
     const f1Digits = slot.f1Digits || 2;
     const f1Min = slot.f1Min !== undefined ? slot.f1Min : 12;
     const f1Max = slot.f1Max !== undefined ? slot.f1Max : 99;

     const f2Digits = slot.f2Digits || 1;
     const f2Min = slot.f2Min !== undefined ? slot.f2Min : 2;
     const f2Max = slot.f2Max !== undefined ? slot.f2Max : 9;

     extraControls = `
       <div style="width:100%; display:flex; flex-direction:column; gap:6px; background:rgba(15,23,42,0.35); padding:8px; border-radius:6px; border:1px solid rgba(148,163,184,0.2);">
         <div class="inline-control">
           <label>Faktor 1 (siffer):</label>
           <select data-maction="vmult-f1-digits" data-mslot="${idx}">
             <option value="1" ${f1Digits === 1 ? "selected" : ""}>1 siffer (2–9)</option>
             <option value="2" ${f1Digits === 2 ? "selected" : ""}>2 siffer (10–99)</option>
             <option value="3" ${f1Digits === 3 ? "selected" : ""}>3 siffer (100–999)</option>
           </select>
         </div>
         <div class="inline-control">
           <label>Faktor 1 (min – maks):</label>
           <div style="display:flex; align-items:center; gap:4px;">
             <input type="number" min="1" max="9999" value="${f1Min}" data-maction="vmult-f1-min" data-mslot="${idx}" style="width:62px;" />
             <span>–</span>
             <input type="number" min="1" max="9999" value="${f1Max}" data-maction="vmult-f1-max" data-mslot="${idx}" style="width:62px;" />
           </div>
         </div>
       </div>

       <div style="width:100%; display:flex; flex-direction:column; gap:6px; background:rgba(15,23,42,0.35); padding:8px; border-radius:6px; border:1px solid rgba(148,163,184,0.2);">
         <div class="inline-control">
           <label>Faktor 2 (siffer):</label>
           <select data-maction="vmult-f2-digits" data-mslot="${idx}">
             <option value="1" ${f2Digits === 1 ? "selected" : ""}>1 siffer (2–9)</option>
             <option value="2" ${f2Digits === 2 ? "selected" : ""}>2 siffer (10–99)</option>
             <option value="3" ${f2Digits === 3 ? "selected" : ""}>3 siffer (100–999)</option>
           </select>
         </div>
         <div class="inline-control">
           <label>Faktor 2 (min – maks):</label>
           <div style="display:flex; align-items:center; gap:4px;">
             <input type="number" min="1" max="9999" value="${f2Min}" data-maction="vmult-f2-min" data-mslot="${idx}" style="width:62px;" />
             <span>–</span>
             <input type="number" min="1" max="9999" value="${f2Max}" data-maction="vmult-f2-max" data-mslot="${idx}" style="width:62px;" />
           </div>
         </div>
       </div>
     `;

} else if (slot.type === "clock") {
        const cMode = slot.clockMode || "read_analog_single";
        const cStep = Number(slot.clockStep) || 15;
        const cPeriod = slot.clockPeriod || "day";
        extraControls = `
          <div class="inline-control">
            <label>Oppgavetype:</label>
            <select data-maction="clock-mode" data-mslot="${idx}">
              <option value="read_analog_single" ${cMode === "read_analog_single" ? "selected" : ""}>Analog klokke → skriv 1 digitalt svar</option>
              <option value="read_analog_both" ${cMode === "read_analog_both" ? "selected" : ""}>Analog klokke → skriv dag + kveld</option>
              <option value="draw_hands" ${cMode === "draw_hands" ? "selected" : ""}>Analog uten visere → tegn visere (tall)</option>
              <option value="text_to_analog" ${cMode === "text_to_analog" ? "selected" : ""}>Klokkeslett med tekst → tegn visere</option>
              <option value="mixed_to_analog" ${cMode === "mixed_to_analog" ? "selected" : ""}>Blandet (tekst og tall) → tegn visere</option>
              <option value="text_to_digital" ${cMode === "text_to_digital" ? "selected" : ""}>Klokkeslett med tekst → skriv tall</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Presisjon:</label>
            <select data-maction="clock-step" data-mslot="${idx}">
              <option value="60" ${cStep === 60 ? "selected" : ""}>Kun hele timer</option>
              <option value="30" ${cStep === 30 ? "selected" : ""}>Hele og halve timer</option>
              <option value="15" ${cStep === 15 ? "selected" : ""}>Kvarter (15 min)</option>
              <option value="5" ${cStep === 5 ? "selected" : ""}>Hvert 5. minutt</option>
            </select>
          </div>
          ${cMode !== "read_analog_both" ? `
            <div class="inline-control">
              <label>Tid på døgnet:</label>
              <select data-maction="clock-period" data-mslot="${idx}">
                <option value="day" ${cPeriod === "day" ? "selected" : ""}>Dag / formiddag (01–12)</option>
                <option value="evening" ${cPeriod === "evening" ? "selected" : ""}>Ettermiddag / kveld (13–00)</option>
                <option value="mixed" ${cPeriod === "mixed" ? "selected" : ""}>Blandet dag og kveld</option>
              </select>
            </div>
          ` : ""}
        `;

} else if (slot.type === "double_half") {
        const dhDiff = slot.dhDifficulty || "easy";
        const dhMode = slot.dhMode || "mixed";
        const dhDecimals = Boolean(slot.dhDecimals);

        extraControls = `
          <div class="inline-control">
            <label>Vanskelighetsgrad:</label>
            <select data-maction="dh-diff" data-mslot="${idx}">
              <option value="easy" ${dhDiff === "easy" ? "selected" : ""}>Enkle</option>
              <option value="medium" ${dhDiff === "medium" ? "selected" : ""}>Middels</option>
              <option value="hard" ${dhDiff === "hard" ? "selected" : ""}>Vanskelige</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Oppgavetype:</label>
            <select data-maction="dh-mode" data-mslot="${idx}">
              <option value="mixed" ${dhMode === "mixed" ? "selected" : ""}>Blandet (dobling og halvering)</option>
              <option value="double" ${dhMode === "double" ? "selected" : ""}>Kun dobling</option>
              <option value="half" ${dhMode === "half" ? "selected" : ""}>Kun halvering</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Talltype:</label>
            <select data-maction="dh-decimals" data-mslot="${idx}">
              <option value="0" ${!dhDecimals ? "selected" : ""}>Hele tall</option>
              <option value="1" ${dhDecimals ? "selected" : ""}>Tall med desimaler</option>
            </select>
          </div>
        `;
      

} else if (slot.type === "units") {
        const uCat = slot.unitCategory || "length";
        const uDecimals = Boolean(slot.unitDecimals);
        const uDir = slot.unitDirection || "both";
        const unitOptionsByCat = {
          length: ["mm", "cm", "dm", "m", "km", "mil"],
          mass: ["g", "hg", "kg", "tonn"],
          time: ["sekunder", "minutter", "timer", "døgn", "dager", "uker", "mnd", "år"]
        };
        const availableUnits = unitOptionsByCat[uCat] || unitOptionsByCat.length;
        const selectedUnits = Array.isArray(slot.selectedUnits) ? slot.selectedUnits : availableUnits;

        extraControls = `
          <div class="inline-control">
            <label>Kategori:</label>
            <select data-maction="unit-category" data-mslot="${idx}">
              <option value="length" ${uCat === "length" ? "selected" : ""}>Lengde (mm–mil)</option>
              <option value="mass" ${uCat === "mass" ? "selected" : ""}>Masse / vekt (g–tonn)</option>
              <option value="time" ${uCat === "time" ? "selected" : ""}>Tid (sekunder–år)</option>
            </select>
          </div>
          <div style="width:100%; display:flex; flex-direction:column; gap:4px; margin-top:2px;">
            <label style="font-size:0.8rem; color:#cbd5e1;">Velg enheter (minst 2):</label>
            <div style="display:flex; flex-wrap:wrap; gap:6px 10px;">
              ${availableUnits
                .map(
                  (u) => `
                  <label class="checkbox-row" style="font-size:0.8rem; font-weight:500;">
                    <input type="checkbox" data-maction="unit-toggle" data-unitid="${u}" data-mslot="${idx}" ${selectedUnits.includes(u) ? "checked" : ""} />
                    ${u}
                  </label>
                `
                )
                .join("")}
            </div>
          </div>
          <div class="inline-control">
            <label>Desimaler:</label>
            <select data-maction="unit-decimals" data-mslot="${idx}">
              <option value="off" ${!uDecimals ? "selected" : ""}>Uten desimaler (heltall)</option>
              <option value="on" ${uDecimals ? "selected" : ""}>Med desimaler</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Retning:</label>
            <select data-maction="unit-direction" data-mslot="${idx}">
              <option value="both" ${uDir === "both" ? "selected" : ""}>Blandet (begge veier)</option>
              <option value="to_smaller" ${uDir === "to_smaller" ? "selected" : ""}>Til mindre enhet (f.eks. m → cm)</option>
              <option value="to_larger" ${uDir === "to_larger" ? "selected" : ""}>Til større enhet (f.eks. cm → m)</option>
            </select>
          </div>
        `;

} else if (slot.type === "division") {
  const dMode = slot.divMode || "standard";
  extraControls = `
    <div class="inline-control">
      <label>Oppgavetype:</label>
      <select data-maction="div-mode" data-mslot="${idx}">
        <option value="standard" ${dMode === "standard" ? "selected" : ""}>Standard (24 : 4 = ___)</option>
        <option value="missing_dividend" ${dMode === "missing_dividend" ? "selected" : ""}>Mangler 1. tall (___ : 4 = 6)</option>
        <option value="missing_divisor" ${dMode === "missing_divisor" ? "selected" : ""}>Mangler 2. tall (24 : ___ = 6)</option>
        <option value="mixed" ${dMode === "mixed" ? "selected" : ""}>Blanding av alle tre</option>
      </select>
    </div>
  `;


} else if (slot.type === "vertical_div") {
  const d1Digits = slot.d1Digits || 2;
  const d1Min = slot.d1Min !== undefined ? slot.d1Min : 24;
  const d1Max = slot.d1Max !== undefined ? slot.d1Max : 96;

  const d2Digits = slot.d2Digits || 1;
  const d2Min = slot.d2Min !== undefined ? slot.d2Min : 2;
  const d2Max = slot.d2Max !== undefined ? slot.d2Max : 8;

  const rMode = slot.divResultMode || "exact";

  extraControls = `
    <div class="inline-control">
      <label>Svar / rest:</label>
      <select data-maction="vdiv-result-mode" data-mslot="${idx}">
        <option value="exact" ${rMode === "exact" ? "selected" : ""}>Går opp (heltall)</option>
        <option value="remainder" ${rMode === "remainder" ? "selected" : ""}>Går opp med rest</option>
        <option value="dec1" ${rMode === "dec1" ? "selected" : ""}>Går opp med 1 desimal</option>
        <option value="dec2" ${rMode === "dec2" ? "selected" : ""}>Går opp med 2 desimaler</option>
      </select>
    </div>

    <div style="width:100%; display:flex; flex-direction:column; gap:6px; background:rgba(15,23,42,0.35); padding:8px; border-radius:6px; border:1px solid rgba(148,163,184,0.2);">
      <div class="inline-control">
        <label>Tall 1 (siffer):</label>
        <select data-maction="vdiv-d1-digits" data-mslot="${idx}">
          <option value="2" ${d1Digits === 2 ? "selected" : ""}>2 siffer (10–99)</option>
          <option value="3" ${d1Digits === 3 ? "selected" : ""}>3 siffer (100–999)</option>
          <option value="4" ${d1Digits === 4 ? "selected" : ""}>4 siffer (1000–9999)</option>
        </select>
      </div>
      <div class="inline-control">
        <label>Tall 1 (min – maks):</label>
        <div style="display:flex; align-items:center; gap:4px;">
          <input type="number" min="10" max="9999" value="${d1Min}" data-maction="vdiv-d1-min" data-mslot="${idx}" style="width:62px;" />
          <span>–</span>
          <input type="number" min="10" max="9999" value="${d1Max}" data-maction="vdiv-d1-max" data-mslot="${idx}" style="width:62px;" />
        </div>
      </div>
    </div>

    <div style="width:100%; display:flex; flex-direction:column; gap:6px; background:rgba(15,23,42,0.35); padding:8px; border-radius:6px; border:1px solid rgba(148,163,184,0.2);">
      <div class="inline-control">
        <label>Tall 2 / divisor (siffer):</label>
        <select data-maction="vdiv-d2-digits" data-mslot="${idx}">
          <option value="1" ${d2Digits === 1 ? "selected" : ""}>1 siffer (2–9)</option>
          <option value="2" ${d2Digits === 2 ? "selected" : ""}>2 siffer (10–99)</option>
        </select>
      </div>
      <div class="inline-control">
        <label>Tall 2 (min – maks):</label>
        <div style="display:flex; align-items:center; gap:4px;">
          <input type="number" min="2" max="99" value="${d2Min}" data-maction="vdiv-d2-min" data-mslot="${idx}" style="width:62px;" />
          <span>–</span>
          <input type="number" min="2" max="99" value="${d2Max}" data-maction="vdiv-d2-max" data-mslot="${idx}" style="width:62px;" />
        </div>
      </div>
    </div>
  `;


} else if (slot.type === "equations") {
  const mode = slot.opMode || "mixed";
  extraControls = `
    <div class="inline-control">
      <label>Regneart:</label>
      <select data-maction="eq-opmode" data-mslot="${idx}">
        <option value="mixed" ${mode === "mixed" ? "selected" : ""}>Blandet (+ og −)</option>
        <option value="add" ${mode === "add" ? "selected" : ""}>Kun addisjon (+)</option>
        <option value="sub" ${mode === "sub" ? "selected" : ""}>Kun subtraksjon (−)</option>
      </select>
    </div>
  `;
} else if (slot.type === "repeated_add") {
  const minT = slot.minTerms || 2;
  const maxT = slot.maxTerms || 3;
  const withAns = slot.includeAnswer === true;
  extraControls = `
    <div class="inline-control">
      <label>Format:</label>
      <select data-maction="rep-include-answer" data-mslot="${idx}">
        <option value="no" ${!withAns ? "selected" : ""}>Kun gangestykke (2+2+2 = __ · __)</option>
        <option value="yes" ${withAns ? "selected" : ""}>Med svar (2+2+2 = __ · __ = __)</option>
      </select>
    </div>
    <div class="inline-control">
      <label>Antall tall per stykke:</label>
      <div style="display:flex; align-items:center; gap:4px;">
        <input type="number" min="2" max="8" value="${minT}" data-maction="rep-min-terms" data-mslot="${idx}" style="width:58px;" />
        <span>–</span>
        <input type="number" min="2" max="8" value="${maxT}" data-maction="rep-max-terms" data-mslot="${idx}" style="width:58px;" />
      </div>
    </div>
  `;
} else if (slot.type === "multiplication") {
  const mMode = slot.multMode || "standard";
  extraControls = `
    <div class="inline-control">
      <label>Oppgavetype:</label>
      <select data-maction="mult-mode" data-mslot="${idx}">
        <option value="standard" ${mMode === "standard" ? "selected" : ""}>Standard (3 · 4 = ___)</option>
        <option value="missing_first" ${mMode === "missing_first" ? "selected" : ""}>Mangler 1. tall (___ · 4 = 12)</option>
        <option value="missing_second" ${mMode === "missing_second" ? "selected" : ""}>Mangler 2. tall (3 · ___ = 12)</option>
        <option value="missing_any" ${mMode === "missing_any" ? "selected" : ""}>Mangler faktor (begge typer)</option>
        <option value="mixed" ${mMode === "mixed" ? "selected" : ""}>Blanding av alle tre</option>
      </select>
    </div>
  `;

} else if (slot.type === "neighbors") {
        const nCount = slot.neighborCount === 1 ? 1 : 2;
        const gPos = slot.givenPos || (nCount === 2 ? "middle" : "first");
        extraControls = `
          <div class="inline-control">
            <label>Antall nabotall:</label>
            <select data-maction="neighbor-count" data-mslot="${idx}">
              <option value="1" ${nCount === 1 ? "selected" : ""}>1 nabotall (2 ruter)</option>
              <option value="2" ${nCount === 2 ? "selected" : ""}>2 nabotall (3 ruter)</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Tallet som vises:</label>
            <select data-maction="neighbor-pos" data-mslot="${idx}">
              ${nCount === 2 ? `<option value="middle" ${gPos === "middle" ? "selected" : ""}>I midten</option>` : ""}
              <option value="first" ${gPos === "first" ? "selected" : ""}>Først</option>
              <option value="last" ${gPos === "last" ? "selected" : ""}>Sist</option>
              <option value="random" ${gPos === "random" ? "selected" : ""}>Tilfeldig</option>
            </select>
          </div>
        `;

} else if (slot.type === "word_problems") {
        const wpLevel = slot.wpLevel || "all";
        const wpOp = slot.wpOp || "all";
        const wpLayout = slot.wpLayout || "box";
        const wpAnswerMode = slot.wpAnswerMode || "text";

        extraControls = `
          <div class="inline-control">
            <label>Nivå:</label>
            <select data-maction="wp-level" data-mslot="${idx}">
              <option value="all" ${wpLevel === "all" ? "selected" : ""}>Alle nivåer (blandet)</option>
              <option value="enkle" ${wpLevel === "enkle" ? "selected" : ""}>Enkle</option>
              <option value="middels" ${wpLevel === "middels" ? "selected" : ""}>Middels</option>
              <option value="vanskelige" ${wpLevel === "vanskelige" ? "selected" : ""}>Vanskelige</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Regneart:</label>
            <select data-maction="wp-op" data-mslot="${idx}">
              <option value="all" ${wpOp === "all" ? "selected" : ""}>Alle regnearter (blandet)</option>
              <option value="addisjon" ${wpOp === "addisjon" ? "selected" : ""}>Addisjon (+)</option>
              <option value="subtraksjon" ${wpOp === "subtraksjon" ? "selected" : ""}>Subtraksjon (−)</option>
              <option value="multiplikasjon" ${wpOp === "multiplikasjon" ? "selected" : ""}>Multiplikasjon (·)</option>
              <option value="divisjon" ${wpOp === "divisjon" ? "selected" : ""}>Divisjon (:)</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Svarfelt:</label>
            <select data-maction="wp-layout" data-mslot="${idx}">
              <option value="box" ${wpLayout === "box" ? "selected" : ""}>Utregningsboks + svarstrek</option>
              <option value="line" ${wpLayout === "line" ? "selected" : ""}>Kun svarstrek</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Fasit:</label>
            <select data-maction="wp-answer-mode" data-mslot="${idx}">
              <option value="text" ${wpAnswerMode === "text" ? "selected" : ""}>Tekstsetning</option>
              <option value="number" ${wpAnswerMode === "number" ? "selected" : ""}>Kun tall</option>
            </select>
          </div>
        `;
      
} else if (slot.type === "rounding") {
        const rndMode = slot.rndMode || "round_only";
        const rndTarget = slot.rndTarget || "nearest_10";
        const rndDigits = slot.rndDigits || "2";

        extraControls = `
          <div class="inline-control">
            <label>Oppgavetype:</label>
            <select data-maction="rnd-mode" data-mslot="${idx}">
              <option value="round_only" ${rndMode === "round_only" ? "selected" : ""}>Avrunding av tall</option>
              <option value="calc_add" ${rndMode === "calc_add" ? "selected" : ""}>Avrund og regn ut (pluss)</option>
              <option value="calc_sub" ${rndMode === "calc_sub" ? "selected" : ""}>Avrund og regn ut (minus)</option>
              <option value="calc_mixed" ${rndMode === "calc_mixed" ? "selected" : ""}>Avrund og regn ut (pluss og minus)</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Avrund til:</label>
            <select data-maction="rnd-target" data-mslot="${idx}">
              <option value="nearest_1" ${rndTarget === "nearest_1" ? "selected" : ""}>Nærmeste hele tall (desimal)</option>
              <option value="nearest_10" ${rndTarget === "nearest_10" ? "selected" : ""}>Nærmeste tier (10-er)</option>
              <option value="nearest_100" ${rndTarget === "nearest_100" ? "selected" : ""}>Nærmeste hundrer (100-drer)</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Tallstørrelse:</label>
            <select data-maction="rnd-digits" data-mslot="${idx}">
              <option value="2" ${rndDigits === "2" ? "selected" : ""}>2-sifrede tall</option>
              <option value="3" ${rndDigits === "3" ? "selected" : ""}>3-sifrede tall</option>
              <option value="4" ${rndDigits === "4" ? "selected" : ""}>4-sifrede tall</option>
              <option value="decimal" ${rndDigits === "decimal" ? "selected" : ""}>Desimaltall</option>
            </select>
          </div>
        `;
      

} else if (slot.type === "shapes") {
        const shSubType = slot.shSubType || "count_scene";
        const shDimMode = slot.shDimMode || "2d";

        extraControls = `
          <div class="inline-control">
            <label>Oppgavetype:</label>
            <select data-maction="sh-subtype" data-mslot="${idx}">
              <option value="count_scene" ${shSubType === "count_scene" ? "selected" : ""}>Tell former i bilde (tabell)</option>
              <option value="dot_grid" ${shSubType === "dot_grid" ? "selected" : ""}>Tell former på prikkeark</option>
              <option value="odd_one_out" ${shSubType === "odd_one_out" ? "selected" : ""}>Hvilken figur skal ut?</option>
              <option value="name_shapes" ${shSubType === "name_shapes" ? "selected" : ""}>Hva heter figurene?</option>
            </select>
          </div>
${
            shSubType === "name_shapes"
              ? `<div class="inline-control">
                  <label>Figurtyper:</label>
                  <select data-maction="sh-dim" data-mslot="${idx}">
                    <option value="2d" ${shDimMode === "2d" ? "selected" : ""}>Plane figurer (2D)</option>
                    <option value="3d" ${shDimMode === "3d" ? "selected" : ""}>Romfigurer (3D)</option>
                    <option value="mixed" ${shDimMode === "mixed" ? "selected" : ""}>Blandet (2D og 3D)</option>
                  </select>
                </div>
                <div class="inline-control">
                  <button type="button" class="btn-secondary" data-maction="sh-pick-modal" data-mslot="${idx}" style="width: 100%; margin-top: 4px;">
                    🖼️ Velg figurer selv (${(slot.items || []).length} valgt)
                  </button>
                </div>`
              : ""
          }
          ${
            shSubType === "odd_one_out" || shSubType === "name_shapes"
              ? `<div class="inline-control">
                  <label>Antall (${shSubType === "odd_one_out" ? "2–5" : "3–9"}):</label>
                  <input type="number" data-maction="sh-count" data-mslot="${idx}"
                    min="${shSubType === "odd_one_out" ? 2 : 3}"
                    max="${shSubType === "odd_one_out" ? 5 : 9}"
                    value="${slot.count || (shSubType === "odd_one_out" ? 3 : 6)}" />
                </div>`
              : ""
          }
        `;
      

      

} else if (slot.type === "sequences") {
        const cCount = slot.cellCount || 6;
        const dir = slot.direction || "both";
        extraControls = `
          <div class="inline-control">
            <label>Antall ruter per rekke:</label>
            <select data-maction="seq-cells" data-mslot="${idx}">
              ${[4, 5, 6, 7, 8]
                .map((n) => `<option value="${n}" ${cCount === n ? "selected" : ""}>${n} ruter</option>`)
                .join("")}
            </select>
          </div>
          <div class="inline-control">
            <label>Rekkefølge:</label>
            <select data-maction="seq-direction" data-mslot="${idx}">
              <option value="both" ${dir === "both" ? "selected" : ""}>Begge deler (stigende og synkende)</option>
              <option value="asc" ${dir === "asc" ? "selected" : ""}>Stigende rekkefølge (+)</option>
              <option value="desc" ${dir === "desc" ? "selected" : ""}>Synkende rekkefølge (−)</option>
            </select>
          </div>
        `;
      } else if (slot.type === "number_line") {
        extraControls = `
          <div class="inline-control">
            <label>Antall tallinjer (1–3):</label>
            <input type="number" min="1" max="3" value="${slot.nlLines ?? 1}" data-maction="nl-lines" data-mslot="${idx}" />
          </div>
          <div class="inline-control">
            <label>Start – Slutt:</label>
            <div style="display:flex; align-items:center; gap:4px;">
              <input type="number" min="0" max="9999" value="${slot.nlStart ?? 0}" data-maction="nl-start" data-mslot="${idx}" style="width:62px;" />
              <span>–</span>
              <input type="number" min="1" max="9999" value="${slot.nlEnd ?? 20}" data-maction="nl-end" data-mslot="${idx}" style="width:62px;" />
            </div>
          </div>
          <div class="inline-control">
            <label>Hver strek står for:</label>
            <select data-maction="nl-step" data-mslot="${idx}">
              ${[1, 2, 5, 10, 20, 25, 50, 100]
                .map((s) => `<option value="${s}" ${(slot.nlStep ?? 1) == s ? "selected" : ""}>${s}</option>`)
                .join("")}
            </select>
          </div>
          <div class="inline-control">
            <label>Tall på tallinjen:</label>
            <select data-maction="nl-labels" data-mslot="${idx}">
              <option value="ends" ${(slot.nlLabels ?? "ends") === "ends" ? "selected" : ""}>Kun start og slutt</option>
              <option value="every5" ${slot.nlLabels === "every5" ? "selected" : ""}>Hver 5. strek</option>
              <option value="every10" ${slot.nlLabels === "every10" ? "selected" : ""}>Hver 10. strek</option>
              <option value="all" ${slot.nlLabels === "all" ? "selected" : ""}>Alle streker</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Oppgavetype:</label>
            <select data-maction="nl-mode" data-mslot="${idx}">
              <option value="write_num" ${(slot.nlMode ?? "write_num") === "write_num" ? "selected" : ""}>Skriv tall i rutene</option>
              <option value="draw_line" ${slot.nlMode === "draw_line" ? "selected" : ""}>Tegn strek til tallinja</option>
            </select>
          </div>
          <div class="inline-control">
            <label>Antall tall (1–5):</label>
            <input type="number" min="1" max="5" value="${slot.nlBoxes ?? 3}" data-maction="nl-boxes" data-mslot="${idx}" />
          </div>
        `;
      }

const showGeneralCount = slot.type !== "number_line" && slot.type !== "shapes";
const showGeneralRange =
        slot.type !== "vertical_mult" &&
        slot.type !== "vertical_div" &&
        slot.type !== "number_line" &&
        slot.type !== "units" &&
        slot.type !== "word_problems" &&
        slot.type !== "clock" &&
        slot.type !== "shapes" &&
        slot.type !== "rounding";

      controlsDiv.innerHTML = `
        ${showGeneralCount ? `
          <div class="inline-control">
            <label>Antall (${minVal}–${maxVal}):</label>
            <input type="number" min="${minVal}" max="${maxVal}" value="${slot.count}" data-maction="math-count" data-mslot="${idx}" />
          </div>
        ` : ""}
        ${showGeneralRange ? `
          <div class="inline-control">
            <label>Tallområde (min – maks):</label>
            <div style="display:flex; align-items:center; gap:4px;">
              <input type="number" min="0" max="999" value="${curMin}" data-maction="math-min" data-mslot="${idx}" style="width:62px;" />
              <span>–</span>
              <input type="number" min="1" max="999" value="${curMax}" data-maction="math-max" data-mslot="${idx}" style="width:62px;" />
            </div>
          </div>
        ` : ""}
        ${extraControls}
        <div class="inline-control">
          <label>Skriftstørrelse:</label>
          <select data-maction="math-slot-size" data-mslot="${idx}">${renderSizeOptions(slot.fontSize || currentTest.mathFontSize || "medium")}</select>
        </div>
        <button type="button" class="btn btn-secondary" data-maction="regen-math-slot" data-mslot="${idx}">🎲 Nye tall</button>
      `;
    });

    setupSlotAccordions();
  }


  document.querySelectorAll(".math-slot-type-select").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const idx = Number(e.target.dataset.mslot);
      currentTest.mathSlots[idx] = createDefaultMathSlotData(e.target.value);
      renderAll();
    });
  });

document.querySelector(".sidebar").addEventListener("input", (e) => {
    const maction = e.target.dataset.maction;
    if (!maction) return;
    const idx = Number(e.target.dataset.mslot);
    const slot = currentTest.mathSlots[idx];

    if (maction === "even-odd-target") {
      slot.target = e.target.value;
      renderSheet();
      return;
    }

    if (maction === "even-odd-layout") {
      slot.layout = e.target.value;
      if (slot.layout === "box" && (!Array.isArray(slot.positions) || slot.positions.length !== slot.items.length)) {
        const refreshed = createDefaultMathSlotData("even_odd", slot);
        slot.positions = refreshed.positions;
      }
      renderSheet();
      return;
    }

    if (maction === "math-slot-size") {
      slot.fontSize = e.target.value;
      renderSheet();
      return;
    }

    if (maction === "vmult-f1-digits" || maction === "vmult-f2-digits") {
      const digits = Number(e.target.value) || 1;
      const defaultsByDigits = {
        1: [2, 9],
        2: [12, 99],
        3: [100, 999]
      };
      const [dMin, dMax] = defaultsByDigits[digits] || [12, 99];

      if (maction === "vmult-f1-digits") {
        slot.f1Digits = digits;
        slot.f1Min = dMin;
        slot.f1Max = dMax;
      } else {
        slot.f2Digits = digits;
        slot.f2Min = dMin;
        slot.f2Max = dMax;
      }

      currentTest.mathSlots[idx] = createDefaultMathSlotData("vertical_mult", slot);
      renderAll();
      return;
    }

    if (maction === "vmult-f1-min" || maction === "vmult-f1-max" || maction === "vmult-f2-min" || maction === "vmult-f2-max") {
      if (e.target.value === "") return;
      const val = Math.min(9999, Math.max(1, Number(e.target.value) || 1));

      if (maction === "vmult-f1-min") slot.f1Min = val;
      if (maction === "vmult-f1-max") slot.f1Max = val;
      if (maction === "vmult-f2-min") slot.f2Min = val;
      if (maction === "vmult-f2-max") slot.f2Max = val;

      if (maction.startsWith("vmult-f1")) {
        const maxD = String(slot.f1Max || val).length;
        slot.f1Digits = Math.min(3, Math.max(1, maxD));
      } else {
        const maxD = String(slot.f2Max || val).length;
        slot.f2Digits = Math.min(3, Math.max(1, maxD));
      }

      currentTest.mathSlots[idx] = createDefaultMathSlotData("vertical_mult", slot);
      renderSheet();
      return;
    }

    if (maction === "div-mode") {
      slot.divMode = e.target.value;
      currentTest.mathSlots[idx] = createDefaultMathSlotData("division", slot);
      renderSheet();
      return;
    }

    if (maction === "vdiv-result-mode") {
      slot.divResultMode = e.target.value;
      currentTest.mathSlots[idx] = createDefaultMathSlotData("vertical_div", slot);
      renderSheet();
      return;
    }

    if (maction === "vdiv-d1-digits" || maction === "vdiv-d2-digits") {
      const digits = Number(e.target.value) || 1;
      if (maction === "vdiv-d1-digits") {
        const defaultsD1 = { 2: [24, 96], 3: [120, 960], 4: [1200, 9600] };
        const [mn, mx] = defaultsD1[digits] || [24, 96];
        slot.d1Digits = digits;
        slot.d1Min = mn;
        slot.d1Max = mx;
      } else {
        const defaultsD2 = { 1: [2, 8], 2: [12, 25] };
        const [mn, mx] = defaultsD2[digits] || [2, 8];
        slot.d2Digits = digits;
        slot.d2Min = mn;
        slot.d2Max = mx;
      }
      currentTest.mathSlots[idx] = createDefaultMathSlotData("vertical_div", slot);
      renderAll();
      return;
    }

    if (maction === "vdiv-d1-min" || maction === "vdiv-d1-max" || maction === "vdiv-d2-min" || maction === "vdiv-d2-max") {
      if (e.target.value === "") return;
      const val = Math.min(9999, Math.max(2, Number(e.target.value) || 2));

      if (maction === "vdiv-d1-min") slot.d1Min = val;
      if (maction === "vdiv-d1-max") slot.d1Max = val;
      if (maction === "vdiv-d2-min") slot.d2Min = val;
      if (maction === "vdiv-d2-max") slot.d2Max = val;

      if (maction.startsWith("vdiv-d1")) {
        slot.d1Digits = Math.min(4, Math.max(2, String(slot.d1Max || val).length));
      } else {
        slot.d2Digits = Math.min(2, Math.max(1, String(slot.d2Max || val).length));
      }

      currentTest.mathSlots[idx] = createDefaultMathSlotData("vertical_div", slot);
      renderSheet();
      return;
    }

    if (maction === "neighbor-count") {
      slot.neighborCount = Number(e.target.value) === 1 ? 1 : 2;
      if (slot.neighborCount === 1 && slot.givenPos === "middle") {
        slot.givenPos = "first";
      }
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderAll();
      return;
    }

    if (maction === "rep-min-terms" || maction === "rep-max-terms") {
      if (e.target.value === "") return;

      const val = Math.min(8, Math.max(2, Number(e.target.value) || 2));
      let minT = slot.minTerms || 2;
      let maxT = slot.maxTerms || 3;

      if (maction === "rep-min-terms") {
        minT = val;
        if (maxT < minT) maxT = minT;
      } else {
        maxT = val;
        if (minT > maxT) minT = maxT;
      }

      slot.minTerms = minT;
      slot.maxTerms = maxT;
      currentTest.mathSlots[idx] = createDefaultMathSlotData("repeated_add", slot);
      renderAll();

      const restoredInput = document.querySelector(`[data-maction="${maction}"][data-mslot="${idx}"]`);
      if (restoredInput) restoredInput.focus();
      return;
    }

    if (maction === "mult-mode") {
      slot.multMode = e.target.value;
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderSheet();
      return;
    }

    if (maction === "rep-include-answer") {
      slot.includeAnswer = e.target.value === "yes";
      renderSheet();
      return;
    }

    if (maction === "neighbor-pos") {
      slot.givenPos = e.target.value;
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderSheet();
      return;
    }

    if (maction === "pv-mode") {
      const mode = e.target.dataset.pvmode;
      const order = ["tens", "ones", "both"];
      const current = Array.isArray(slot.pvModes) && slot.pvModes.length > 0 ? [...slot.pvModes] : ["tens", "ones"];
      let next;
      if (e.target.checked) {
        next = order.filter((m) => current.includes(m) || m === mode);
      } else {
        next = current.filter((m) => m !== mode);
        if (next.length === 0) {
          e.target.checked = true;
          return;
        }
      }
      slot.pvModes = next;
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderSheet();
      return;
    }

    if (maction === "seq-cells") {
      slot.cellCount = Math.min(8, Math.max(4, Number(e.target.value) || 5));
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderSheet();
      return;
    }

    if (maction === "math-carry") {
      slot.regroupping = e.target.value === "on";
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderSheet();
      return;
    }

    if (maction === "horiz-cols") {
      slot.cols = Number(e.target.value) === 2 ? 2 : 3;
      renderSheet();
      return;
    }

    if (maction === "eq-opmode") {
      slot.opMode = e.target.value;
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderSheet();
      return;
    }
if (maction === "sh-pick-modal") {
      openShapePickerModal(idx);
      return;
    }

if (maction === "wp-level") {
      slot.wpLevel = e.target.value;
      slot.items = []; // Trekk nye oppgaver som matcher valgt nivå
      currentTest.mathSlots[idx] = createDefaultMathSlotData("word_problems", slot);
      renderSheet();
      return;
    }

    if (maction === "wp-op") {
      slot.wpOp = e.target.value;
      slot.items = []; // Trekk nye oppgaver som matcher valgt regneart
      currentTest.mathSlots[idx] = createDefaultMathSlotData("word_problems", slot);
      renderSheet();
      return;
    }

    if (maction === "wp-layout") {
      slot.wpLayout = e.target.value;
      renderSheet();
      return;
    }
if (maction === "wp-answer-mode") {
      slot.wpAnswerMode = e.target.value;
      renderSheet();
      return;
    }

if (maction === "dh-diff") {
      slot.dhDifficulty = e.target.value;
      const defaultRanges = {
        easy: { min: 2, max: 20 },
        medium: { min: 10, max: 100 },
        hard: { min: 25, max: 500 }
      };
      const def = defaultRanges[slot.dhDifficulty] || defaultRanges.easy;
      slot.min = def.min;
      slot.max = def.max;
      slot.items = [];
      currentTest.mathSlots[idx] = createDefaultMathSlotData("double_half", slot);
      renderMathSidebarSlots();
      renderSheet();
      return;
    }

    if (maction === "dh-mode") {
      slot.dhMode = e.target.value;
      slot.items = [];
      currentTest.mathSlots[idx] = createDefaultMathSlotData("double_half", slot);
      renderSheet();
      return;
    }

    if (maction === "dh-decimals") {
      slot.dhDecimals = e.target.value === "1";
      slot.items = [];
      currentTest.mathSlots[idx] = createDefaultMathSlotData("double_half", slot);
      renderSheet();
      return;
    }
if (maction === "rnd-mode") {
      const prevMode = slot.rndMode || "round_only";
      slot.rndMode = e.target.value;
      if (prevMode === "round_only" && slot.rndMode !== "round_only" && slot.count === 6) {
        slot.count = 4;
      } else if (prevMode !== "round_only" && slot.rndMode === "round_only" && slot.count === 4) {
        slot.count = 6;
      }
      slot.items = [];
      currentTest.mathSlots[idx] = createDefaultMathSlotData("rounding", slot);
      renderMathSidebarSlots();
      renderSheet();
      return;
    }

    if (maction === "rnd-target") {
      slot.rndTarget = e.target.value;
      if (slot.rndTarget === "nearest_1") {
        slot.rndDigits = "decimal";
      } else if (slot.rndDigits === "decimal") {
        slot.rndDigits = slot.rndTarget === "nearest_100" ? "3" : "2";
      }
      slot.items = [];
      currentTest.mathSlots[idx] = createDefaultMathSlotData("rounding", slot);
      renderMathSidebarSlots();
      renderSheet();
      return;
    }

    if (maction === "rnd-digits") {
      slot.rndDigits = e.target.value;
      if (slot.rndDigits === "decimal") {
        slot.rndTarget = "nearest_1";
      } else if (slot.rndTarget === "nearest_1") {
        slot.rndTarget = "nearest_10";
      }
      slot.items = [];
      currentTest.mathSlots[idx] = createDefaultMathSlotData("rounding", slot);
      renderMathSidebarSlots();
      renderSheet();
      return;
    }

if (maction === "sh-subtype") {
      slot.shSubType = e.target.value;
      slot.items = [];
      currentTest.mathSlots[idx] = createDefaultMathSlotData("shapes", slot);
      renderMathSidebarSlots();
      renderSheet();
      return;
    }

    if (maction === "sh-dim") {
      slot.shDimMode = e.target.value;
      slot.items = [];
      currentTest.mathSlots[idx] = createDefaultMathSlotData("shapes", slot);
      renderSheet();
      return;
    }

    if (maction === "sh-count") {
      slot.count = Number(e.target.value);
      slot.items = [];
      currentTest.mathSlots[idx] = createDefaultMathSlotData("shapes", slot);
      renderSheet();
      return;
    }

if (maction === "nl-lines" || maction === "nl-boxes") {
      if (e.target.value === "") return;
      if (maction === "nl-lines") {
        slot.nlLines = Math.min(3, Math.max(1, Number(e.target.value) || 1));
      } else {
        slot.nlBoxes = Math.min(5, Math.max(1, Number(e.target.value) || 1));
      }
      currentTest.mathSlots[idx] = createDefaultMathSlotData("number_line", slot);
      renderSheet();
      return;
    }

    if (maction === "nl-start" || maction === "nl-end") {
      if (e.target.value === "") return;
      const val = Math.max(0, Number(e.target.value) || 0);
      if (maction === "nl-start") slot.nlStart = val;
      else slot.nlEnd = val;
      currentTest.mathSlots[idx] = createDefaultMathSlotData("number_line", slot);
      renderSheet();
      return;
    }

    if (maction === "nl-step") {
      slot.nlStep = Math.max(1, Number(e.target.value) || 1);
      currentTest.mathSlots[idx] = createDefaultMathSlotData("number_line", slot);
      renderSheet();
      return;
    }

    if (maction === "nl-labels") {
      slot.nlLabels = e.target.value;
      renderSheet();
      return;
    }

    if (maction === "nl-mode") {
      slot.nlMode = e.target.value;
      currentTest.mathSlots[idx] = createDefaultMathSlotData("number_line", slot);
      renderSheet();
      return;
    }

if (maction === "clock-mode") {
      const getStdCount = (m) => (m === "read_analog_both" ? 2 : m === "text_to_digital" ? 4 : 3);
      const prevMode = slot.clockMode || "read_analog_single";
      slot.clockMode = e.target.value;

      if (slot.count === getStdCount(prevMode)) {
        slot.count = getStdCount(slot.clockMode);
      }

      currentTest.mathSlots[idx] = createDefaultMathSlotData("clock", slot);
      renderAll();
      return;
    }

    if (maction === "clock-step") {
      slot.clockStep = Number(e.target.value) || 15;
      currentTest.mathSlots[idx] = createDefaultMathSlotData("clock", slot);
      renderSheet();
      return;
    }

    if (maction === "clock-period") {
      slot.clockPeriod = e.target.value;
      currentTest.mathSlots[idx] = createDefaultMathSlotData("clock", slot);
      renderSheet();
      return;
    }

if (maction === "unit-category") {
      slot.unitCategory = e.target.value;
      delete slot.selectedUnits; // Tilbakestill til standardenheter for den nye kategorien
      currentTest.mathSlots[idx] = createDefaultMathSlotData("units", slot);
      renderAll();
      return;
    }

    if (maction === "unit-toggle") {
      const unitId = e.target.dataset.unitid;
      const current = Array.isArray(slot.selectedUnits) ? [...slot.selectedUnits] : [];
      if (e.target.checked) {
        if (!current.includes(unitId)) current.push(unitId);
      } else {
        if (current.length <= 2) {
          e.target.checked = true; // Må ha minst 2 enheter valgt
          return;
        }
        const pos = current.indexOf(unitId);
        if (pos !== -1) current.splice(pos, 1);
      }
      slot.selectedUnits = current;
      currentTest.mathSlots[idx] = createDefaultMathSlotData("units", slot);
      renderSheet();
      return;
    }

    if (maction === "unit-decimals") {
      slot.unitDecimals = e.target.value === "on";
      currentTest.mathSlots[idx] = createDefaultMathSlotData("units", slot);
      renderSheet();
      return;
    }

    if (maction === "unit-direction") {
      slot.unitDirection = e.target.value;
      currentTest.mathSlots[idx] = createDefaultMathSlotData("units", slot);
      renderSheet();
      return;
    }

    if (maction === "math-min") {
      slot.minNum = Math.max(0, Number(e.target.value) || 0);
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderSheet();
      return;
    }

    if (maction === "math-max") {
      slot.maxNum = Math.max(1, Number(e.target.value) || 10);
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderSheet();
      return;
    }

    if (maction === "math-count") {
      const val = Math.min(Math.max(Number(e.target.value) || 4, Number(e.target.min)), Number(e.target.max));
      slot.count = val;
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderSheet();
    }
  });

  document.querySelector(".sidebar").addEventListener("click", (e) => {
    const maction = e.target.dataset.maction;
    if (!maction) return;
    const idx = Number(e.target.dataset.mslot);
    const slot = currentTest.mathSlots[idx];

    if (maction === "seq-cells") {
      slot.cellCount = Math.min(8, Math.max(4, Number(e.target.value) || 5));
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderSheet();
      return;
    }

    if (maction === "seq-direction") {
      slot.direction = e.target.value;
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, slot);
      renderSheet();
      return;
    }

    if (maction === "regen-math-slot") {
      currentTest.mathSlots[idx] = createDefaultMathSlotData(slot.type, { ...slot, forceNew: true });
      renderSheet();
    }
  });

document.addEventListener("click", (e) => {
  const btn = e.target.closest('[data-maction="sh-pick-modal"]');
  if (!btn) return;
  e.preventDefault();
  const slotIdx = Number(btn.dataset.mslot);
  if (!Number.isNaN(slotIdx)) {
    openShapePickerModal(slotIdx);
  }
});

let activeShapePickerSlotIdx = null;
let tempSelectedShapeNames = new Set();

function openShapePickerModal(slotIdx) {
  const slot = currentTest.mathSlots[slotIdx];
  const modal = document.getElementById("shapePickerModal");
  const body = document.getElementById("shModalBody");
  if (!slot || !modal || !body) return;

  activeShapePickerSlotIdx = slotIdx;
  tempSelectedShapeNames = new Set((slot.items || []).map((it) => it.name));

  const bank = window.formData || {};
  const list2D = Array.isArray(bank.shapes2D) ? bank.shapes2D : [];
  const list3D = Array.isArray(bank.shapes3D) ? bank.shapes3D : [];

  const renderGroup = (title, list) => {
    if (!list.length) return "";
    return `
      <div class="sh-modal-group">
        <h4>${title}</h4>
        <div class="sh-modal-grid">
          ${list
            .map((item) => {
              const checked = tempSelectedShapeNames.has(item.name);
              const thumb = item.img
                ? `<img src="${item.img}" alt="${item.name}" />`
                : `<svg viewBox="0 0 94 70">${item.svg || ""}</svg>`;
              return `
                <label class="sh-pick-card ${checked ? "is-selected" : ""}">
                  <input type="checkbox" value="${item.name}" ${checked ? "checked" : ""} />
                  <div class="sh-pick-thumb">${thumb}</div>
                  <span class="sh-pick-label">${item.name}</span>
                </label>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  };

  body.innerHTML =
    renderGroup("Plane figurer (2D)", list2D) +
    renderGroup("Romfigurer (3D)", list3D);

  updateShapePickerCount();
  modal.hidden = false;
}

function updateShapePickerCount() {
  const countEl = document.getElementById("shModalCount");
  if (countEl) {
    countEl.textContent = `${tempSelectedShapeNames.size} valgt`;
  }
}

function closeShapePickerModal() {
  const modal = document.getElementById("shapePickerModal");
  if (modal) modal.hidden = true;
  activeShapePickerSlotIdx = null;
}

document.getElementById("shModalBody")?.addEventListener("change", (e) => {
  const cb = e.target.closest('input[type="checkbox"]');
  if (!cb) return;
  const card = cb.closest(".sh-pick-card");
  if (cb.checked) {
    tempSelectedShapeNames.add(cb.value);
    card?.classList.add("is-selected");
  } else {
    tempSelectedShapeNames.delete(cb.value);
    card?.classList.remove("is-selected");
  }
  updateShapePickerCount();
});

document.getElementById("shModalSelectAll")?.addEventListener("click", () => {
  document.querySelectorAll('#shModalBody input[type="checkbox"]').forEach((cb) => {
    cb.checked = true;
    tempSelectedShapeNames.add(cb.value);
    cb.closest(".sh-pick-card")?.classList.add("is-selected");
  });
  updateShapePickerCount();
});

document.getElementById("shModalClear")?.addEventListener("click", () => {
  document.querySelectorAll('#shModalBody input[type="checkbox"]').forEach((cb) => {
    cb.checked = false;
    cb.closest(".sh-pick-card")?.classList.remove("is-selected");
  });
  tempSelectedShapeNames.clear();
  updateShapePickerCount();
});

document.getElementById("shModalSave")?.addEventListener("click", () => {
  if (activeShapePickerSlotIdx === null) return;
  const slot = currentTest.mathSlots[activeShapePickerSlotIdx];
  const bank = window.formData || {};
  const allShapes = [...(bank.shapes2D || []), ...(bank.shapes3D || [])];
  const chosen = allShapes.filter((s) => tempSelectedShapeNames.has(s.name));

  if (slot && chosen.length > 0) {
    slot.items = chosen.map((s) => ({ ...s }));
    slot.count = chosen.length;
    renderMathSidebarSlots();
    renderSheet();
  }
  closeShapePickerModal();
});

document.getElementById("shModalClose")?.addEventListener("click", closeShapePickerModal);
document.getElementById("shModalCancel")?.addEventListener("click", closeShapePickerModal);
document.getElementById("shapePickerModal")?.addEventListener("click", (e) => {
  if (e.target.id === "shapePickerModal") closeShapePickerModal();
});


// Hjelpefunksjon for å dele opp en ordkjede til fasit (f.eks. "tobåtlese" -> "to | båt | lese")
  function formatWordChainAnswer(chainStr) {
    const clean = String(chainStr || "").trim();
    if (clean.includes(" ")) {
      return clean.split(/\s+/).join(' <span class="answer-key-text">|</span> ');
    }
    const dict = (getGradeData().ordkjedeOrd || [])
      .map((w) => w.toLowerCase())
      .sort((a, b) => b.length - a.length);

    function splitChain(str) {
      if (!str) return [];
      const lower = str.toLowerCase();
      for (const word of dict) {
        if (lower.startsWith(word)) {
          const rest = splitChain(str.slice(word.length));
          if (rest !== null) return [str.slice(0, word.length), ...rest];
        }
      }
      return null;
    }

    const parts = splitChain(clean);
    return parts ? parts.join(' <span class="answer-key-text">|</span> ') : clean;
  }

  // --- TEGN DE ULIKE MODULENE PÅ SIDE 1 ---
  function renderSlotHTML(slot, slotIdx) {
if (!slot || slot.type === "none") return "";
    const activeSize = slot.fontSize && slot.fontSize !== "inherit" ? slot.fontSize : currentTest.fontSize || "medium";
    const taskSizeClass = ` task-size-${activeSize}`;

if (slot.type === "oveord") {
      const words = Array.isArray(slot.items) ? slot.items : [];
      const boxes = Array.from({ length: slot.count }, (_, i) => {
        const ansWord = showAnswers && words[i] ? words[i] : "";
        return `
          <div class="oveord-box">
            <span class="oveord-num">${i + 1}</span>
            ${
              showAnswers
                ? `<span class="oveord-answer answer-key-text" contenteditable="true" data-bind="oveord-word" data-slot="${slotIdx}" data-item="${i}">${ansWord}</span>`
                : ""
            }
          </div>
        `;
      }).join("");
      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Øveord.</div>
          <div class="oveord-grid">${boxes}</div>
        </div>
      `;
    }

if (slot.type === "ordkjeder") {
      const boxes = slot.items
        .map((kjede, i) => {
          const isArr = Array.isArray(kjede);
          const cleanWords = isArr
            ? kjede
            : formatWordChainAnswer(kjede)
                .replace(/<[^>]*>/g, " ")
                .replace(/\|/g, " ")
                .trim()
                .split(/\s+/)
                .filter(Boolean);
          const plainText = cleanWords.join("");
          const spacedText = cleanWords.join(" ");
          const answerHTML = cleanWords.join('<span class="answer-key-text">|</span>');

          return `<div class="ordkjede-box" contenteditable="true" data-bind="ordkjede" data-slot="${slotIdx}" data-item="${i}" data-spaced="${spacedText}" title="Klikk for å redigere ord (skill med mellomrom)">${
            showAnswers ? answerHTML : plainText
          }</div>`;
        })
        .join("");
      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Ordkjeder.</div>
          <div class="ordkjeder-grid">${boxes}</div>
        </div>
      `;
    }

    if (slot.type === "ordkjeder_ruter") {
      const rows = slot.items
        .map((wordsArr, i) => {
          const cleanWords = Array.isArray(wordsArr) ? wordsArr : String(wordsArr).trim().split(/\s+/);
          const colCount = Math.min(5, Math.max(3, cleanWords.length));
          const blanks = Array.from({ length: colCount }, (_, bIdx) => {
            const ansWord = showAnswers && cleanWords[bIdx] ? cleanWords[bIdx] : "";
            return `<div class="ordkjede-rute-blank ${showAnswers ? "answer-key-text" : ""}" style="${
              showAnswers ? "display:flex;align-items:center;justify-content:center;" : ""
            }">${ansWord}</div>`;
          }).join("");
          return `
            <div class="ordkjede-rute-row cols-${colCount}">
              <div class="ordkjede-rute-word" contenteditable="true" data-bind="ordkjede-rute" data-slot="${slotIdx}" data-item="${i}" data-spaced="${cleanWords.join(" ")}" title="Klikk for å redigere ord (skill med mellomrom)">${cleanWords.join("")}</div>
              ${blanks}
            </div>
          `;
        })
        .join("");

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Ordkjeder.</div>
          <div class="ordkjede-ruter-grid">${rows}</div>
        </div>
      `;
    }

    if (slot.type === "les_forsta") {
      const imgSizeClass = ` img-size-${slot.imageSize || "medium"}`;
      const cards = slot.items
        .map((item, i) => {
          const visual =
            item.type === "custom"
              ? `<img src="${item.src}" class="les-custom-img" alt="Bilde" />`
              : renderVisualHTML(item.key, "les-custom-img");
          return `
            <div class="les-card">
              <span class="les-number">${i + 1}</span>
              <div class="les-visual-trigger" data-slot="${slotIdx}" data-card="${i}" title="Klikk for å bytte bilde/figur" style="cursor:pointer;">
                ${visual}
              </div>
              <div class="les-text" contenteditable="true" data-bind="les-tekst" data-slot="${slotIdx}" data-item="${i}">${item.tekst}</div>
            </div>
          `;
        })
        .join("");
      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Les og forstå.</div>
          <div class="les-grid${imgSizeClass}">${cards}</div>
        </div>
      `;
    }

if (slot.type === "les_skriv") {
      const targetCount = slot.blankCount || 5;

      // 1. Del opp teksten i biter (enten [lukeord] eller vanlig tekst)
      const tokens = [];
      const regex = /\[([^\]]+)\]/g;
      let lastIdx = 0;
      let match;

      while ((match = regex.exec(slot.rawText)) !== null) {
        if (match.index > lastIdx) {
          tokens.push({ isBracketed: false, text: slot.rawText.slice(lastIdx, match.index) });
        }
        tokens.push({ isBracketed: true, text: match[1] });
        lastIdx = regex.lastIndex;
      }
      if (lastIdx < slot.rawText.length) {
        tokens.push({ isBracketed: false, text: slot.rawText.slice(lastIdx) });
      }

      // 2. Tell hvor mange [klammer] teksten har fra før
      const bracketedIndices = tokens
        .map((t, i) => (t.isBracketed ? i : -1))
        .filter((i) => i !== -1);

      const activeBracketSet = new Set(bracketedIndices.slice(0, targetCount));

      // 3. Hvis brukeren ønsker FLERE luker enn det finnes [klammer] i teksten, finn ekstra ord (minst 3 bokstaver)
      const extraWordsMap = new Map();
      let neededExtra = targetCount - activeBracketSet.size;

      if (neededExtra > 0) {
        tokens.forEach((t, tIdx) => {
          if (t.isBracketed || neededExtra <= 0) return;
          const parts = t.text.split(/(\s+|[.,!?;:"'()]+)/);
          const chosenPartIndices = new Set();
          parts.forEach((part, pIdx) => {
            if (neededExtra > 0 && /^[a-zA-ZæøåÆØÅ]{3,}$/.test(part)) {
              chosenPartIndices.add(pIdx);
              neededExtra--;
            }
          });
          if (chosenPartIndices.size > 0) {
            extraWordsMap.set(tIdx, { parts, chosenPartIndices });
          }
        });
      }

      // 4. Bygg ferdig HTML og ordbank ut fra ønsket antall luker
      const extractedWords = [];
      const makeBlankHTML = (word) => {
        extractedWords.push(word);
        if (showAnswers) {
          return `<span class="cloze-blank answer-key-text" style="display:inline-flex;align-items:center;justify-content:center;padding:0 6px;">${word}</span>`;
        }
        return `<span class="cloze-blank"></span>`;
      };

      const renderedPassage = tokens
        .map((t, tIdx) => {
          if (t.isBracketed) {
            return activeBracketSet.has(tIdx) ? makeBlankHTML(t.text) : t.text;
          }
          if (extraWordsMap.has(tIdx)) {
            const { parts, chosenPartIndices } = extraWordsMap.get(tIdx);
            return parts
              .map((part, pIdx) => (chosenPartIndices.has(pIdx) ? makeBlankHTML(part) : part))
              .join("");
          }
          return t.text;
        })
        .join("");

      const shuffledBank = shuffle(extractedWords);

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Les og skriv.</div>
          <div class="word-bank-box">
            ${shuffledBank.map((w) => `<span>${w}</span>`).join("")}
          </div>
          <div class="cloze-text-box">${renderedPassage}</div>
          <div class="cloze-editor-note no-print">
            Rediger tekst (sett <code>[ord]</code> rundt ordene som skal bli luker):
            <div contenteditable="true" data-bind="cloze-raw" data-slot="${slotIdx}" style="background:#f8fafc; border:1px solid #cbd5e1; padding:4px 8px; margin-top:3px; color:#0f172a;">${slot.rawText}</div>
          </div>
        </div>
      `;
    }

    if (slot.type === "les_los") {
      const qList = slot.questions
        .map(
          (q, i) => `
          <div class="question-item">
            <div contenteditable="true" data-bind="les-los-q" data-slot="${slotIdx}" data-item="${i}">${i + 1}. ${q}</div>
            <div class="question-line"></div>
          </div>
        `
        )
        .join("");

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Les og løs.</div>
          <div class="reading-passage-box" contenteditable="true" data-bind="les-los-passage" data-slot="${slotIdx}">${slot.passage}</div>
          <div class="questions-list">${qList}</div>
        </div>
      `;
    }

if (slot.type === "boy_verb") {
      const isWordBox = slot.givenMode === "word_box";
      const items = Array.isArray(slot.items) ? slot.items : [];

      const wordBoxWords = isWordBox
        ? [...items]
            .map((it) => (it.pres || "").replace(/^å\s+/i, "").trim())
            .sort((a, b) => a.localeCompare(b, "nb"))
        : [];

      const renderCell = (item, rIdx, colKey) => {
        const isGiven = !isWordBox && item.givenCol === colKey;
        const val = item[colKey] || "";
        if (isGiven) {
          return `<td class="verb-cell is-given"><span contenteditable="true" data-bind="verb-cell" data-slot="${slotIdx}" data-item="${rIdx}" data-col="${colKey}">${val}</span></td>`;
        }
        if (showAnswers) {
          return `<td class="verb-cell is-answer"><span class="answer-text">${val}</span></td>`;
        }
        return `<td class="verb-cell is-blank"></td>`;
      };

      return `
        <div class="sheet-section verb-task${taskSizeClass}">
          <div class="section-title" contenteditable="true">${isWordBox ? "Sett verbene inn i skjemaet og bøy dem." : "Bøy verbene."}</div>
          <div class="verb-task-layout ${isWordBox ? "has-wordbox" : ""}">
            <table class="verb-table">
              <thead>
                <tr>
                  <th>Infinitiv</th>
                  <th>Presens</th>
                  <th>Preteritum</th>
                </tr>
              </thead>
              <tbody>
                ${items
                  .map(
                    (it, rIdx) => `
                    <tr>
                      ${renderCell(it, rIdx, "inf")}
                      ${renderCell(it, rIdx, "pres")}
                      ${renderCell(it, rIdx, "pret")}
                    </tr>
                  `
                  )
                  .join("")}
              </tbody>
            </table>
            ${
              isWordBox
                ? `
              <div class="verb-wordbox">
                <div class="verb-wordbox-title" contenteditable="true">Verb:</div>
                <ul class="verb-wordbox-list">
                  ${wordBoxWords.map((w) => `<li>${w}</li>`).join("")}
                </ul>
              </div>
            `
                : ""
            }
          </div>
        </div>
      `;
    }

if (slot.type === "forsta_ord" || slot.type === "forsta_ord_begrep") {
      const rows = slot.items
        .map((row, i) => {
          // Hvis raden ikke allerede har en lagret fasit (f.eks. fra gammel lagret prøve),
          // ta vare på fasiten (indeks 0 i originaldataene) og stokk alternativene én gang
          if (row.fasit === undefined && Array.isArray(row.alternativer) && row.alternativer.length > 0) {
            row.fasit = row.korrekt !== undefined ? row.korrekt : row.alternativer[0];
            row.alternativer = shuffle([...row.alternativer]);
          }

          const correctVal = row.fasit !== undefined ? row.fasit : row.alternativer[0];
          return `
          <div class="vocab-row">
            <div class="vocab-word" contenteditable="true" data-bind="vocab-word" data-slot="${slotIdx}" data-item="${i}">${row.ord}</div>
            <div class="vocab-options">
              ${row.alternativer
                .map((alt, altIdx) => {
                  const isCorrect = typeof correctVal === "number" ? altIdx === correctVal : alt === correctVal;
                  return `<span class="${showAnswers && isCorrect ? "vocab-alt-correct" : ""}" contenteditable="true" data-bind="vocab-alt" data-slot="${slotIdx}" data-item="${i}" data-alt="${altIdx}">${alt}</span>`;
                })
                .join("")}
            </div>
          </div>
        `;
        })
        .join("");

return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Å forstå ord (sett strek under det som betyr det samme).</div>
          <div class="vocab-list">${rows}</div>
        </div>
      `;
    }

    return "";
  }


// --- TEGN SIDE 2 (MATEMATIKK) ---
  function renderMathSlotHTML(slot) {
    if (!slot || slot.type === "none") return "";
    const activeSize = slot.fontSize && slot.fontSize !== "inherit" ? slot.fontSize : currentTest.mathFontSize || "medium";
    const taskSizeClass = ` task-size-${activeSize}`;

    const edNum = (val, attrs = "") =>
      `<span class="editable-num" contenteditable="true" inputmode="numeric" ${attrs}>${val}</span>`;

    if (slot.type === "place_value") {
      const renderPvItem = (item, itemIdx) => {
        const mode = item.mode || (item.hideTens ? "tens" : "ones");
        const totalHTML = edNum(item.total, `data-pv-idx="${itemIdx}" data-pv-part="total"`);
        if (mode === "both") {
          return `<div class="math-item">${totalHTML} = <span class="blank-box ${showAnswers ? "has-answer" : ""}">${showAnswers ? item.tens : ""}</span> + <span class="blank-box ${showAnswers ? "has-answer" : ""}">${showAnswers ? item.ones : ""}</span></div>`;
        }
        if (mode === "tens") {
          const onesHTML = edNum(item.ones, `data-pv-idx="${itemIdx}" data-pv-part="ones"`);
          return `<div class="math-item">${totalHTML} = <span class="blank-box ${showAnswers ? "has-answer" : ""}">${showAnswers ? item.tens : ""}</span> + ${onesHTML}</div>`;
        }
        const tensHTML = edNum(item.tens, `data-pv-idx="${itemIdx}" data-pv-part="tens"`);
        return `<div class="math-item">${totalHTML} = ${tensHTML} + <span class="blank-box ${showAnswers ? "has-answer" : ""}">${showAnswers ? item.ones : ""}</span></div>`;
      };

      const indexedItems = slot.items.map((item, idx) => ({ item, idx }));
      const colCount = activeSize === "small" || activeSize === "medium" ? 3 : 2;
      const cols = Array.from({ length: colCount }, () => []);
      indexedItems.forEach((entry, i) => {
        cols[i % colCount].push(entry);
      });

      const columnsHTML = cols
        .map(
          (colItems) =>
            `<div class="place-value-col">${colItems.map(({ item, idx }) => renderPvItem(item, idx)).join("")}</div>`
        )
        .join("");

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Tiere og enere.</div>
          <div class="place-value-cols cols-${colCount}">
            ${columnsHTML}
          </div>
        </div>
      `;
    }

if (slot.type === "horizontal_add" || slot.type === "horizontal_sub") {
      const heading = slot.type === "horizontal_add" ? "Addisjon." : "Subtraksjon.";
      const gridClass = slot.cols === 2 ? "math-grid-2col" : "math-grid-3col";
      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">${heading}</div>
          <div class="${gridClass}">
            ${slot.items
              .map((eq, idx) => {
                const match = String(eq).match(/(\d+)\s*([+-])\s*(\d+)/);
                if (!match) return `<div class="math-item">${eq}</div>`;
                const a = Number(match[1]);
                const op = match[2];
                const b = Number(match[3]);
                const ans = op === "+" ? a + b : a - b;
                return `<div class="math-item" data-horiz-idx="${idx}">${edNum(a, 'data-hpart="a"')} ${op} ${edNum(b, 'data-hpart="b"')} = <span class="blank-box ${showAnswers ? "has-answer" : ""}">${showAnswers ? ans : ""}</span></div>`;
              })
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "repeated_add") {
      const withAns = slot.includeAnswer === true;
      const maxTermsInSlot = slot.items.reduce((m, it) => Math.max(m, Number(it.terms) || 2), 2);
      const useTwoCols = !withAns && maxTermsInSlot <= 3;
      const multDot = `<span class="mult-dot">·</span>`;
      const wrapperClass = useTwoCols ? "rep-add-cols-2" : "rep-add-cols-1";

      return `
        <div class="sheet-section rep-mult-task${taskSizeClass}">
          <div class="section-title" contenteditable="true">Gjentatt addisjon.</div>
          <div class="${wrapperClass}">
            ${slot.items
              .map((it, idx) => {
                const n = Number(it.num);
                const t = Number(it.terms);
                const prod = n * t;
                const addChain = Array.from({ length: t }, () =>
                  edNum(n, `data-rep-idx="${idx}"`)
                ).join(" + ");

                const answerPart = withAns
                  ? ` = <span class="blank-box ${showAnswers ? "has-answer" : ""}">${showAnswers ? prod : ""}</span>`
                  : "";

                return `
                  <div class="math-item" style="white-space:nowrap;">
                    ${addChain} =
                    <span class="blank-box ${showAnswers ? "has-answer" : ""}">${showAnswers ? t : ""}</span>
                    ${multDot}
                    <span class="blank-box ${showAnswers ? "has-answer" : ""}">${showAnswers ? n : ""}</span>${answerPart}
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }

    if (slot.type === "multiplication") {
      const multDot = `<span class="mult-dot">·</span>`;
      const renderMultPart = (val, isBlank, mIdx, partKey) => {
        if (!isBlank) return edNum(val, `data-mult-idx="${mIdx}" data-mult-part="${partKey}"`);
        return `<span class="blank-box ${showAnswers ? "has-answer" : ""}">${showAnswers ? val : ""}</span>`;
      };

      return `
        <div class="sheet-section rep-mult-task${taskSizeClass}">
          <div class="section-title" contenteditable="true">Multiplikasjon.</div>
          <div class="math-grid-3col">
            ${slot.items
              .map((it, idx) => {
                const a = Number(it.a);
                const b = Number(it.b);
                const prod = a * b;
                const pos = it.blankPos !== undefined ? Number(it.blankPos) : 2;
                const p0 = renderMultPart(a, pos === 0, idx, "a");
                const p1 = renderMultPart(b, pos === 1, idx, "b");
                const p2 = renderMultPart(prod, pos === 2, idx, "c");
                return `<div class="math-item">${p0} ${multDot} ${p1} = ${p2}</div>`;
              })
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "vertical_mult") {
      // Gjør et tall + antall usynlige plass-forskyvninger (shift) om til likt justerte siffer-bokser
      const renderAlignedDigits = (valStr, shift = 0) => {
        const digitsHTML = String(valStr)
          .split("")
          .map((d) => `<span class="vmult-digit">${d}</span>`)
          .join("");
        const blanksHTML = Array.from({ length: shift }, () => `<span class="vmult-digit is-blank">0</span>`).join("");
        return digitsHTML + blanksHTML;
      };

      const buildMultWork = (a, b) => {
        const aDigits = String(a).split("").map(Number);
        const bDigits = String(b).split("").map(Number).reverse();
        const partialRows = [];
        const allCarries = [];

        bDigits.forEach((bDigit, shift) => {
          let carry = 0;
          const carriesThisRound = [];
          for (let i = aDigits.length - 1; i >= 0; i--) {
            const prod = aDigits[i] * bDigit + carry;
            carry = Math.floor(prod / 10);
            if (carry > 0 && i > 0) {
              carriesThisRound.push(carry);
            }
          }
          if (carriesThisRound.length > 0) {
            allCarries.push(carriesThisRound);
          }

          partialRows.push({
            baseStr: String(a * bDigit),
            shift
          });
        });

        return {
          total: a * b,
          partialRows,
          allCarries,
          isMultiDigitB: bDigits.length > 1
        };
      };

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Regn ut disse stykkene.</div>
          <div class="vertical-mult-grid">
            ${slot.items
              .map((p) => {
                const aNum = Number(p.a);
                const bNum = Number(p.b);
                const { total, partialRows, allCarries, isMultiDigitB } = buildMultWork(aNum, bNum);

                const carryHTML =
                  showAnswers && allCarries.length > 0
                    ? `<div class="vmult-carries">${allCarries
                        .map((round, rIdx) => {
                          const isOld = rIdx < allCarries.length - 1;
                          return round
                            .map((c) => `<span class="vmult-carry ${isOld ? "is-crossed" : ""}">${c}</span>`)
                            .join("");
                        })
                        .join("")}</div>`
                    : `<div class="vmult-carries"></div>`;

                let answerWorkHTML = "";
                if (showAnswers) {
                  if (!isMultiDigitB) {
                    answerWorkHTML = `
                      <div class="vmult-work-steps">
                        <div class="vmult-ans-final">
                          <span class="vmult-eq">=</span>
                          <span class="vmult-digits">${renderAlignedDigits(total, 0)}</span>
                        </div>
                      </div>
                    `;
                  } else {
                    const rowsHTML = partialRows
                      .map((row, idx) => {
                        const isLast = idx === partialRows.length - 1;
                        return `
                          <div class="vmult-partial-row ${isLast ? "has-plus" : ""}">
                            ${isLast ? `<span class="vmult-plus">+</span>` : ""}
                            <span class="vmult-digits">${renderAlignedDigits(row.baseStr, row.shift)}</span>
                          </div>
                        `;
                      })
                      .join("");

                    answerWorkHTML = `
                      <div class="vmult-work-steps">
                        ${rowsHTML}
                        <div class="vmult-ans-final">
                          <span class="vmult-eq">=</span>
                          <span class="vmult-digits">${renderAlignedDigits(total, 0)}</span>
                        </div>
                      </div>
                    `;
                  }
                }

const bLen = Math.min(3, Math.max(1, String(bNum).length));

return `
                  <div class="vertical-mult-problem">
                    ${carryHTML}
                    <div class="vmult-box">
                      <div class="vmult-header">
                        ${edNum(aNum)} <span class="mult-dot">·</span> ${edNum(bNum)}
                      </div>
                      <div class="vmult-work-area lines-${bLen} ${showAnswers ? "has-answer" : ""}">
                        ${answerWorkHTML}
                      </div>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "double_half") {
      const mode = slot.dhMode || "mixed";
      const title =
        mode === "double"
          ? "Doble tallene."
          : mode === "half"
          ? "Halver tallene."
          : "Doble eller halver tallene.";

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">${title}</div>
          <div class="dh-grid">
            ${(slot.items || [])
              .map((it, itemIdx) => {
                const label = it.op === "double" ? "Det dobbelte av" : "Halvparten av";
                return `
                  <div class="dh-row" data-dh-idx="${itemIdx}">
                    <span class="dh-prompt">${label} <span class="dh-num-edit" contenteditable="true" data-dh-field="num">${it.numStr}</span> =</span>
                    <span class="dh-blank ${showAnswers ? "answer-filled" : ""}" contenteditable="true" data-dh-field="ans">${showAnswers ? it.ansStr : ""}</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "rounding") {
      const mode = slot.rndMode || "round_only";
      const target = slot.rndTarget || "nearest_10";
      const targetLabel =
        target === "nearest_1"
          ? "nærmeste hele tall"
          : target === "nearest_100"
          ? "nærmeste hundrer"
          : "nærmeste tier";

      const title =
        mode === "round_only"
          ? `Avrund tallene til ${targetLabel}.`
          : `Avrund til ${targetLabel} og regn ut.`;

      if (mode === "round_only") {
        return `
          <div class="sheet-section${taskSizeClass}">
            <div class="section-title" contenteditable="true">${title}</div>
            <div class="rnd-grid">
              ${(slot.items || [])
                .map(
                  (it, itemIdx) => `
                <div class="rnd-row" data-rnd-idx="${itemIdx}">
                  <span class="rnd-num-edit" contenteditable="true" data-rnd-field="a">${it.aStr}</span>
                  <span>≈</span>
                  <span class="rnd-blank ${showAnswers ? "answer-filled" : ""}" contenteditable="true" data-rnd-field="ans">${showAnswers ? it.rAStr : ""}</span>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `;
      }

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">${title}</div>
          <div class="rnd-calc-grid">
            ${(slot.items || [])
              .map(
                (it, itemIdx) => `
              <div class="rnd-calc-row" data-rnd-idx="${itemIdx}">
                <span class="rnd-num-edit" contenteditable="true" data-rnd-field="a">${it.aStr}</span>
                <span>${it.op}</span>
                <span class="rnd-num-edit" contenteditable="true" data-rnd-field="b">${it.bStr}</span>
                <span>≈</span>
                <span class="rnd-blank ${showAnswers ? "answer-filled" : ""}" contenteditable="true" data-rnd-field="ra">${showAnswers ? it.rAStr : ""}</span>
                <span>${it.op}</span>
                <span class="rnd-blank ${showAnswers ? "answer-filled" : ""}" contenteditable="true" data-rnd-field="rb">${showAnswers ? it.rBStr : ""}</span>
                <span>=</span>
                <span class="rnd-blank ${showAnswers ? "answer-filled" : ""}" contenteditable="true" data-rnd-field="ans">${showAnswers ? it.ansStr : ""}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "shapes") {
      const subType = slot.shSubType || "count_scene";

      // 1) Tell former i sammensatt bilde (med tabell for Tellestreker og Antall)
      if (subType === "count_scene") {
        const item = slot.items?.[0];
        if (!item) return "";
        const rows = [
          {
            label: "Sirkel",
            icon: `<svg viewBox="0 0 24 24" class="sh-mini-icon"><circle cx="12" cy="12" r="9" fill="#d9f99d" stroke="#1e293b" stroke-width="1.8"/></svg>`,
            tally: item.tallies.sirkel,
            ans: item.counts.sirkel
          },
          {
            label: "Trekant",
            icon: `<svg viewBox="0 0 24 24" class="sh-mini-icon"><polygon points="12,3 3,20 21,20" fill="#d9f99d" stroke="#1e293b" stroke-width="1.8"/></svg>`,
            tally: item.tallies.trekant,
            ans: item.counts.trekant
          },
          {
            label: "Firkant",
            icon: `<svg viewBox="0 0 24 24" class="sh-mini-icon"><rect x="4" y="4" width="16" height="16" fill="#d9f99d" stroke="#1e293b" stroke-width="1.8"/></svg>`,
            tally: item.tallies.firkant,
            ans: item.counts.firkant
          }
        ];

        return `
          <div class="sheet-section${taskSizeClass}">
            <div class="section-title" contenteditable="true">Hvor mange trekanter, firkanter og sirkler er det på bildet?</div>
            <div class="sh-scene-wrap">
              <div class="sh-scene-box">${item.svg}</div>
              <table class="sh-tally-table">
                <thead>
                  <tr>
                    <th>Form</th>
                    <th>Tellestreker</th>
                    <th>Antall</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows
                    .map(
                      (r) => `
                    <tr>
                      <td class="sh-form-cell">${r.icon}<span>${r.label}</span></td>
                      <td class="${showAnswers ? "answer-filled" : ""}">${showAnswers ? r.tally : ""}</td>
                      <td class="sh-count-cell ${showAnswers ? "answer-filled" : ""}">${showAnswers ? r.ans : ""}</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }

      // 2) Tell former på prikkeark
      if (subType === "dot_grid") {
        const item = slot.items?.[0];
        if (!item) return "";
        const cols = 15;
        const rows = 7;
        const step = 18;
        const pad = 14;
        const w = (cols - 1) * step + pad * 2;
        const h = (rows - 1) * step + pad * 2;

        let dots = "";
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            dots += `<circle cx="${pad + c * step}" cy="${pad + r * step}" r="2.1" fill="#475569"/>`;
          }
        }
        const segs = item.lines
          .map(
            ([c1, r1, c2, r2]) =>
              `<line x1="${pad + c1 * step}" y1="${pad + r1 * step}" x2="${pad + c2 * step}" y2="${pad + r2 * step}" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>`
          )
          .join("");

        return `
          <div class="sheet-section${taskSizeClass}">
            <div class="section-title" contenteditable="true">Hvor mange figurer finner du av hver form?</div>
            <div class="sh-dot-board">
              <svg viewBox="0 0 ${w} ${h}" class="sh-dot-svg">${dots}${segs}</svg>
            </div>
            <div class="sh-dot-answers">
              <div class="sh-dot-ans-item">
                <svg viewBox="0 0 24 24" class="sh-mini-icon"><polygon points="12,3 3,20 21,20" fill="#d9f99d" stroke="#1e293b" stroke-width="1.8"/></svg>
                <span>Trekanter</span>
                <span class="sh-blank ${showAnswers ? "answer-filled" : ""}">${showAnswers ? item.counts.trekanter : ""}</span>
              </div>
              <div class="sh-dot-ans-item">
                <svg viewBox="0 0 24 24" class="sh-mini-icon"><rect x="4" y="4" width="16" height="16" fill="#d9f99d" stroke="#1e293b" stroke-width="1.8"/></svg>
                <span>Kvadrater</span>
                <span class="sh-blank ${showAnswers ? "answer-filled" : ""}">${showAnswers ? item.counts.kvadrater : ""}</span>
              </div>
              <div class="sh-dot-ans-item">
                <svg viewBox="0 0 24 28" class="sh-mini-icon tall"><rect x="5" y="2" width="14" height="24" fill="#d9f99d" stroke="#1e293b" stroke-width="1.8"/></svg>
                <span>Rektangler</span>
                <span class="sh-blank ${showAnswers ? "answer-filled" : ""}">${showAnswers ? item.counts.rektangler : ""}</span>
              </div>
            </div>
          </div>
        `;
      }

      // 3) Hvilken figur skal ut?
      if (subType === "odd_one_out") {
        return `
          <div class="sheet-section${taskSizeClass}">
            <div class="section-title" contenteditable="true">Hvilken figur skal ut? Sett ring rundt.</div>
            <div class="sh-odd-list">
              ${(slot.items || [])
                .map(
                  (row) => `
                <div class="sh-odd-row">
                  ${row.svgs
                    .map(
                      (svgInner, sIdx) => `
                    <div class="sh-odd-cell ${showAnswers && sIdx === row.oddIndex ? "is-odd-answer" : ""}">
                      <svg viewBox="0 0 90 66" class="sh-odd-svg">${svgInner}</svg>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `;
      }

// 4) Hva heter figurene?
      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Hva heter figurene?</div>
          <div class="sh-name-grid">
            ${(slot.items || [])
              .map(
                (it, itemIdx) => `
              <div class="sh-name-card" data-sh-idx="${itemIdx}">
                ${
                  it.img
                    ? `<img src="${it.img}" alt="${it.name}" class="sh-name-img" />`
                    : `<svg viewBox="0 0 94 70" class="sh-name-svg">${it.svg || ""}</svg>`
                }
                <span class="sh-name-blank ${showAnswers ? "answer-filled" : ""}" contenteditable="true" data-sh-field="name">${showAnswers ? it.name : ""}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "word_problems") {
      const layout = slot.wpLayout || "box";
      const answerMode = slot.wpAnswerMode || "text";
      const getAnswerText = (it) =>
        answerMode === "number" ? it.svar : it.svar_tekst || it.svar;

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Tekstoppgaver.</div>
          <div class="wp-list">
            ${(slot.items || [])
              .map(
                (it, itemIdx) => `
                <div class="wp-item" data-wp-idx="${itemIdx}">
                  <div class="wp-question-row">
                    <span class="wp-num">${itemIdx + 1})</span>
                    <span class="wp-text" contenteditable="true" data-wp-field="oppgave">${it.oppgave}</span>
                  </div>
                  ${
                    layout === "box"
                      ? `<div class="wp-work-box">
                          <div class="wp-answer-row">
                            <span class="wp-answer-label">Svar:</span>
                            <span class="wp-answer-blank ${showAnswers ? "answer-filled" : ""}" contenteditable="true" data-wp-field="svar">${showAnswers ? getAnswerText(it) : ""}</span>
                          </div>
                        </div>`
                      : `<div class="wp-answer-row is-compact">
                          <span class="wp-answer-label">Svar:</span>
                          <span class="wp-answer-blank ${showAnswers ? "answer-filled" : ""}" contenteditable="true" data-wp-field="svar">${showAnswers ? getAnswerText(it) : ""}</span>
                        </div>`
                  }
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "clock") {
      const mode = slot.clockMode || "read_analog_single";
      const titles = {
        read_analog_single: "Hva er klokka? Skriv digitalt klokkeslett under.",
        read_analog_both: "Hva er klokka? Skriv både dag- og kveldsklokkeslett.",
        draw_hands: "Tegn viserne på klokka.",
        text_to_digital: "Skriv klokkeslettet med digitale tall.",
        text_to_analog: "Les klokkeslettet og tegn viserne på klokka.",
        mixed_to_analog: "Les klokkeslettet og tegn viserne på klokka."
      };

const renderAnalogClockSVG = (hour24, minute, showHands = true, isAnswerHands = false) => {
        const hAngle = ((hour24 % 12) + minute / 60) * 30;
        const mAngle = minute * 6;
        const handColor = isAnswerHands ? "#dc2626" : "#000";

        let ticks = "";
        for (let i = 0; i < 60; i++) {
          const isHour = i % 5 === 0;
          const ang = (i * 6 * Math.PI) / 180;
          const rOuter = 45;
          const rInner = isHour ? 40.5 : 42.8;
          const x1 = (50 + rOuter * Math.sin(ang)).toFixed(2);
          const y1 = (50 - rOuter * Math.cos(ang)).toFixed(2);
          const x2 = (50 + rInner * Math.sin(ang)).toFixed(2);
          const y2 = (50 - rInner * Math.cos(ang)).toFixed(2);
          ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" stroke-width="${isHour ? 1.5 : 0.7}" />`;
        }

        let nums = "";
        for (let n = 1; n <= 12; n++) {
          const ang = (n * 30 * Math.PI) / 180;
          const rNum = 33.5;
          const nx = (50 + rNum * Math.sin(ang)).toFixed(2);
          const ny = (50 - rNum * Math.cos(ang)).toFixed(2);
          nums += `<text x="${nx}" y="${ny}" text-anchor="middle" dominant-baseline="central" class="clock-num">${n}</text>`;
        }

        const hands = showHands
          ? `
            <line x1="50" y1="50" x2="50" y2="27" stroke="${handColor}" stroke-width="3.2" stroke-linecap="round" transform="rotate(${hAngle} 50 50)" />
            <line x1="50" y1="50" x2="50" y2="15" stroke="${handColor}" stroke-width="2" stroke-linecap="round" transform="rotate(${mAngle} 50 50)" />
            <circle cx="50" cy="50" r="2.6" fill="${handColor}" />
          `
          : `<circle cx="50" cy="50" r="2.4" fill="#000" />`;

return `
          <svg viewBox="0 0 100 100" class="clock-svg" data-clock-trigger="1" title="Klikk for å stille klokka">
            <circle cx="50" cy="50" r="46.5" fill="#fff" stroke="#000" stroke-width="2.2" />
            ${ticks}
            ${nums}
            ${hands}
          </svg>
        `;
      };
      const renderDigitalSlot = (valStr, fieldName = "digital") => {
        const [hh, mm] = String(valStr || "12:00").split(":");
        return `
          <div class="clock-digital-box" contenteditable="true" data-clock-field="${fieldName}">
            <span class="clock-digit-field ${showAnswers ? "answer-filled" : ""}">${showAnswers ? hh : ""}</span>
            <span class="clock-colon">:</span>
            <span class="clock-digit-field ${showAnswers ? "answer-filled" : ""}">${showAnswers ? mm : ""}</span>
          </div>
        `;
      };

      if (mode === "text_to_digital") {
        return `
          <div class="sheet-section${taskSizeClass}">
            <div class="section-title" contenteditable="true">${titles[mode]}</div>
            <div class="clock-text-grid">
              ${(slot.items || [])
                .map(
                  (it, itemIdx) => `
                  <div class="clock-text-row" data-clock-idx="${itemIdx}">
                    <span class="clock-text-prompt clock-edit" contenteditable="true" data-clock-field="text">${it.textLabel}</span>
                    <span>=</span>
                    ${renderDigitalSlot(it.digitalPrimary, "digital")}
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        `;
      }

      const showHands = mode === "read_analog_single" || mode === "read_analog_both" || showAnswers;
      const colsClass = mode === "read_analog_both" || activeSize === "large" || activeSize === "xlarge" ? "cols-2" : "cols-3";

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">${titles[mode]}</div>
          <div class="clock-grid ${colsClass}">
            ${(slot.items || [])
              .map((it, itemIdx) => {
                let underHtml = "";
                if (mode === "read_analog_single") {
                  underHtml = renderDigitalSlot(it.digitalPrimary, "digital");
                } else if (mode === "read_analog_both") {
                  underHtml = `
                    <div class="clock-dual-answers">
                      ${renderDigitalSlot(it.digitalDay, "digitalDay")}
                      <span class="clock-slash">/</span>
                      ${renderDigitalSlot(it.digitalNight, "digitalNight")}
                    </div>
                  `;
                } else if (mode === "draw_hands") {
                  underHtml = `<div class="clock-given-digital clock-edit" contenteditable="true" data-clock-field="digital">${it.digitalPrimary}</div>`;
                } else if (mode === "text_to_analog") {
                  underHtml = `<div class="clock-given-text clock-edit" contenteditable="true" data-clock-field="text">${it.textLabel}</div>`;
                } else if (mode === "mixed_to_analog") {
                  const useDigital = it.drawPromptType === "digital";
                  underHtml = useDigital
                    ? `<div class="clock-given-digital clock-edit" contenteditable="true" data-clock-field="digital">${it.digitalPrimary}</div>`
                    : `<div class="clock-given-text clock-edit" contenteditable="true" data-clock-field="text">${it.textLabel}</div>`;
                }

                return `
                  <div class="clock-card" data-clock-idx="${itemIdx}">
                    ${renderAnalogClockSVG(it.hour24, it.minute, showHands, showAnswers && (mode === "draw_hands" || mode === "text_to_analog" || mode === "mixed_to_analog"))}
                    ${underHtml}
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "units") {
      const hasLongWords = (slot.items || []).some(
        (it) => it.fromUnit.length > 5 || it.toUnit.length > 5
      );
      const colsClass =
        activeSize === "large" || activeSize === "xlarge" || hasLongWords
          ? "cols-2"
          : "cols-3";

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Gjør om til riktig målenhet.</div>
          <div class="units-grid ${colsClass}">
            ${(slot.items || [])
              .map(
                (it, itemIdx) => `
                <div class="unit-row" data-unit-idx="${itemIdx}">
                  <span class="unit-given">
                    <span class="unit-edit" contenteditable="true" data-unit-field="fromStr">${it.fromStr}</span>
                    <span class="unit-edit" contenteditable="true" data-unit-field="fromUnit">${it.fromUnit}</span>
                  </span>
                  <span>=</span>
                  <span class="unit-blank ${showAnswers ? "answer-filled" : ""}" contenteditable="true" data-unit-field="toStr">${showAnswers ? it.toStr : ""}</span>
                  <span class="unit-target unit-edit" contenteditable="true" data-unit-field="toUnit">${it.toUnit}</span>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    if (slot.type === "division") {
      const renderDivPart = (val, isBlank) => {
        if (!isBlank) return edNum(val);
        return `<span class="blank-box ${showAnswers ? "has-answer" : ""}">${showAnswers ? val : ""}</span>`;
      };

      return `
        <div class="sheet-section rep-mult-task${taskSizeClass}">
          <div class="section-title" contenteditable="true">Divisjon.</div>
          <div class="math-grid-3col">
            ${slot.items
              .map((it) => {
                const a = Number(it.a);
                const b = Number(it.b);
                const q = it.quotient !== undefined ? Number(it.quotient) : Math.floor(a / b);
                const pos = it.blankPos !== undefined ? Number(it.blankPos) : 2;
                const p0 = renderDivPart(a, pos === 0);
                const p1 = renderDivPart(b, pos === 1);
                const p2 = renderDivPart(q, pos === 2);
                return `<div class="math-item">${p0} : ${p1} = ${p2}</div>`;
              })
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "vertical_div") {
      const rMode = slot.divResultMode || "exact";

      // Beregn trinnvis norsk oppstilt divisjon
      const buildDivisionSteps = (a, b, mode) => {
        const aStr = String(a);
        const aDigits = aStr.split("").map(Number);
        const maxDec = mode === "dec1" ? 1 : mode === "dec2" ? 2 : 0;

        const steps = [];
        let cur = 0;
        let idx = 0;
        let qIntStr = "";
        let started = false;

        // Heltallsdel
        while (idx < aDigits.length) {
          cur = cur * 10 + aDigits[idx];
          if (!started && cur < b && idx < aDigits.length - 1) {
            idx++;
            continue;
          }
          started = true;
          const qDigit = Math.floor(cur / b);
          const sub = qDigit * b;
          const rem = cur - sub;
          qIntStr += String(qDigit);

          const hasNextInt = idx + 1 < aDigits.length;
          const hasNextDec = !hasNextInt && maxDec > 0 && rem > 0;
          let nextValStr = null;
          let nextEndCol = idx;

          if (hasNextInt) {
            nextValStr = `${rem}${aDigits[idx + 1]}`;
            nextEndCol = idx + 1;
          } else if (hasNextDec) {
            nextValStr = `${rem}0`;
            nextEndCol = idx + 1;
          } else {
            nextValStr = String(rem);
            nextEndCol = idx;
          }

          steps.push({
            sub,
            endCol: idx,
            nextValStr,
            nextEndCol,
            isFinal: !hasNextInt && !hasNextDec
          });

          cur = rem;
          idx++;
        }

        // Desimaldel (hvis mode === "dec1" eller "dec2")
        let qDecStr = "";
        let decCount = 0;
        let colPos = aDigits.length;

        while (decCount < maxDec && cur > 0) {
          cur = cur * 10;
          const qDigit = Math.floor(cur / b);
          const sub = qDigit * b;
          const rem = cur - sub;
          qDecStr += String(qDigit);
          decCount++;

          const hasMoreDec = decCount < maxDec && rem > 0;
          steps.push({
            sub,
            endCol: colPos,
            nextValStr: hasMoreDec ? `${rem}0` : String(rem),
            nextEndCol: hasMoreDec ? colPos + 1 : colPos,
            isFinal: !hasMoreDec
          });

          cur = rem;
          colPos++;
        }

        let answerFormatted = qIntStr || "0";
        if (qDecStr.length > 0) {
          answerFormatted += `,${qDecStr}`;
        }

        return {
          answerFormatted,
          steps,
          totalCols: Math.max(aStr.length, colPos),
          hasRemainder: mode === "remainder" && cur > 0
        };
      };

      // Tegn ett tall høyrestilt til en bestemt kolonneindeks (0 = første siffer i dividenden)
      const renderAlignedToCol = (valStr, endCol, totalCols, withMinus = false) => {
        const str = String(valStr);
        const startCol = endCol - str.length + 1;
        const cells = [];

        for (let c = 0; c < totalCols; c++) {
          if (c === startCol - 1 && withMinus) {
            cells.push(`<span class="vdiv-cell vdiv-minus">−</span>`);
          } else if (c >= startCol && c <= endCol) {
            cells.push(`<span class="vdiv-cell">${str[c - startCol]}</span>`);
          } else {
            cells.push(`<span class="vdiv-cell is-empty">0</span>`);
          }
        }
        return cells.join("");
      };

      // Bruk 3 kolonner når stykkene er kompakte nok, ellers 2 kolonner
      const maxD1Len = slot.items.reduce((m, it) => Math.max(m, String(it.a).length), 2);
      const maxD2Len = slot.items.reduce((m, it) => Math.max(m, String(it.b).length), 1);
      const useThreeCols =
        rMode !== "dec2" &&
        maxD1Len <= 3 &&
        maxD2Len <= 2 &&
        activeSize !== "xlarge";

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Regn ut disse stykkene.</div>
          <div class="vertical-div-grid ${useThreeCols ? "cols-3" : "cols-2"}">
            ${slot.items
              .map((p) => {
                const aNum = Number(p.a);
                const bNum = Number(p.b);
                const { answerFormatted, steps, totalCols, hasRemainder } = buildDivisionSteps(aNum, bNum, rMode);
                const aDigits = String(aNum).split("");

                // Topplinje: kun de faktiske sifrene i dividenden (ingen tomme plassholdere før ':')
                const dividendCells = aDigits
                  .map((d) => `<span class="vdiv-cell">${d}</span>`)
                  .join("");

                const stepsHTML = showAnswers
                  ? steps
                      .map(
                        (st) => `
                        <div class="vdiv-step-sub">
                          ${renderAlignedToCol(st.sub, st.endCol, totalCols, true)}
                        </div>
                        <div class="vdiv-step-rem ${st.isFinal ? "is-final" : ""}">
                          ${renderAlignedToCol(st.nextValStr, st.nextEndCol, totalCols, false)}
                          ${st.isFinal && hasRemainder ? `<span class="vdiv-rest-label">i rest</span>` : ""}
                        </div>
                      `
                      )
                      .join("")
                  : "";

                // Høyde tilpasses antall steg (hvert steg er 2 linjer: subtraksjon + nedtrekking)
                const stepCount = Math.min(5, Math.max(1, steps.length));

                return `
                  <div class="vertical-div-problem">
                    <div class="vdiv-header">
                      <span class="vdiv-dividend editable-num" contenteditable="true" inputmode="numeric">${dividendCells}</span>
                      <span class="vdiv-colon">:</span>
                      ${edNum(bNum)}
                      <span class="vdiv-eq">=</span>
                      ${
                        showAnswers
                          ? `<span class="vdiv-ans-final">${answerFormatted}</span>`
                          : `<span class="vdiv-ans-placeholder"></span>`
                      }
                    </div>
                    <div class="vdiv-work-area steps-${stepCount}">
                      ${stepsHTML}
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }


    if (slot.type === "vertical_add" || slot.type === "vertical_sub") {
      const renderDigitsWithHints = (val, hints = [], crossed = []) => {
        const str = String(val);
        return str
          .split("")
          .map((d, idx) => {
            const posFromRight = str.length - 1 - idx;
            const hint = showAnswers && hints[posFromRight] ? `<span class="v-hint">${hints[posFromRight]}</span>` : "";
            const isCrossed = showAnswers && crossed[posFromRight];
            return `<span class="v-digit ${isCrossed ? "v-crossed" : ""}">${hint}${d}</span>`;
          })
          .join("");
      };

      const renderAnswerDigits = (val) =>
        String(val)
          .split("")
          .map((d) => `<span class="v-digit">${d}</span>`)
          .join("");

      const getSteps = (a, b, op) => {
        const len = Math.max(String(a).length, String(b).length);
        const dA = String(a).padStart(len, "0").split("").map(Number).reverse();
        const dB = String(b).padStart(len, "0").split("").map(Number).reverse();
        const hints = [];
        const crossed = [];

        if (op === "+") {
          let carry = 0;
          for (let i = 0; i < len; i++) {
            const sum = dA[i] + dB[i] + carry;
            if (sum >= 10) {
              carry = Math.floor(sum / 10);
              hints[i + 1] = String(carry);
            } else {
              carry = 0;
            }
          }
        } else {
          for (let i = 0; i < len; i++) {
            if (dA[i] < dB[i]) {
              hints[i] = "10";
              let j = i + 1;
              while (j < len && dA[j] === 0) {
                crossed[j] = true;
                hints[j] = "9";
                dA[j] = 9;
                j++;
              }
              if (j < len) {
                crossed[j] = true;
                dA[j] -= 1;
              }
            }
          }
        }
        return { hints, crossed };
      };

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Regn ut disse stykkene.</div>
          <div class="vertical-math-grid">
            ${slot.items
              .map((p) => {
                const aNum = Number(p.a);
                const bNum = Number(p.b);
                const ans = p.op === "+" ? aNum + bNum : aNum - bNum;
                const { hints, crossed } = getSteps(aNum, bNum, p.op);
                return `
                  <div class="vertical-problem">
                    <div class="v-row v-top-row">
                      <div class="v-digits v-num-edit editable-num" contenteditable="true" inputmode="numeric" data-vpart="a">${renderDigitsWithHints(p.a, hints, crossed)}</div>
                    </div>
                    <div class="bottom-row">
                      <span class="v-op">${p.op}</span>
                      <div class="v-digits v-num-edit editable-num" contenteditable="true" inputmode="numeric" data-vpart="b">${renderDigitsWithHints(p.b)}</div>
                    </div>
                    <div class="answer-space ${showAnswers ? "vertical-answer" : ""}">
                      ${showAnswers ? renderAnswerDigits(ans) : ""}
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "neighbors") {
      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Skriv nabotallene.</div>
          <div class="neighbors-grid ${slot.neighborCount === 1 ? "one-neighbor" : ""}">
            ${slot.items
              .map((item, idx) => {
                const entry = typeof item === "number" ? { nums: [item - 1, item, item + 1], givenIndex: 1 } : item;
                const boxes = entry.nums
                  .map((num, bIdx) => {
                    if (bIdx === entry.givenIndex) {
                      return `<span class="neighbor-box given editable-num" contenteditable="true" inputmode="numeric" data-nb-idx="${idx}" data-nb-pos="${bIdx}">${num}</span>`;
                    }
                    return `<span class="neighbor-box ${showAnswers ? "answer-filled" : ""}">${showAnswers ? num : ""}</span>`;
                  })
                  .join("");
                return `<div class="neighbor-group">${boxes}</div>`;
              })
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "number_line") {
      const mode = slot.nlMode || "write_num";
      const labelMode = slot.nlLabels || "ends";
      const defaultTitle =
        mode === "draw_line"
          ? "Tegn strek fra tallene til riktig sted på tallinjen."
          : "Skriv riktige tall i rutene over tallinjen.";

      const linesHtml = (slot.items || [])
        .map((line, lineIdx) => {
          const markerId = `nl-arrow-${lineIdx}-${Math.random().toString(36).slice(2, 6)}`;
          let ticksSvg = "";
          for (let i = 0; i <= line.totalSteps; i++) {
            const x = (i / line.totalSteps) * 600;
            const val = line.start + i * line.step;
            const isEnd = i === 0 || i === line.totalSteps;
            const isMajor = isEnd || i % 10 === 0 || (line.totalSteps <= 20 && i % 5 === 0);
            const y1 = isMajor ? 27 : 30;
            const y2 = isMajor ? 41 : 38;
            const strokeW = isEnd ? 2.4 : isMajor ? 1.8 : 1.2;

            let showLabel = false;
            if (labelMode === "all") showLabel = true;
            else if (labelMode === "every5" && (isEnd || i % 5 === 0)) showLabel = true;
            else if (labelMode === "every10" && (isEnd || i % 10 === 0)) showLabel = true;
            else if (labelMode === "ends" && isEnd) showLabel = true;

            ticksSvg += `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#000" stroke-width="${strokeW}" />`;
            if (showLabel) {
              ticksSvg += `<text x="${x}" y="58" text-anchor="middle" class="nl-tick-label">${val}</text>`;
            }
          }

          // Sorter fra venstre mot høyre og dytt boksene litt fra hverandre hvis de står for tett
          const sortedTargets = [...line.targets]
            .sort((a, b) => a.tickPct - b.tickPct)
            .map((t) => ({ ...t }));

          if (mode === "write_num" && sortedTargets.length > 1) {
            const minGap = 11.5;
            for (let i = 1; i < sortedTargets.length; i++) {
              if (sortedTargets[i].boxPct - sortedTargets[i - 1].boxPct < minGap) {
                sortedTargets[i].boxPct = sortedTargets[i - 1].boxPct + minGap;
              }
            }
            const overflow = sortedTargets[sortedTargets.length - 1].boxPct - 100;
            if (overflow > 0) {
              sortedTargets[sortedTargets.length - 1].boxPct = 100;
              for (let i = sortedTargets.length - 2; i >= 0; i--) {
                if (sortedTargets[i + 1].boxPct - sortedTargets[i].boxPct < minGap) {
                  sortedTargets[i].boxPct = Math.max(0, sortedTargets[i + 1].boxPct - minGap);
                }
              }
            }
          }

          const boxesHtml = sortedTargets
            .map((t) => {
              const showNum = mode === "draw_line" || showAnswers;
              const isAnswer = mode === "write_num" && showAnswers;
              return `
                <div class="nl-box ${isAnswer ? "answer-filled" : ""}" style="left: ${t.boxPct}%;">
                  ${showNum ? t.value : ""}
                </div>
              `;
            })
            .join("");

          const connectorsSvg = sortedTargets
            .map((t) => {
              const x1 = (t.boxPct / 100) * 600;
              const x2 = (t.tickPct / 100) * 600;
              if (mode === "write_num") {
                return `<line x1="${x1}" y1="-3" x2="${x2}" y2="25" stroke="#000" stroke-width="1.6" marker-end="url(#${markerId})" />`;
              }
              if (mode === "draw_line" && showAnswers) {
                return `<line x1="${x1}" y1="-3" x2="${x2}" y2="31" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3" />`;
              }
              return "";
            })
            .join("");

          return `
            <div class="nl-item">
              <div class="nl-boxes-layer">${boxesHtml}</div>
              <svg class="nl-svg" viewBox="0 0 600 66">
                <defs>
                  <marker id="${markerId}" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto">
                    <path d="M0,0.6 L5.2,3 L0,5.4 Z" fill="#000" />
                  </marker>
                </defs>
                ${connectorsSvg}
                <line x1="0" y1="34" x2="600" y2="34" stroke="#000" stroke-width="2.2" />
                ${ticksSvg}
              </svg>
            </div>
          `;
        })
        .join("");

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">${defaultTitle}</div>
          <div class="nl-list">${linesHtml}</div>
        </div>
      `;
    }

    if (slot.type === "equations") {
      const renderPart = (val, isBlank, eqIdx, partKey) => {
        if (!isBlank) return edNum(val, `data-eq-idx="${eqIdx}" data-eq-part="${partKey}"`);
        return `<span class="blank-box ${showAnswers ? "has-answer" : ""}">${showAnswers ? val : ""}</span>`;
      };

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Regn ut.</div>
          <div class="math-grid-2col">
            ${slot.items
              .map((eq, idx) => {
                const p0 = renderPart(eq.a, eq.blankPos === 0, idx, "a");
                const p1 = renderPart(eq.b, eq.blankPos === 1, idx, "b");
                const p2 = renderPart(eq.c, eq.blankPos === 2, idx, "c");
                const p3 = renderPart(eq.d, eq.blankPos === 3, idx, "d");
                return `<div class="math-item">${p0} ${eq.leftOp} ${p1} = ${p2} ${eq.rightOp} ${p3}</div>`;
              })
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "sequences") {
      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Sett inn tall i tallrekkene.</div>
          ${slot.items
            .map((seq, rIdx) => {
              const defaultGiven = seq.length >= 7 ? [0, 2, 5] : [0, 2];
              const given = Array.isArray(slot.givenMap?.[rIdx]) ? slot.givenMap[rIdx] : defaultGiven;
              return `<div class="number-sequence">${seq
                .map((num, idx) => {
                  const isGiven = given.includes(idx);
                  if (isGiven) {
                    return `<div class="seq-cell editable-num" contenteditable="true" inputmode="numeric">${num}</div>`;
                  }
                  if (showAnswers) {
                    return `<div class="seq-cell answer-filled">${num}</div>`;
                  }
                  return `<div class="seq-cell editable-num" contenteditable="true" inputmode="numeric"></div>`;
                })
                .join("")}</div>`;
            })
            .join("")}
        </div>
      `;
    }

if (slot.type === "number_words") {
      const tokenMap = {
        null: 0, en: 1, ett: 1, to: 2, tre: 3, fire: 4, fem: 5, seks: 6, sju: 7, syv: 7, åtte: 8, ni: 9,
        ti: 10, elleve: 11, tolv: 12, tretten: 13, fjorten: 14, femten: 15, seksten: 16, sytten: 17, atten: 18, nitten: 19,
        tjue: 20, tretti: 30, førti: 40, femti: 50, seksti: 60, sytti: 70, åtti: 80, nitti: 90
      };

      const parseSubChunk = (chunk) => {
        let total = 0;
        let cur = 0;
        const tokens = chunk.replace(/\bog\b/g, " ").trim().split(/\s+/).filter(Boolean);
        for (const tok of tokens) {
          if (tok === "hundre") {
            total += (cur || 1) * 100;
            cur = 0;
          } else if (tokenMap[tok] !== undefined) {
            cur += tokenMap[tok];
          } else {
            let matched = false;
            for (const [tWord, tVal] of Object.entries(tokenMap)) {
              if (tVal >= 20 && tok.startsWith(tWord)) {
                const rest = tok.slice(tWord.length);
                if (tokenMap[rest] !== undefined) {
                  cur += tVal + tokenMap[rest];
                  matched = true;
                  break;
                }
              }
            }
            if (!matched) return null;
          }
        }
        return total + cur;
      };

      const parseWord = (w) => {
        const clean = String(w).toLowerCase().trim();
        if (/^\d+$/.test(clean)) return Number(clean);
        const tusenParts = clean.split(/\btusen\b/);
        if (tusenParts.length === 2) {
          const left = tusenParts[0].trim() ? parseSubChunk(tusenParts[0]) : 1;
          const right = tusenParts[1].trim() ? parseSubChunk(tusenParts[1]) : 0;
          if (left === null || right === null) return "";
          return left * 1000 + right;
        }
        const res = parseSubChunk(clean);
        return res === null ? "" : res;
      };

      const maxLen = slot.items.reduce((m, w) => Math.max(m, String(w).length), 0);
      let cols = 3;
      if (maxLen > 24 || (maxLen > 18 && (activeSize === "large" || activeSize === "xlarge"))) {
        cols = 1;
      } else if (maxLen > 12 || activeSize === "xlarge") {
        cols = 2;
      }

      const wideAnswer = Number(slot.maxNum || 0) >= 1000 || maxLen > 16;

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Skriv tallet.</div>
          <div class="number-words-grid cols-${cols}">
            ${slot.items
              .map((ord, idx) => {
                const val = showAnswers ? parseWord(ord) : "";
                return `<div class="math-item"><span class="word-label editable-num" contenteditable="true" data-nw-idx="${idx}">${ord}</span> <span>=</span> <span class="blank-box ${wideAnswer ? "wide-blank" : ""} ${showAnswers ? "has-answer" : ""}">${val}</span></div>`;
              })
              .join("")}
          </div>
        </div>
      `;
    }

if (slot.type === "even_odd") {
      const wantOdd = slot.target === "odd";
      const label = wantOdd ? "oddetallene" : "partallene";
      const isBox = slot.layout === "box";

      if (isBox) {
        const count = slot.items.length;
        const cols = count <= 4 ? 2 : count <= 6 ? 3 : count <= 8 ? 4 : 5;
        const rows = Math.max(1, Math.ceil(count / cols));
        const preset = (slot.scatterPreset || 0) % 3;

        return `
          <div class="sheet-section${taskSizeClass}">
            <div class="section-title" contenteditable="true">Sett ring rundt alle ${label}.</div>
            <div class="number-cloud-box">${slot.items
              .map((n, i) => {
                const isMatch = wantOdd ? Number(n) % 2 !== 0 : Number(n) % 2 === 0;
                const col = i % cols;
                const row = Math.floor(i / cols);

                const padX = 11;
                const padY = rows === 1 ? 50 : 24;
                const cellW = (100 - padX * 2) / cols;
                const cellH = rows === 1 ? 0 : (100 - padY * 2) / (rows - 1);

                const baseX = padX + cellW * (col + 0.5);
                const baseY = rows === 1 ? 50 : padY + cellH * row;

                let offsetX = 0;
                let offsetY = 0;
                let rot = 0;

                if (preset === 0) {
                  // Mønster 0: Myk bølgeform gjennom boksen
                  offsetX = Math.sin(i * 1.4) * (cellW * 0.16);
                  offsetY = Math.cos(col * 1.3 + row) * (rows === 1 ? 16 : cellH * 0.18);
                  rot = ((i % 3) - 1) * 5;
                } else if (preset === 1) {
                  // Mønster 1: Sikk-sakk / diagonal forskyvning
                  offsetX = (row % 2 === 0 ? -1 : 1) * (cellW * 0.18);
                  offsetY = (col % 2 === 0 ? -1 : 1) * (rows === 1 ? 18 : cellH * 0.19);
                  rot = (col % 2 === 0 ? -6 : 6);
                } else {
                  // Mønster 2: Klassisk tallsky (spredt og forskjøvet)
                  offsetX = (((i * 41 + 7) % 11) - 5) * (cellW * 0.045);
                  offsetY = (((i * 29 + 3) % 11) - 5) * (rows === 1 ? 3.5 : cellH * 0.042);
                  rot = (((i * 23 + 5) % 15) - 7);
                }

                const x = Math.max(8, Math.min(92, baseX + offsetX)).toFixed(1);
                const y = Math.max(17, Math.min(83, baseY + offsetY)).toFixed(1);

                return `<div class="cloud-scatter-item editable-num ${showAnswers && isMatch ? "even-odd-match" : ""}" style="left:${x}%; top:${y}%; --rot:${rot}deg;" contenteditable="true" inputmode="numeric" data-eo-idx="${i}">${n}</div>`;
              })
              .join("")}</div>
          </div>
        `;
      }

      return `
        <div class="sheet-section${taskSizeClass}">
          <div class="section-title" contenteditable="true">Sett ring rundt alle ${label}.</div>
          <div class="number-cloud">${slot.items
            .map((n, i) => {
              const isMatch = wantOdd ? Number(n) % 2 !== 0 : Number(n) % 2 === 0;
              return `<div class="editable-num ${showAnswers && isMatch ? "even-odd-match" : ""}" contenteditable="true" inputmode="numeric" data-eo-idx="${i}">${n}</div>`;
            })
            .join("")}</div>
        </div>
      `;
    }
    return "";
  }

  function renderMathContent() {
    migrateLegacyMathSlots(currentTest);
    return currentTest.mathSlots.map((slot) => renderMathSlotHTML(slot)).join("");
  }


const TASK_LABELS = {
    oveord: "Øveord",
    ordkjeder: "Ordkjeder",
    ordkjeder_ruter: "Ordkjeder - ruter",
    les_forsta: "Les og forstå",
    les_skriv: "Les og skriv",
    les_los: "Les og løs",
    forsta_ord: "Å forstå ord"
  };

  function renderSizeOptions(selectedVal) {
    return `
      <option value="small" ${selectedVal === "small" ? "selected" : ""}>Liten</option>
      <option value="medium" ${selectedVal === "medium" ? "selected" : ""}>Middels</option>
      <option value="large" ${selectedVal === "large" ? "selected" : ""}>Stor</option>
      <option value="xlarge" ${selectedVal === "xlarge" ? "selected" : ""}>Ekstra stor</option>
    `;
  }

  function renderFontOptions(selectedVal) {
    return `
      <option value="trykkskrift" ${selectedVal === "trykkskrift" ? "selected" : ""}>Trykkskrift</option>
      <option value="stavskrift" ${selectedVal === "stavskrift" ? "selected" : ""}>Stavskrift</option>
      <option value="comic" ${selectedVal === "comic" ? "selected" : ""}>Skole-løkkeskrift (Comic)</option>
      <option value="arial" ${selectedVal === "arial" ? "selected" : ""}>Enkel boktrykk (Arial)</option>
      <option value="verdana" ${selectedVal === "verdana" ? "selected" : ""}>Bred og tydelig (Verdana)</option>
    `;
  }

  // Åpner riktig seksjon i venstremenyen (2 = Norsk, 3 = Matte) uten å lage evig loop
  function syncAccordionToPage(pageNum) {
    const targetAccordion = pageNum === 2 ? "3" : "2";
    document.querySelectorAll(".accordion-item").forEach((item) => {
      if (item.dataset.accordion === targetAccordion) {
        item.classList.remove("collapsed");
        item.querySelector(".accordion-icon").textContent = "▼";
      } else {
        item.classList.add("collapsed");
        item.querySelector(".accordion-icon").textContent = "▶";
      }
    });
  }


const SIZE_ORDER = ["small", "medium", "large", "xlarge"];

  function isPage1Overflowing() {
    const page1 = sheetContainer.querySelector('.a4-page[data-page="1"]');
    if (!page1) return false;
    const inner = page1.firstElementChild;
    const style = window.getComputedStyle(page1);
    const availableHeight = page1.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    return inner.scrollHeight > availableHeight + 1;
  }

  function enforcePage1Fit(preferredTarget) {
    // 1. Hvis brukeren nettopp økte en konkret innstilling og det ble for trangt, skaler den ned først
    while (isPage1Overflowing() && preferredTarget) {
      if (preferredTarget.type === "slot") {
        const slot = currentTest.slots[preferredTarget.index];
        const idx = SIZE_ORDER.indexOf(slot.fontSize || "medium");
        if (idx > 0) {
          slot.fontSize = SIZE_ORDER[idx - 1];
          renderSheetBodyOnly();
        } else {
          break;
        }
      } else if (preferredTarget.type === "image") {
        const lesSlot = currentTest.slots.find((s) => s.type === "les_forsta");
        if (!lesSlot) break;
        const idx = SIZE_ORDER.indexOf(lesSlot.imageSize || "medium");
        if (idx > 0) {
          lesSlot.imageSize = SIZE_ORDER[idx - 1];
          renderSheetBodyOnly();
        } else {
          break;
        }
      } else {
        break;
      }
    }

    // 2. Hvis siden fortsatt er full (f.eks. fordi antall øveord/ordkjeder ble økt til 10), skaler ned stegvis
    let guard = 0;
    while (isPage1Overflowing() && guard < 20) {
      guard++;
      let reduced = false;

      // Finn den oppgaven som har størst skrift akkurat nå og senk den ett steg
      let maxIdx = 0;
      let targetSlot = null;
      currentTest.slots.forEach((slot) => {
        const idx = SIZE_ORDER.indexOf(slot.fontSize || "medium");
        if (idx > maxIdx) {
          maxIdx = idx;
          targetSlot = slot;
        }
      });

      if (targetSlot && maxIdx > 0) {
        targetSlot.fontSize = SIZE_ORDER[maxIdx - 1];
        reduced = true;
      } else {
        // Hvis alle oppgaver allerede er "Liten", senk bildestørrelsen i Les og forstå
        const lesSlot = currentTest.slots.find((s) => s.type === "les_forsta");
        const imgIdx = lesSlot ? SIZE_ORDER.indexOf(lesSlot.imageSize || "medium") : 0;
        if (lesSlot && imgIdx > 0) {
          lesSlot.imageSize = SIZE_ORDER[imgIdx - 1];
          reduced = true;
        }
      }

      if (!reduced) break;
      renderSheetBodyOnly();
    }

    updateAllowedToolbarOptions();
  }

function updateAllowedToolbarOptions() {
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;

    // Test hvert størrelsesvalg per oppgave på Side 1 og grå ut de som sprenger A4-siden
    sidebar.querySelectorAll("[data-tb-slot-size]").forEach((sel) => {
      const slotIdx = Number(sel.dataset.tbSlotSize);
      const slot = currentTest.slots[slotIdx];
      if (!slot) return;
      const originalSize = slot.fontSize || "medium";
      sel.value = originalSize;

      Array.from(sel.options).forEach((opt) => {
        if (opt.value === originalSize) {
          opt.disabled = false;
          return;
        }
        slot.fontSize = opt.value;
        renderSheetBodyOnly();
        opt.disabled = isPage1Overflowing();
      });

      slot.fontSize = originalSize;
    });

    // Test bildestørrelse for Les og forstå
    const imgSizeEl = sidebar.querySelector("[data-tb-les-img-size]");
    const lesSlot = currentTest.slots.find((s) => s.type === "les_forsta");
    if (imgSizeEl && lesSlot) {
      const originalImgSize = lesSlot.imageSize || "medium";
      imgSizeEl.value = originalImgSize;

      Array.from(imgSizeEl.options).forEach((opt) => {
        if (opt.value === originalImgSize) {
          opt.disabled = false;
          return;
        }
        lesSlot.imageSize = opt.value;
        renderSheetBodyOnly();
        opt.disabled = isPage1Overflowing();
      });

      lesSlot.imageSize = originalImgSize;
    }

    renderSheetBodyOnly();
  }

function renderTopToolbar() {
    if (!topToolbar) return;

    const colorSelectHTML = `
      <label class="toolbar-field">Farge:
        <select id="tb-theme-color">
          <option value="mono" ${!currentTest.themeColor || currentTest.themeColor === "mono" ? "selected" : ""}>Svart / Hvit</option>
          <option value="blue" ${currentTest.themeColor === "blue" ? "selected" : ""}>Blå</option>
          <option value="green" ${currentTest.themeColor === "green" ? "selected" : ""}>Grønn</option>
          <option value="orange" ${currentTest.themeColor === "orange" ? "selected" : ""}>Oransje</option>
          <option value="red" ${currentTest.themeColor === "red" ? "selected" : ""}>Rød</option>
          <option value="purple" ${currentTest.themeColor === "purple" ? "selected" : ""}>Lilla</option>
        </select>
      </label>
    `;

    const borderSelectHTML = `
      <label class="toolbar-field">Ramme:
        <select id="tb-page-border">
          <option value="none" ${!currentTest.pageBorder || currentTest.pageBorder === "none" ? "selected" : ""}>Ingen</option>
          <option value="simple" ${currentTest.pageBorder === "simple" ? "selected" : ""}>Enkel linje</option>
          <option value="double" ${currentTest.pageBorder === "double" ? "selected" : ""}>Dobbel linje</option>
          <option value="dashed" ${currentTest.pageBorder === "dashed" ? "selected" : ""}>Stiplet</option>
          <option value="rounded" ${currentTest.pageBorder === "rounded" ? "selected" : ""}>Avrundet</option>
        </select>
      </label>
    `;

    const footerSelectHTML = `
      <label class="toolbar-field">Bunntekst:
        <select id="tb-footer-style">
          <option value="standard" ${!currentTest.footerStyle || currentTest.footerStyle === "standard" ? "selected" : ""}>Standard (Sett:)</option>
          <option value="self_eval" ${currentTest.footerStyle === "self_eval" ? "selected" : ""}>Egenvurdering (Smilefjes)</option>
          <option value="star" ${currentTest.footerStyle === "star" ? "selected" : ""}>Stjerne til fargelegging</option>
          <option value="sticker" ${currentTest.footerStyle === "sticker" ? "selected" : ""}>Klistremerke / Stempel</option>
          <option value="none" ${currentTest.footerStyle === "none" ? "selected" : ""}>Ingen (tom)</option>
        </select>
      </label>
    `;

    const answerBtnHTML = `
      <button type="button" id="btn-toggle-answers" class="btn btn-secondary ${showAnswers ? "active" : ""}">
        ${showAnswers ? "👁️ Skjul fasit" : "👁️ Vis fasit"}
      </button>
    `;

    if (activePage === 2 && currentTest.showPage2) {
      topToolbar.innerHTML = `
        <div class="toolbar-group">
          <span class="toolbar-badge math-badge">Side 2: Matematikk</span>
          <label class="toolbar-field">Skrift:
            <select id="tb-math-font">${renderFontOptions(currentTest.mathFont || "trykkskrift")}</select>
          </label>
          ${colorSelectHTML}
          ${borderSelectHTML}
          ${footerSelectHTML}
          ${answerBtnHTML}
        </div>
      `;

      document.getElementById("tb-math-font").addEventListener("change", (e) => {
        currentTest.mathFont = e.target.value;
        renderSheet();
      });
    } else {
      activePage = 1;
      topToolbar.innerHTML = `
        <div class="toolbar-group">
          <span class="toolbar-badge">Side 1: Norsk</span>
          <label class="toolbar-field">Skrift:
            <select id="tb-norsk-font">${renderFontOptions(currentTest.font || "trykkskrift")}</select>
          </label>
          ${colorSelectHTML}
          ${borderSelectHTML}
          ${footerSelectHTML}
          ${answerBtnHTML}
        </div>
      `;

      document.getElementById("tb-norsk-font").addEventListener("change", (e) => {
        currentTest.font = e.target.value;
        renderSheet();
      });
    }

    document.getElementById("tb-theme-color").addEventListener("change", (e) => {
      currentTest.themeColor = e.target.value;
      renderSheet();
    });

    document.getElementById("tb-page-border").addEventListener("change", (e) => {
      currentTest.pageBorder = e.target.value;
      renderSheet();
    });

    document.getElementById("tb-footer-style").addEventListener("change", (e) => {
      currentTest.footerStyle = e.target.value;
      renderSheet();
    });

    document.getElementById("btn-toggle-answers").addEventListener("click", () => {
      showAnswers = !showAnswers;
      renderTopToolbar();
      renderSheet();
    });
  }

function renderWelcomeScreen() {
    if (topToolbar) topToolbar.innerHTML = "";
    const selectedGrade = gradeSelect?.value;
    const gradeLabel = selectedGrade
      ? (window.TRINN_DATA?.[selectedGrade]?.navn || `${selectedGrade}. trinn`)
      : "";

    const subtitleHTML = !selectedGrade
      ? `Start med å velge <strong>trinn</strong> i menyen til venstre for å åpne eller lage en prøve.`
      : `<strong>${gradeLabel}</strong> er valgt. Åpne en prøve fra databasen i menyen til venstre, eller klikk på <strong>«Ny prøve»</strong> for å komme i gang.`;

    sheetContainer.innerHTML = `
      <div class="welcome-screen" style="display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:78vh; width:100%; text-align:center; color:#475569; padding:32px;">
        <img src="bilder/startside.png" alt="Ukesluttprøver" style="max-width:340px; width:100%; height:auto; margin-bottom:20px; border-radius:12px;" />
        <h2 style="margin:0 0 8px 0; font-size:1.35rem; color:#1e293b;">Velkommen til ukesluttprøver</h2>
        <p style="margin:0; font-size:0.95rem; max-width:400px; line-height:1.5;">${subtitleHTML}</p>
      </div>
    `;
  }

// --- TEGN HELE ARKET OG KOBLE REDIGERING TIL STATE ---
function renderSheetBodyOnly() {
    const slotsHTML = currentTest.slots.map((slot, idx) => renderSlotHTML(slot, idx)).join("");
    const hasNorskTasks = currentTest.slots.some((s) => s && s.type && s.type !== "none");
    const themeClass = `theme-${currentTest.themeColor || "mono"}`;
    const borderClass = `border-${currentTest.pageBorder || "none"}`;
    const page1Classes = `a4-page fit-one-page ${themeClass} ${borderClass} font-${currentTest.font || "trykkskrift"} size-${currentTest.fontSize || "medium"}`;
    const page2Classes = `a4-page ${themeClass} ${borderClass} font-${currentTest.mathFont || currentTest.font || "trykkskrift"} size-${currentTest.mathFontSize || currentTest.fontSize || "medium"}`;
    const watermarkHTML = `<div class="page-watermark"><img src="bilder/logo.png" alt=""><span>Ukeslutt - Hånes skole</span></div>`;

    const sheetHeaderHTML = `
      <div class="sheet-header">
        <div class="sheet-title-block">
          <span class="sheet-main-title" contenteditable="true">Ukeslutt</span>
          <span class="sheet-week-pill">Uke <span contenteditable="true">${currentTest.uke}</span></span>
        </div>
        <div class="header-field">
          ${showAnswers
            ? `<span class="fasit-badge">FASIT</span>`
            : `<span>Navn:</span><span class="line-fill" contenteditable="true"></span>`}
        </div>
      </div>
    `;

    let html = "";
    const showPage1 = hasNorskTasks || !currentTest.showPage2;

    if (showPage1) {
      html += `
        <div class="${page1Classes}" data-page="1">
          <div class="page1-inner">
            ${sheetHeaderHTML}
            <div class="slots-container">
              ${slotsHTML}
            </div>
          </div>
          ${watermarkHTML}
        </div>
      `;
    }

    if (currentTest.showPage2) {
      const mathHeaderHTML = !showPage1
        ? sheetHeaderHTML
        : (showAnswers ? `<div class="math-fasit-header"><span class="fasit-badge">FASIT</span></div>` : "");

      html += `
        <div class="${page2Classes}" data-page="2">
          ${mathHeaderHTML}
          <div class="math-slots-container">${renderMathContent()}</div>
          ${renderFooterHTML(currentTest.footerStyle)}
          ${watermarkHTML}
        </div>
      `;
    }

    sheetContainer.innerHTML = html;
    adjustTaskSpacing();
  }

function adjustTaskSpacing() {
    const MIN_GAP = 16;
    const MAX_GAP = 105; // Maks avstand mellom oppgavene når arket har god plass

    // Side 1: Norsk
    const page1 = sheetContainer.querySelector('.a4-page[data-page="1"]');
    const slotsContainer = page1?.querySelector(".slots-container");
    if (page1 && slotsContainer) {
      slotsContainer.style.gap = `${MIN_GAP}px`;
      const visibleCount = slotsContainer.children.length;
      if (visibleCount > 1) {
        const gapsCount = visibleCount - 1;
        const p1Style = window.getComputedStyle(page1);
        const header = page1.querySelector(".sheet-header");
        const headerH = header ? header.offsetHeight + parseFloat(window.getComputedStyle(header).marginBottom) : 0;
        const available = page1.clientHeight - parseFloat(p1Style.paddingTop) - parseFloat(p1Style.paddingBottom) - headerH;
        const tasksH = Array.from(slotsContainer.children).reduce((sum, el) => sum + el.offsetHeight, 0) + MIN_GAP * gapsCount;
        const extraSpace = available - tasksH;
        if (extraSpace > 0) {
          const dynamicGap = Math.min(MAX_GAP, MIN_GAP + (extraSpace * 0.72) / gapsCount);
          slotsContainer.style.gap = `${Math.round(dynamicGap)}px`;
        }
      }
    }

    // Side 2 (eller eneste side): Matematikk
    const page2 = sheetContainer.querySelector('.a4-page[data-page="2"]');
    const mathContainer = page2?.querySelector(".math-slots-container");
    if (page2 && mathContainer) {
      mathContainer.style.gap = `${MIN_GAP}px`;
      const visibleMath = mathContainer.children.length;
      if (visibleMath > 1) {
        const gapsCount = visibleMath - 1;
        const p2Style = window.getComputedStyle(page2);
        const header = page2.querySelector(".sheet-header");
        const headerH = header ? header.offsetHeight + parseFloat(window.getComputedStyle(header).marginBottom) : 0;
        const footer = page2.querySelector(".sheet-footer");
        const footerH = footer ? footer.offsetHeight : 0;
        const available = page2.clientHeight - parseFloat(p2Style.paddingTop) - parseFloat(p2Style.paddingBottom) - headerH - footerH;
        const contentH = Array.from(mathContainer.children).reduce((sum, el) => sum + el.offsetHeight, 0) + MIN_GAP * gapsCount;
        const extraSpace = available - contentH;
        if (extraSpace > 0) {
          const dynamicGap = Math.min(MAX_GAP, MIN_GAP + (extraSpace * 0.72) / gapsCount);
          mathContainer.style.gap = `${Math.round(dynamicGap)}px`;
        }
      }
    }
  }

function renderFooterHTML(footerStyle = "standard") {
  const style = footerStyle || "standard";
  if (style === "none") return "";

  let widgetHTML = "";

  if (style === "self_eval") {
    widgetHTML = `
      <div class="footer-widget">
        <span class="footer-widget-label" contenteditable="true">Hvordan gikk det?</span>
        <div class="footer-faces" title="Fargelegg eller sett ring rundt">
          <svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><circle cx="11.5" cy="12.5" r="1.3" fill="#000"/><circle cx="20.5" cy="12.5" r="1.3" fill="#000"/><path d="M10.5 19.5 Q16 24.5 21.5 19.5" stroke-linecap="round"/></svg>
          <svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><circle cx="11.5" cy="12.5" r="1.3" fill="#000"/><circle cx="20.5" cy="12.5" r="1.3" fill="#000"/><line x1="11" y1="20.5" x2="21" y2="20.5" stroke-linecap="round"/></svg>
          <svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><circle cx="11.5" cy="12.5" r="1.3" fill="#000"/><circle cx="20.5" cy="12.5" r="1.3" fill="#000"/><path d="M10.5 22 Q16 17.5 21.5 22" stroke-linecap="round"/></svg>
        </div>
      </div>
    `;
  } else if (style === "star") {
    widgetHTML = `
      <div class="footer-star-box">
        <svg viewBox="0 0 36 36"><polygon points="18,3 22.6,12.4 33,13.9 25.5,21.2 27.3,31.5 18,26.6 8.7,31.5 10.5,21.2 3,13.9 13.4,12.4" stroke-linejoin="round"/></svg>
        <span class="footer-widget-label" contenteditable="true">Godt jobbet! Fargelegg stjernen.</span>
      </div>
    `;
  } else if (style === "sticker") {
    widgetHTML = `
      <div class="footer-sticker-box" contenteditable="true">Klistremerke / Stempel</div>
    `;
  }

  return `
    <div class="sheet-footer">
      <div class="sett-line">Sett: ________________________</div>
      ${widgetHTML}
    </div>
  `;
}

  function renderSheet(preferredTarget = null) {
    renderSheetBodyOnly();
    enforcePage1Fit(preferredTarget);
    adjustTaskSpacing();

    // Klikk på Side 1 eller Side 2 bytter aktiv topp-meny og venstremeny automatisk
    sheetContainer.querySelectorAll(".a4-page").forEach((pageEl) => {
      pageEl.addEventListener("click", () => {
        const clickedPage = Number(pageEl.dataset.page);
        if (clickedPage && clickedPage !== activePage) {
          activePage = clickedPage;
          renderTopToolbar();
          updateAllowedToolbarOptions();
          syncAccordionToPage(activePage);
        }
      });
    });

// Klikk på figur/bilde i Les og forstå -> åpne modal (mousedown fyrer før focusout/renderSheet)
    document.querySelectorAll(".les-visual-trigger").forEach((el) => {
      el.addEventListener("mousedown", (e) => {
        e.preventDefault();
        const slotIdx = Number(el.dataset.slot);
        const cardIdx = Number(el.dataset.card);
        if (document.activeElement && document.activeElement !== document.body) {
          document.activeElement.blur();
        }
        openSvgModal(slotIdx, cardIdx);
      });
    });


// Lagre direkte tekstredigering tilbake til currentTest (slik at databasen husker endringene!)
    sheetContainer.querySelectorAll("[data-bind]").forEach((el) => {
      if (el.dataset.bind === "ordkjede-rute" || el.dataset.bind === "ordkjede") return; // Håndteres i focusout

      el.addEventListener("blur", () => {
        const bind = el.dataset.bind;
        const slot = currentTest.slots[Number(el.dataset.slot)];
        const itemIdx = Number(el.dataset.item);
if (bind === "oveord-word") {
          if (!Array.isArray(slot.items)) slot.items = [];
          slot.items[itemIdx] = el.textContent.trim();
          renderSidebarSlots();
        }
        if (bind === "les-tekst") {
          slot.items[itemIdx].tekst = el.innerHTML;
          renderSheet(); // Kontroller at utvidet tekst fortsatt får plass på 1 side
        }
        if (bind === "cloze-raw") {
          slot.rawText = el.textContent.trim();
          renderSheet(); // Oppdater luker og ordbank umiddelbart
        }
        if (bind === "les-los-passage") {
          slot.passage = el.textContent.trim();
          renderSheet();
        }
        if (bind === "les-los-q") slot.questions[itemIdx] = el.textContent.replace(/^\d+\.\s*/, "").trim();
        if (bind === "vocab-word") slot.items[itemIdx].ord = el.textContent.trim();
        if (bind === "vocab-alt") slot.items[itemIdx].alternativer[Number(el.dataset.alt)] = el.textContent.trim();
      });
    });
  }


// Hjelpefunksjon: merk all tekst i et felt automatisk ved klikk/fokus
  function selectAllElementText(el) {
    requestAnimationFrame(() => {
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    });
  }


// Marker hele teksten automatisk når man klikker på et redigerbart tall/felt (overskriver ved skriving)
sheetContainer.addEventListener("focusin", (e) => {
    const el = e.target.closest('[contenteditable="true"]');
    if (!el) return;

    const bindType = el.dataset.bind;
    const slotIdx = el.dataset.slot;
    const itemIdx = el.dataset.item;

    // Vent ett tick slik at eventuell renderSheet() fra forrige felts focusout er ferdig først
    setTimeout(() => {
      const activeEl =
        bindType && slotIdx !== undefined && itemIdx !== undefined
          ? sheetContainer.querySelector(`[data-bind="${bindType}"][data-slot="${slotIdx}"][data-item="${itemIdx}"]`) || el
          : el;

      if (!activeEl.isConnected) return;

      if ((activeEl.dataset.bind === "ordkjede-rute" || activeEl.dataset.bind === "ordkjede") && activeEl.dataset.spaced) {
        activeEl.textContent = activeEl.dataset.spaced;
      }

      if (document.activeElement !== activeEl) {
        activeEl.focus({ preventScroll: true });
      }

      const range = document.createRange();
      range.selectNodeContents(activeEl);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }, 0);
  });


sheetContainer.addEventListener("keydown", (e) => {
    const confirmEl = e.target.closest('.editable-num, .unit-edit, .unit-blank, .clock-edit, .clock-digital-box, .wp-answer-blank, .dh-num-edit, .dh-blank, .sh-name-blank, .rnd-num-edit, .rnd-blank, [data-bind="ordkjede-rute"], [data-bind="ordkjede"]');
    if (!confirmEl) return;
    if (e.key === "Enter") {
      e.preventDefault();
      confirmEl.blur();
    }
  });

const getMathSlotFromEl = (node) => {
    const section = node.closest(".sheet-section");
    const mathContainer = section?.closest(".math-slots-container");
    if (!mathContainer) return null;
    const visibleMathSlots = currentTest.mathSlots.filter((s) => s && s.type !== "none");
    const slotIdx = Array.from(mathContainer.children).indexOf(section);
    return visibleMathSlots[slotIdx] || null;
  };

  // Lagre manuelle redigeringer på arket tilbake i datamodellen
  sheetContainer.addEventListener("focusout", (e) => {
    const el = e.target.closest('[contenteditable="true"]');
    if (!el) return;

    // 0a. Ordkjeder med ruter: lagre ordene delt på mellomrom og oppdater ruten + fasit
    if (el.dataset.bind === "ordkjede-rute") {
      const sIdx = Number(el.dataset.slot);
      const iIdx = Number(el.dataset.item);
      const slot = currentTest.slots[sIdx];
      if (slot && Array.isArray(slot.items)) {
        const words = el.textContent
          .trim()
          .split(/\s+/)
          .filter(Boolean);
        if (words.length > 0) {
          slot.items[iIdx] = words;
          slot.wordsPerChain = Math.min(5, Math.max(3, words.length));
        }
        renderSheet();
      }
      return;
    }

    // 0b. Vanlige ordkjeder (uten ruter): lagre ordene delt på mellomrom
    if (el.dataset.bind === "ordkjede") {
      const sIdx = Number(el.dataset.slot);
      const iIdx = Number(el.dataset.item);
      const slot = currentTest.slots[sIdx];
      if (slot && Array.isArray(slot.items)) {
        const words = el.textContent
          .replace(/\|/g, " ")
          .trim()
          .split(/\s+/)
          .filter(Boolean);
        if (words.length > 0) {
          slot.items[iIdx] = words;
          slot.wordsPerChain = Math.min(5, Math.max(3, words.length));
        }
        renderSheet();
      }
      return;
    }

    const parseDigits = (node, maxLen = 4) => {
      const clean = node.textContent.replace(/\D/g, "").slice(0, maxLen);
      return clean === "" ? null : Number(clean);
    };

    // 1. Tallrekker: beregn hele rekken ut fra de rutene som har synlige tall
    const seqRow = el.closest(".number-sequence");
    if (seqRow) {
      const section = seqRow.closest(".sheet-section");
      const slot = getMathSlotFromEl(seqRow);
      const rowIdx = Array.from(section.querySelectorAll(".number-sequence")).indexOf(seqRow);

      if (slot && slot.items[rowIdx]) {
        const seq = slot.items[rowIdx];
        const defaultGiven = seq.length >= 7 ? [0, 2, 5] : [0, 2];
        if (!slot.givenMap) slot.givenMap = {};

        const cells = Array.from(seqRow.children);
        const visibleIndices = [];
        cells.forEach((c, idx) => {
          if (!c.classList.contains("answer-filled") && c.textContent.trim() !== "") {
            const val = parseDigits(c, 4);
            if (val !== null) {
              seq[idx] = val;
              visibleIndices.push(idx);
            }
          }
        });

        slot.givenMap[rowIdx] = visibleIndices.length > 0 ? visibleIndices : defaultGiven;

        if (visibleIndices.length >= 2) {
          const i1 = visibleIndices[0];
          const i2 = visibleIndices[1];
          const diff = (seq[i2] - seq[i1]) / (i2 - i1);
          if (Number.isInteger(diff) && diff !== 0) {
            slot.items[rowIdx] = seq.map((_, i) => seq[i1] + diff * (i - i1));
          }
        }
        renderSheet();
      }
      return;
    }

    // 2. Oppstilt addisjon/subtraksjon
    const vEdit = el.closest(".v-num-edit");
    if (vEdit) {
      const problemEl = vEdit.closest(".vertical-problem");
      const section = problemEl?.closest(".sheet-section");
      const slot = getMathSlotFromEl(problemEl);
      const probIdx = Array.from(section.querySelectorAll(".vertical-problem")).indexOf(problemEl);
      const part = vEdit.dataset.vpart;
      const val = parseDigits(vEdit, 3);

      if (slot && slot.items[probIdx] && (part === "a" || part === "b")) {
        if (val !== null) slot.items[probIdx][part] = val;
        renderSheet();
      }
      return;
    }

    // 3. Tiere og enere
    if (el.dataset.pvIdx !== undefined) {
      const slot = getMathSlotFromEl(el);
      const idx = Number(el.dataset.pvIdx);
      const part = el.dataset.pvPart;
      const val = parseDigits(el, 3);
      if (slot && slot.items[idx] && val !== null) {
        const item = slot.items[idx];
        if (part === "total") {
          item.total = val;
          item.ones = val % 10;
          item.tens = val - item.ones;
        } else if (part === "ones") {
          item.ones = val;
          item.total = item.tens + item.ones;
        } else if (part === "tens") {
          item.tens = val;
          item.total = item.tens + item.ones;
        }
      }
      renderSheet();
      return;
    }

    // 4. Addisjon / subtraksjon på linje
    if (el.dataset.hpart) {
      const itemEl = el.closest("[data-horiz-idx]");
      const slot = getMathSlotFromEl(el);
      const idx = Number(itemEl?.dataset.horizIdx);
      const val = parseDigits(el, 4);
      if (slot && slot.items[idx] !== undefined && val !== null) {
        const m = String(slot.items[idx]).match(/(\d+)\s*([+-])\s*(\d+)/);
        if (m) {
          const a = el.dataset.hpart === "a" ? val : Number(m[1]);
          const b = el.dataset.hpart === "b" ? val : Number(m[3]);
          slot.items[idx] = `${a} ${m[2]} ${b} =`;
        }
      }
      renderSheet();
      return;
    }

    // 5. Nabotall
    if (el.dataset.nbIdx !== undefined) {
      const slot = getMathSlotFromEl(el);
      const idx = Number(el.dataset.nbIdx);
      const pos = Number(el.dataset.nbPos);
      const val = parseDigits(el, 4);
      if (slot && slot.items[idx] && val !== null) {
        const entry = typeof slot.items[idx] === "number"
          ? { nums: [slot.items[idx] - 1, slot.items[idx], slot.items[idx] + 1], givenIndex: 1 }
          : slot.items[idx];
        const start = val - pos;
        entry.nums = entry.nums.map((_, i) => start + i);
        slot.items[idx] = entry;
      }
      renderSheet();
      return;
    }

    // 6. Likninger (Regn ut)
    if (el.dataset.eqIdx !== undefined) {
      const slot = getMathSlotFromEl(el);
      const idx = Number(el.dataset.eqIdx);
      const part = el.dataset.eqPart;
      const val = parseDigits(el, 3);
      if (slot && slot.items[idx] && ["a", "b", "c", "d"].includes(part) && val !== null) {
        slot.items[idx][part] = val;
      }
      renderSheet();
      return;
    }

    // 7. Partall og oddetall
    if (el.dataset.eoIdx !== undefined) {
      const slot = getMathSlotFromEl(el);
      const idx = Number(el.dataset.eoIdx);
      const val = parseDigits(el, 5);
      if (slot && slot.items[idx] !== undefined && val !== null) {
        slot.items[idx] = val;
      }
      renderSheet();
      return;
    }

    // 8. Tallord til tall: gjør siffer om til norsk tallord ved redigering på arket
    if (el.dataset.nwIdx !== undefined) {
      const slot = getMathSlotFromEl(el);
      const idx = Number(el.dataset.nwIdx);
      const raw = el.textContent.replace(/=/g, "").trim();

      if (slot && slot.items[idx] !== undefined && raw !== "") {
        const digitsOnly = raw.replace(/\s+/g, "");
        if (/^\d+$/.test(digitsOnly)) {
          const num = Math.min(999999, Math.max(0, Number(digitsOnly)));
          const ones = ["null", "en", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni"];
          const teens = ["ti", "elleve", "tolv", "tretten", "fjorten", "femten", "seksten", "sytten", "atten", "nitten"];
          const tens = ["", "", "tjue", "tretti", "førti", "femti", "seksti", "sytti", "åtti", "nitti"];

          const sub1000 = (n, useEtt = false) => {
            if (n === 0) return "";
            const h = Math.floor(n / 100);
            const r = n % 100;
            const p = [];
            if (h === 1) p.push("ett hundre");
            else if (h > 1) p.push(`${ones[h]} hundre`);
            if (r > 0) {
              if (h > 0) p.push("og");
              if (r === 1 && useEtt) p.push("ett");
              else if (r < 10) p.push(ones[r]);
              else if (r < 20) p.push(teens[r - 10]);
              else {
                const t = Math.floor(r / 10);
                const o = r % 10;
                p.push(o === 0 ? tens[t] : `${tens[t]}${ones[o]}`);
              }
            }
            return p.join(" ");
          };

          const toWords = (n) => {
            if (n === 0) return "null";
            const th = Math.floor(n / 1000);
            const rem = n % 1000;
            const p = [];
            if (th === 1) p.push("ett tusen");
            else if (th > 1) p.push(`${sub1000(th, true)} tusen`);
            if (rem > 0) {
              if (th > 0 && rem < 100) p.push("og");
              p.push(sub1000(rem, false));
            }
            return p.join(" ");
          };

          slot.items[idx] = toWords(num);
        } else {
          slot.items[idx] = raw;
        }
      }
      renderSheet();
      return;
    }

    // 9. Gjentatt addisjon
    if (el.dataset.repIdx !== undefined) {
      const slot = getMathSlotFromEl(el);
      const idx = Number(el.dataset.repIdx);
      const val = parseDigits(el, 3);
      if (slot && slot.items[idx] && val !== null) {
        slot.items[idx].num = val;
      }
      renderSheet();
      return;
    }

    // 10. Multiplikasjon
    if (el.dataset.multIdx !== undefined) {
      const slot = getMathSlotFromEl(el);
      const idx = Number(el.dataset.multIdx);
      const part = el.dataset.multPart;
      const val = parseDigits(el, 4);
      if (slot && slot.items[idx] && val !== null) {
        const item = slot.items[idx];
        if (part === "a") {
          item.a = val;
        } else if (part === "b") {
          item.b = val;
        } else if (part === "c") {
          if (item.blankPos === 0 && item.b !== 0) {
            item.a = Math.round(val / item.b);
          } else if (item.blankPos === 1 && item.a !== 0) {
            item.b = Math.round(val / item.a);
          }
        }
      }
      renderSheet();
      return;
    }

    // 11. Målenheter
    if (el.dataset.unitField) {
      const row = el.closest(".unit-row");
      const slot = getMathSlotFromEl(el);
      const itemIdx = Number(row?.dataset.unitIdx);
      const item = slot?.items?.[itemIdx];
      const field = el.dataset.unitField;
      const rawText = el.textContent.trim();

      const UNIT_FACTORS = {
        mm: 1, cm: 10, dm: 100, m: 1000, km: 1000000, mil: 10000000,
        g: 1, hg: 100, kg: 1000, tonn: 1000000,
        sekunder: 1, sek: 1, s: 1,
        minutter: 60, min: 60,
        timer: 3600, time: 3600, t: 3600, h: 3600,
        døgn: 86400, dager: 86400, dag: 86400,
        uker: 604800, uke: 604800,
        mnd: 2592000, måneder: 2592000,
        år: 31536000
      };

      if (item && rawText !== "") {
        if (field === "toStr") {
          item.toStr = rawText;
        } else {
          if (field === "fromStr") {
            item.fromStr = rawText;
          } else if (field === "fromUnit") {
            item.fromUnit = rawText;
            item.fromId = rawText.toLowerCase();
          } else if (field === "toUnit") {
            item.toUnit = rawText;
            item.toId = rawText.toLowerCase();
          }

          // Regn ut nytt fasitsvar automatisk hvis tall og enheter er gyldige
          const numVal = parseFloat(String(item.fromStr).replace(/\s+/g, "").replace(",", "."));
          const fFrom = UNIT_FACTORS[String(item.fromUnit).toLowerCase()];
          const fTo = UNIT_FACTORS[String(item.toUnit).toLowerCase()];

          if (!Number.isNaN(numVal) && fFrom && fTo) {
            const converted = (numVal * fFrom) / fTo;
            const rounded = Math.round(converted * 1000) / 1000;
            item.toStr = String(rounded).replace(".", ",");
          }
        }
      }
      renderSheet();
      return;
    }

    // 12. Klokka: rediger klokkeslett (tall eller norsk tekst) rett på arket
    if (el.dataset.clockField) {
      const container = el.closest("[data-clock-idx]");
      const slot = getMathSlotFromEl(el);
      const itemIdx = Number(container?.dataset.clockIdx);
      const item = slot?.items?.[itemIdx];
      const raw = el.textContent.trim().toLowerCase();

      const formatNorwegianClockText = (hour24, minute) => {
        const hourNames = ["tolv", "ett", "to", "tre", "fire", "fem", "seks", "sju", "åtte", "ni", "ti", "elleve"];
        const minNames = { 5: "fem", 10: "ti", 15: "kvart", 20: "tjue", 25: "fem på halv" };
        const curH = hourNames[hour24 % 12];
        const nextH = hourNames[(hour24 + 1) % 12];

        if (minute === 0) return `klokka ${curH}`;
        if (minute === 15) return `kvart over ${curH}`;
        if (minute === 30) return `halv ${nextH}`;
        if (minute === 45) return `kvart på ${nextH}`;
        if (minute === 25) return `fem på halv ${nextH}`;
        if (minute === 35) return `fem over halv ${nextH}`;
        if (minute < 30 && minNames[minute]) return `${minNames[minute]} over ${curH}`;
        if (minute > 30 && minNames[60 - minute]) return `${minNames[60 - minute]} på ${nextH}`;
        return `${minute} over ${curH}`;
      };

      const parseClockInput = (txt, fallbackIsEvening) => {
        // 1) Sjekk tallformat: "14:30", "14.30", "1430", "9:15", "8"
        const numMatch = txt.match(/^(\d{1,2})(?:[:.](\d{2}))?$/) || txt.match(/^(\d{2})(\d{2})$/);
        if (numMatch) {
          const h = Number(numMatch[1]);
          const m = numMatch[2] !== undefined ? Number(numMatch[2]) : 0;
          if (h >= 0 && h <= 24 && m >= 0 && m <= 59) {
            return { hour24: h === 24 ? 0 : h, minute: m };
          }
        }

        // 2) Sjekk norsk tekst: f.eks. "kvart på tre", "halv sju", "fem over halv fire", "klokka ni"
        const hourMap = {
          tolv: 0, "12": 0,
          ett: 1, en: 1, "1": 1,
          to: 2, "2": 2,
          tre: 3, "3": 3,
          fire: 4, "4": 4,
          fem: 5, "5": 5,
          seks: 6, "6": 6,
          sju: 7, syv: 7, "7": 7,
          åtte: 8, "8": 8,
          ni: 9, "9": 9,
          ti: 10, "10": 10,
          elleve: 11, "11": 11
        };

        const cleaned = txt.replace(/^klokka\s+/, "").trim();
        let hBase = null;
        let mVal = 0;
        let shiftBackHour = false;

        let m;
        if ((m = cleaned.match(/^fem på halv\s+(\S+)$/))) {
          mVal = 25; shiftBackHour = true; hBase = hourMap[m[1]];
        } else if ((m = cleaned.match(/^fem over halv\s+(\S+)$/))) {
          mVal = 35; shiftBackHour = true; hBase = hourMap[m[1]];
        } else if ((m = cleaned.match(/^halv\s+(\S+)$/))) {
          mVal = 30; shiftBackHour = true; hBase = hourMap[m[1]];
        } else if ((m = cleaned.match(/^kvart over\s+(\S+)$/))) {
          mVal = 15; hBase = hourMap[m[1]];
        } else if ((m = cleaned.match(/^kvart på\s+(\S+)$/))) {
          mVal = 45; shiftBackHour = true; hBase = hourMap[m[1]];
        } else if ((m = cleaned.match(/^(fem|ti|tjue|\d{1,2})\s+over\s+(\S+)$/))) {
          const mWords = { fem: 5, ti: 10, tjue: 20 };
          mVal = mWords[m[1]] ?? Number(m[1]);
          hBase = hourMap[m[2]];
        } else if ((m = cleaned.match(/^(fem|ti|tjue|\d{1,2})\s+på\s+(\S+)$/))) {
          const mWords = { fem: 5, ti: 10, tjue: 20 };
          mVal = 60 - (mWords[m[1]] ?? Number(m[1]));
          shiftBackHour = true;
          hBase = hourMap[m[2]];
        } else if (hourMap[cleaned] !== undefined) {
          hBase = hourMap[cleaned];
          mVal = 0;
        }

        if (hBase !== null && hBase !== undefined && mVal >= 0 && mVal <= 59) {
          let h12 = shiftBackHour ? (hBase + 11) % 12 : hBase % 12;
          let hour24 = fallbackIsEvening
            ? (h12 === 0 ? 0 : h12 + 12)
            : (h12 === 0 ? 12 : h12);
          return { hour24, minute: mVal };
        }
        return null;
      };

      if (item && raw !== "") {
        const wasEvening = item.hour24 === 0 || item.hour24 > 12;
        const parsed = parseClockInput(raw, wasEvening);
        if (parsed) {
          const { hour24, minute } = parsed;
          const dayH = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
          const nightH = hour24 === 12 ? 0 : hour24 < 12 ? hour24 + 12 : hour24;
          const pad = (n) => String(n).padStart(2, "0");

          item.hour24 = hour24;
          item.minute = minute;
          item.digitalPrimary = `${pad(hour24)}:${pad(minute)}`;
          item.digitalDay = `${pad(dayH)}:${pad(minute)}`;
          item.digitalNight = `${pad(nightH)}:${pad(minute)}`;
          item.textLabel = formatNorwegianClockText(hour24, minute);
        }
      }
      renderSheet();
      return;
    }

// 13. Tekstoppgaver
    if (el.dataset.wpField) {
      const itemEl = el.closest("[data-wp-idx]");
      const slot = getMathSlotFromEl(el);
      const itemIdx = Number(itemEl?.dataset.wpIdx);
      const item = slot?.items?.[itemIdx];
      const field = el.dataset.wpField;
      const raw = el.textContent.trim();

      if (item && raw !== "") {
        if (field === "oppgave") {
          item.oppgave = raw;
        } else if (field === "svar") {
          if ((slot.wpAnswerMode || "text") === "number") {
            item.svar = raw;
          } else {
            item.svar_tekst = raw;
          }
        }
      }
      renderSheet();
      return;
    }

// 14. Dobling og halvering
    if (el.dataset.dhField) {
      const row = el.closest("[data-dh-idx]");
      const slot = getMathSlotFromEl(el);
      const itemIdx = Number(row?.dataset.dhIdx);
      const item = slot?.items?.[itemIdx];
      const field = el.dataset.dhField;
      const raw = el.textContent.trim();

      if (item && raw !== "") {
        if (field === "ans") {
          item.ansStr = raw;
        } else if (field === "num") {
          const parsed = parseFloat(raw.replace(/\s+/g, "").replace(",", "."));
          if (!Number.isNaN(parsed)) {
            const fmtNo = (n) => String(Math.round(n * 1000) / 1000).replace(".", ",");
            item.num = parsed;
            item.numStr = fmtNo(parsed);
            item.ans = item.op === "double" ? parsed * 2 : parsed / 2;
            item.ansStr = fmtNo(item.ans);
          }
        }
      }
      renderSheet();
      return;
    }

// 16. Avrunding
    if (el.dataset.rndField) {
      const row = el.closest("[data-rnd-idx]");
      const slot = getMathSlotFromEl(el);
      const itemIdx = Number(row?.dataset.rndIdx);
      const item = slot?.items?.[itemIdx];
      const field = el.dataset.rndField;
      const raw = el.textContent.trim();

      if (item && raw !== "") {
        const fmtNo = (n) => String(Math.round(n * 1000) / 1000).replace(".", ",");
        const step = slot.rndTarget === "nearest_100" ? 100 : slot.rndTarget === "nearest_10" ? 10 : 1;
        const roundVal = (n) => Math.round(n / step) * step;

        if (field === "ans") {
          if (item.kind === "round_only") item.rAStr = raw;
          else item.ansStr = raw;
        } else if (field === "ra") {
          item.rAStr = raw;
        } else if (field === "rb") {
          item.rBStr = raw;
        } else if (field === "a" || field === "b") {
          const parsed = parseFloat(raw.replace(/\s+/g, "").replace(",", "."));
          if (!Number.isNaN(parsed)) {
            if (field === "a") {
              item.a = parsed;
              item.aStr = fmtNo(parsed);
            } else {
              item.b = parsed;
              item.bStr = fmtNo(parsed);
            }
            const rA = roundVal(item.a);
            item.rAStr = fmtNo(rA);
            if (item.kind === "calc") {
              const rB = roundVal(item.b);
              item.rBStr = fmtNo(rB);
              item.ansStr = fmtNo(item.op === "+" ? rA + rB : rA - rB);
            }
          }
        }
      }
      renderSheet();
      return;
    }
  });

  // Klikk på selve urskiven for å skrive inn nytt klokkeslett (f.eks. "14:30" eller "halv fire")
  sheetContainer.addEventListener("click", (e) => {
    const svgEl = e.target.closest('[data-clock-trigger="1"]');
    if (!svgEl) return;

    const card = svgEl.closest("[data-clock-idx]");
    const slot = getMathSlotFromEl(svgEl);
    const itemIdx = Number(card?.dataset.clockIdx);
    const item = slot?.items?.[itemIdx];
    if (!card || !item || card.querySelector(".clock-svg-editor")) return;

    card.style.position = "relative";
    const editor = document.createElement("div");
    editor.className = "clock-svg-editor clock-edit";
    editor.contentEditable = "true";
    editor.dataset.clockField = "svg";
    editor.textContent = item.digitalPrimary || "12:00";
    card.appendChild(editor);

    editor.focus();
    const range = document.createRange();
    range.selectNodeContents(editor);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  });

  function renderAll() {
    renderSidebarSlots();
    renderMathSidebarSlots();
    renderTopToolbar();
    renderSheet();
  }

// Oppdater topp-meny og venstremeny automatisk når brukeren scroller mellom Side 1 og Side 2
  const scrollArea = document.querySelector(".sheet-scroll-area");
  if (scrollArea) {
    scrollArea.addEventListener("scroll", () => {
      if (!currentTest.showPage2) return;
      const page2El = sheetContainer.querySelector('[data-page="2"]');
      if (!page2El) return;

      const scrollRect = scrollArea.getBoundingClientRect();
      const page2Rect = page2El.getBoundingClientRect();
      const visiblePage = page2Rect.top < scrollRect.top + scrollRect.height * 0.45 ? 2 : 1;

      if (visiblePage !== activePage) {
        activePage = visiblePage;
        renderTopToolbar();
        updateAllowedToolbarOptions();
        syncAccordionToPage(activePage);
      }
    });
  }

// Fyll trinn-velgeren automatisk fra window.TRINN_DATA med "-- Velg trinn --" som standard
  if (gradeSelect && window.TRINN_DATA) {
    gradeSelect.innerHTML = "";

    const defaultOpt = document.createElement("option");
    defaultOpt.value = "";
    defaultOpt.textContent = "-- Velg trinn --";
    defaultOpt.selected = true;
    gradeSelect.appendChild(defaultOpt);

    Object.keys(window.TRINN_DATA)
      .sort((a, b) => Number(a) - Number(b))
      .forEach((trinnKey) => {
        const opt = document.createElement("option");
        opt.value = String(trinnKey);
        opt.textContent = window.TRINN_DATA[trinnKey]?.navn || `${trinnKey}. trinn`;
        gradeSelect.appendChild(opt);
      });

    gradeSelect.value = "";
    currentTest.grade = "";
  }

  gradeSelect?.addEventListener("change", (e) => {
    const newGrade = String(e.target.value);
    currentTest.grade = newGrade;
    currentTest.id = null;
    currentTest.isCustomSaved = false;
    delete currentTest.isFolderTest;

    populateDatabaseDropdown();
    renderWelcomeScreen();
    setSaveButtonsEnabled(false);
    updateGradeDependentControls();
  });

// --- KNAPPER FOR DATABASE, UKE OG UTSKRIFT ---
  dbSelect.addEventListener("change", (e) => loadTestFromDropdown(e.target.value));

  const newTestModal = document.getElementById("new-test-modal");
  const newGradeSelect = document.getElementById("new-grade-select");
  const newWeekInput = document.getElementById("new-week-input");
  const newTitleInput = document.getElementById("new-title-input");
  const confirmNewTestBtn = document.getElementById("btn-confirm-new-test");

  const validateNewTestForm = () => {
    const hasWeek = newWeekInput.value.trim().length > 0;
    const hasTitle = newTitleInput.value.trim().length > 0;
    const isValid = hasWeek && hasTitle;

    if (confirmNewTestBtn) {
      confirmNewTestBtn.disabled = !isValid;
      confirmNewTestBtn.style.opacity = isValid ? "1" : "0.5";
      confirmNewTestBtn.style.cursor = isValid ? "pointer" : "not-allowed";
    }
    return isValid;
  };

  newWeekInput?.addEventListener("input", () => {
    newWeekInput.style.borderColor = "#cbd5e1";
    validateNewTestForm();
  });

  newTitleInput?.addEventListener("input", () => {
    newTitleInput.style.borderColor = "#cbd5e1";
    validateNewTestForm();
  });

  const openNewTestModal = () => {
    if (!gradeSelect || !gradeSelect.value) return;

    // Hent bare gyldige trinn (ikke "-- Velg trinn --") til modalen
    if (newGradeSelect && gradeSelect) {
      newGradeSelect.innerHTML = Array.from(gradeSelect.options)
        .filter((opt) => opt.value !== "")
        .map((opt) => `<option value="${opt.value}">${opt.textContent}</option>`)
        .join("");
      newGradeSelect.value = String(gradeSelect.value);
    }

    // Tøm uke og tittel slik at brukeren må fylle dem inn aktivt
    newWeekInput.value = "";
    newTitleInput.value = "";
    newWeekInput.style.borderColor = "#cbd5e1";
    newTitleInput.style.borderColor = "#cbd5e1";

    const norskFallback = [
      { value: "none", label: "🚫 Ingen oppgave (Skjul)" },
      { value: "oveord", label: "Øveord (4–10 ruter)" },
      { value: "ordkjeder", label: "Ordkjeder (4–10 ordkjeder)" },
      { value: "ordkjeder_ruter", label: "Ordkjeder - ruter (4–10 ordkjeder)" },
      { value: "les_forsta", label: "Les og forstå (3 bilder/figurer)" },
      { value: "les_skriv", label: "Les og skriv (Luketekst 3–6 luker)" },
      { value: "les_los", label: "Les og løs (Tekst + 3–6 spm)" },
      { value: "forsta_ord", label: "Å forstå ord (Ord og begreper)" },
      { value: "forsta_ord_begrep", label: "Å forstå ord (begrepsplan)" }
    ];

    const mathFallback = [
      { value: "none", label: "🚫 Ingen oppgave (Skjul)" },
      { value: "place_value", label: "Tiere og enere" },
      { value: "equations", label: "Likhetstegn (Finn manglende tall)" },
      { value: "horizontal_add", label: "Addisjon på linje" },
      { value: "horizontal_sub", label: "Subtraksjon på linje" },
      { value: "repeated_add", label: "Gjentatt addisjon" },
      { value: "multiplication", label: "Multiplikasjon" },
      { value: "vertical_add", label: "Oppstilt addisjon" },
      { value: "vertical_sub", label: "Oppstilt subtraksjon" },
      { value: "neighbors", label: "Nabotall" },
      { value: "sequences", label: "Tallrekker" },
      { value: "number_words", label: "Tallord til tall" },
      { value: "even_odd", label: "Partall og oddetall" }
    ];

    const buildOptionsHTML = (srcId, listVar, fallback) => {
      const srcEl = document.getElementById(srcId);
      if (srcEl && srcEl.options.length > 0) return srcEl.innerHTML;
      if (Array.isArray(listVar) && listVar.length > 0) {
        return listVar
          .map((item) => `<option value="${item.value || item.type || item.id}">${item.label || item.name || item.title}</option>`)
          .join("");
      }
      return fallback.map((o) => `<option value="${o.value}">${o.label}</option>`).join("");
    };

    const norskHTML = buildOptionsHTML(
      "slot-type-0",
      typeof SLOT_TYPES !== "undefined" ? SLOT_TYPES : typeof TASK_TYPES !== "undefined" ? TASK_TYPES : null,
      norskFallback
    );
    const mathHTML = buildOptionsHTML(
      "math-slot-type-0",
      typeof MATH_SLOT_TYPES !== "undefined" ? MATH_SLOT_TYPES : typeof MATH_TYPES !== "undefined" ? MATH_TYPES : null,
      mathFallback
    );

    // Sett alle oppgaver til "none" (0 valgte oppgaver som utgangspunkt)
    [0, 1, 2].forEach((i) => {
      const nEl = document.getElementById(`new-norsk-${i}`);
      if (nEl) {
        nEl.innerHTML = norskHTML;
        nEl.value = "none";
      }
    });

    [0, 1, 2, 3].forEach((i) => {
      const mEl = document.getElementById(`new-math-${i}`);
      if (mEl) {
        mEl.innerHTML = mathHTML;
        mEl.value = "none";
      }
    });

    validateNewTestForm();
    newTestModal.classList.remove("hidden");
    newWeekInput.focus();
  };

  const closeNewTestModal = () => newTestModal.classList.add("hidden");

  document.getElementById("btn-new-blank").addEventListener("click", openNewTestModal);
  document.getElementById("btn-close-new-modal")?.addEventListener("click", closeNewTestModal);
  document.getElementById("btn-cancel-new-modal")?.addEventListener("click", closeNewTestModal);
  newTestModal?.addEventListener("click", (e) => {
    if (e.target === newTestModal) closeNewTestModal();
  });

  confirmNewTestBtn?.addEventListener("click", () => {
    const uke = newWeekInput.value.trim();
    const tittel = newTitleInput.value.trim();

    if (!uke || !tittel) {
      if (!uke) newWeekInput.style.borderColor = "#dc2626";
      if (!tittel) newTitleInput.style.borderColor = "#dc2626";
      (!uke ? newWeekInput : newTitleInput).focus();
      return;
    }

    // Bruk trinnet valgt i modalen, og oppdater venstremenyen + currentTest før oppgavene opprettes
    const selectedGrade = String(newGradeSelect?.value || gradeSelect.value || currentTest.grade || "2");
    if (gradeSelect) gradeSelect.value = selectedGrade;
    currentTest.grade = selectedGrade;

    const norskTypes = [0, 1, 2].map((i) => document.getElementById(`new-norsk-${i}`)?.value || "none");
    const mathTypes = [0, 1, 2, 3].map((i) => document.getElementById(`new-math-${i}`)?.value || "none");

    const hasMathTasks = mathTypes.some((t) => t && t !== "none");
    const newId = "test_" + Date.now();

    currentTest = {
      id: newId,
      isCustomSaved: true,
      grade: selectedGrade,
      uke,
      tittel,
      slots: norskTypes.map((type) => createDefaultSlotData(type)),
      showPage2: hasMathTasks,
      mathSlots: mathTypes.map((type) => createDefaultMathSlotData(type)),
      font: currentTest.font || "trykkskrift",
      fontSize: currentTest.fontSize || "medium",
      mathFont: currentTest.mathFont || "trykkskrift",
      mathFontSize: currentTest.mathFontSize || "medium"
    };

    // Lagre den nye prøven automatisk i databasen
    const saved = getSavedTests();
    saved.unshift(deepClone(currentTest));
    saveTestsToStorage(saved);
    populateDatabaseDropdown();
    if (dbSelect) dbSelect.value = `saved:${newId}`;

    weekInput.value = uke;
    titleInput.value = tittel;
    togglePage2.checked = hasMathTasks;
    if (!hasMathTasks && typeof activePage !== "undefined" && activePage === 2) {
      activePage = 1;
    }

    closeNewTestModal();
    syncInputsFromState();
    renderAll();

    alert(`Prøven «${tittel}» er opprettet og lagret på ${selectedGrade}. trinn i databasen.\n\nHusk å klikke på «💾 Lagre» dersom du gjør endringer i prøven etterpå!`);
  });

// --- GRØNN TOAST-BEKREFTELSE VED LAGRING ---
  let saveToastTimer = null;
  const showSaveToast = (message) => {
    let toast = document.getElementById("save-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "save-toast";
      toast.className = "save-toast no-print";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    void toast.offsetWidth;
    toast.classList.add("show");

    clearTimeout(saveToastTimer);
    saveToastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  };

  const setSaveButtonsEnabled = (enabled) => {
    ["btn-save-direct", "btn-open-save-modal", "btn-export-js"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.disabled = !enabled;
    });
  };

  // Oppdater knappestatus automatisk hver gang arket vises eller skjules
  const syncSaveButtonsState = () => {
    const hasActiveSheet = Boolean(sheetContainer.querySelector(".a4-page"));
    setSaveButtonsEnabled(hasActiveSheet);
  };
  new MutationObserver(syncSaveButtonsState).observe(sheetContainer, { childList: true });

  const saveModal = document.getElementById("save-modal");
  const openSaveModal = () => {
    if (!sheetContainer.querySelector(".a4-page")) return;
    weekInput.value = currentTest.uke || "38";
    titleInput.value = currentTest.tittel || `Uke ${weekInput.value}`;
    saveModal.classList.remove("hidden");
    titleInput.focus();
    titleInput.select();
  };
  const closeSaveModal = () => saveModal.classList.add("hidden");

  // "Lagre" (direkte lagring av gjeldende prøve + grønn toast)
  document.getElementById("btn-save-direct")?.addEventListener("click", () => {
    if (!sheetContainer.querySelector(".a4-page")) return;
    if (!currentTest || !Array.isArray(currentTest.slots)) return;

    // Hvis prøven er en fast mal som ikke er lagret i nettleser-databasen ennå, åpne "Lagre som"
    if (!currentTest.isCustomSaved || !currentTest.id) {
      openSaveModal();
      return;
    }

    const saved = getSavedTests();
    currentTest.grade = String(gradeSelect.value || currentTest.grade || "2");
    delete currentTest.isFolderTest;

    const idx = saved.findIndex((t) => t.id === currentTest.id);
    if (idx !== -1) {
      saved[idx] = deepClone(currentTest);
    } else {
      saved.unshift(deepClone(currentTest));
    }

    saveTestsToStorage(saved);
    populateDatabaseDropdown();
    if (dbSelect) dbSelect.value = `saved:${currentTest.id}`;
    showSaveToast(`✓ «${currentTest.tittel || "Prøven"}» er lagret`);
  });

  // "Lagre som" (åpner modal for å lagre som ny prøve)
  document.getElementById("btn-open-save-modal")?.addEventListener("click", openSaveModal);
  document.getElementById("btn-close-save-modal")?.addEventListener("click", closeSaveModal);
  document.getElementById("btn-cancel-save-modal")?.addEventListener("click", closeSaveModal);
  saveModal?.addEventListener("click", (e) => {
    if (e.target === saveModal) closeSaveModal();
  });

  document.getElementById("btn-save-db").addEventListener("click", () => {
    const saved = getSavedTests();
    const tittel = titleInput.value.trim() || `Prøve uke ${weekInput.value}`;
    currentTest.tittel = tittel;
    currentTest.uke = weekInput.value;
    currentTest.grade = String(gradeSelect.value || currentTest.grade || "2");
    delete currentTest.isFolderTest;

    // "Lagre som" oppretter alltid en ny kopi i arkivet
    currentTest.id = "test_" + Date.now();
    currentTest.isCustomSaved = true;
    saved.unshift(deepClone(currentTest));

    saveTestsToStorage(saved);
    populateDatabaseDropdown();
    if (dbSelect) dbSelect.value = `saved:${currentTest.id}`;
    closeSaveModal();
    renderSheet();
    showSaveToast(`✓ Lagret ny prøve: «${tittel}»`);
  });

// --- EKSPORT MODAL (.js-fil: nedlasting eller e-post til Tor Skarprud) ---
  const exportModal = document.getElementById("export-modal");
  const exportFilenamePreview = document.getElementById("export-filename-preview");
  const exportPathPreview = document.getElementById("export-path-preview");
  const EXPORT_RECIPIENT_EMAIL = "tor.skarprud@kristiansand.kommune.no";

  const buildCurrentJsExport = () => {
    const grade = String(gradeSelect.value || currentTest.grade || "2");
    const uke = (weekInput.value || "50").toString().trim();
    const tittel = titleInput.value.trim() || `Uke ${uke}`;
    // Uke 30–52 regnes som Høst ("H"), uke 1–29 som Vår ("V")
    const semester = Number(uke) >= 30 ? "H" : "V";

    const exportObj = deepClone(currentTest);
    delete exportObj.isCustomSaved;
    delete exportObj.isFolderTest;
    exportObj.id = `${grade}${semester}_uke_${uke}`;
    exportObj.grade = grade;
    exportObj.semester = semester;
    exportObj.uke = uke;
    exportObj.tittel = tittel;

    const filename = `${grade}_uke_${uke}.js`;
    const folderPath = `test/${grade}${semester}/${filename}`;

    const jsContent =
      `// Prøve for ${grade}. trinn (${semester === "H" ? "Høst" : "Vår"}) – Uke ${uke}\n` +
      `// Lagres i: ${folderPath}\n` +
      "window.TEST_DATABASE = window.TEST_DATABASE || [];\n" +
      "window.TEST_DATABASE.push(" +
      JSON.stringify(exportObj, null, 2) +
      ");\n";

    return { grade, uke, tittel, semester, filename, folderPath, jsContent };
  };

  const openExportModal = () => {
    if (!sheetContainer.querySelector(".a4-page")) return;
    const data = buildCurrentJsExport();
    if (exportFilenamePreview) exportFilenamePreview.textContent = data.filename;
    if (exportPathPreview) exportPathPreview.textContent = data.folderPath;
    exportModal?.classList.remove("hidden");
  };

  const closeExportModal = () => exportModal?.classList.add("hidden");

  document.getElementById("btn-export-js")?.addEventListener("click", openExportModal);
  document.getElementById("btn-close-export-modal")?.addEventListener("click", closeExportModal);
  document.getElementById("btn-cancel-export-modal")?.addEventListener("click", closeExportModal);
  exportModal?.addEventListener("click", (e) => {
    if (e.target === exportModal) closeExportModal();
  });

  // Knapp 1: Last ned .js-fil
  document.getElementById("btn-export-download")?.addEventListener("click", () => {
    const { filename, jsContent } = buildCurrentJsExport();
    const blob = new Blob([jsContent], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showSaveToast(`✓ Lastet ned ${filename}`);
    closeExportModal();
  });

  // Knapp 2: Kopier koden til utklippstavlen
  document.getElementById("btn-export-copy")?.addEventListener("click", async () => {
    const { filename, jsContent } = buildCurrentJsExport();
    try {
      await navigator.clipboard.writeText(jsContent);
      showSaveToast(`✓ Kopierte koden for ${filename}`);
    } catch {
      alert("Kunne ikke kopiere automatisk. Prøv å laste ned filen i stedet.");
    }
  });

  // Knapp 3: Send prøven til Tor Skarprud
  document.getElementById("btn-export-send-email")?.addEventListener("click", () => {
    const { grade, uke, tittel, filename, folderPath, jsContent } = buildCurrentJsExport();
    const subject = encodeURIComponent(`Ukeslutt prøve: ${grade}. trinn – ${tittel} (${filename})`);
    const bodyText =
      `Hei Tor!\n\n` +
      `Her er prøvefilen for ${grade}. trinn, uke ${uke} («${tittel}»).\n\n` +
      `Filnavn: ${filename}\n` +
      `Legges i mappe: ${folderPath}\n` +
      `Husk også å legge inn <script src="${folderPath}"></script> i index.html.\n\n` +
      `--- INNHOLD TIL ${filename} ---\n\n` +
      jsContent;

    window.location.href = `mailto:${EXPORT_RECIPIENT_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
    closeExportModal();
  });


  btnDeleteDb.addEventListener("click", () => {
    if (!currentTest.isCustomSaved || !currentTest.id) return;
    if (!confirm(`Vil du slette «${currentTest.tittel}» fra databasen?`)) return;

    const remaining = getSavedTests().filter((t) => t.id !== currentTest.id);
    saveTestsToStorage(remaining);
    currentTest.id = null;
    currentTest.isCustomSaved = false;
    populateDatabaseDropdown();
    renderWelcomeScreen();
    setSaveButtonsEnabled(false);
  });

  weekInput.addEventListener("input", (e) => {
    currentTest.uke = e.target.value;
    renderSheet();
  });

  titleInput.addEventListener("input", (e) => {
    currentTest.tittel = e.target.value;
  });

  togglePage2.addEventListener("change", (e) => {
    currentTest.showPage2 = e.target.checked;
    if (!currentTest.showPage2 && activePage === 2) activePage = 1;
    renderTopToolbar();
    renderSheet();
  });

  document.getElementById("btn-new-math").addEventListener("click", () => {
    generateMathData();
    renderSheet();
  });

  document.getElementById("btn-print").addEventListener("click", () => window.print());

// --- TREKKSPILL-MENY (ACCORDION) ---
  const syncTaskAccordionsState = () => {
    const hasActiveTest = Boolean(sheetContainer.querySelector(".a4-page"));
    document.querySelectorAll(".accordion-item").forEach((item) => {
      const accId = item.dataset.accordion;
      if (accId === "2" || accId === "3" || accId === "4") {
        item.classList.toggle("accordion-disabled", !hasActiveTest);
        const header = item.querySelector(".accordion-header");
        if (header) header.disabled = !hasActiveTest;

        // Lukk seksjon 2, 3 og 4 automatisk hvis ingen prøve er aktiv
        if (!hasActiveTest) {
          item.classList.add("collapsed");
          const icon = item.querySelector(".accordion-icon");
          if (icon) icon.textContent = "▶";
        }
      }
    });
  };
  new MutationObserver(syncTaskAccordionsState).observe(sheetContainer, { childList: true });

  document.querySelectorAll(".accordion-header").forEach((header) => {
    header.addEventListener("click", () => {
      const clickedItem = header.parentElement;
      const accId = clickedItem.dataset.accordion;
      const hasActiveTest = Boolean(sheetContainer.querySelector(".a4-page"));

      // Sperr åpning av del 2, 3 og 4 før en prøve er åpnet eller opprettet
      if ((accId === "2" || accId === "3" || accId === "4") && !hasActiveTest) {
        return;
      }

      const isAlreadyOpen = !clickedItem.classList.contains("collapsed");

      document.querySelectorAll(".accordion-item").forEach((item) => {
        item.classList.add("collapsed");
        item.querySelector(".accordion-icon").textContent = "▶";
      });

      if (!isAlreadyOpen) {
        clickedItem.classList.remove("collapsed");
        clickedItem.querySelector(".accordion-icon").textContent = "▼";
      }

      if (accId === "2" && hasActiveTest) {
        activePage = 1;
        renderTopToolbar();
        updateAllowedToolbarOptions();
        document.querySelector('[data-page="1"]')?.scrollIntoView({ behavior: "smooth" });
      } else if (accId === "3" && hasActiveTest && currentTest.showPage2) {
        activePage = 2;
        renderTopToolbar();
        document.querySelector('[data-page="2"]')?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

// --- FLYTENDE ZOOM-KONTROLL ---
  let currentZoom = 100;
  const zoomControls = document.getElementById("zoom-controls");
  const btnZoomIn = document.getElementById("btn-zoom-in");
  const btnZoomOut = document.getElementById("btn-zoom-out");
  const btnZoomReset = document.getElementById("btn-zoom-reset");

  const applySheetZoom = () => {
    sheetContainer.style.zoom = `${currentZoom}%`;
    if (btnZoomReset) btnZoomReset.textContent = `${currentZoom} %`;
    if (btnZoomOut) btnZoomOut.disabled = currentZoom <= 60;
    if (btnZoomIn) btnZoomIn.disabled = currentZoom >= 160;
  };

  btnZoomIn?.addEventListener("click", () => {
    currentZoom = Math.min(160, currentZoom + 10);
    applySheetZoom();
  });

  btnZoomOut?.addEventListener("click", () => {
    currentZoom = Math.max(60, currentZoom - 10);
    applySheetZoom();
  });

  btnZoomReset?.addEventListener("click", () => {
    currentZoom = 100;
    applySheetZoom();
  });

  // Vis zoom-kontroll bare når det er et aktivt A4-ark på skjermen
  const syncZoomVisibility = () => {
    const hasSheet = Boolean(sheetContainer.querySelector(".a4-page"));
    zoomControls?.classList.toggle("hidden", !hasSheet);
  };

  new MutationObserver(syncZoomVisibility).observe(sheetContainer, { childList: true });


// --- MODAL FOR VALG AV ORD OG BEGREPER ---
  const vocabModal = document.getElementById("vocab-modal");
  const vocabChecklist = document.getElementById("vocab-checklist");
  const vocabSearchInput = document.getElementById("vocab-search-input");
  const vocabSelectedCount = document.getElementById("vocab-selected-count");
  let activeVocabSlotIdx = 0;
  let tempSelectedVocab = new Map();

  function updateVocabCountBadge() {
    if (vocabSelectedCount) {
      vocabSelectedCount.textContent = `Valgt: ${tempSelectedVocab.size} (maks 10)`;
    }
  }

  function renderVocabChecklist(filterText = "") {
    const slot = currentTest.slots[activeVocabSlotIdx];
    const data = getGradeData();
    const bank = slot?.type === "forsta_ord_begrep" ? (data.begrepsplanBank || data.ordforstaelseBank) : data.ordforstaelseBank;
    const query = filterText.trim().toLowerCase();

    const combined = [...bank];
    tempSelectedVocab.forEach((item, key) => {
      if (!combined.some((b) => b.ord.toLowerCase() === key)) {
        combined.unshift(item);
      }
    });

    const filtered = combined.filter(
      (item) =>
        item.ord.toLowerCase().includes(query) ||
        item.alternativer.some((alt) => alt.toLowerCase().includes(query))
    );

    vocabChecklist.innerHTML = filtered
      .map((item) => {
        const key = item.ord.toLowerCase();
        const isChecked = tempSelectedVocab.has(key);
        const fasitText = item.fasit || item.alternativer[0];
        return `
          <label class="vocab-pick-row ${isChecked ? "is-selected" : ""}">
            <input type="checkbox" data-vocab-key="${item.ord.replace(/"/g, "&quot;")}" ${isChecked ? "checked" : ""} />
            <div class="vocab-pick-info">
              <strong>${item.ord}</strong>
              <span>Fasit: ${fasitText}</span>
            </div>
          </label>
        `;
      })
      .join("");
  }

  function openVocabModal(slotIdx) {
    activeVocabSlotIdx = slotIdx;
    const slot = currentTest.slots[slotIdx];
    const titleEl = document.getElementById("vocab-modal-title");
    if (titleEl) {
      titleEl.textContent =
        slot.type === "forsta_ord_begrep"
          ? "Velg begreper fra begrepsplanen"
          : "Velg ord til «Å forstå ord»";
    }

    tempSelectedVocab = new Map();
    (slot.items || []).forEach((item) => {
      tempSelectedVocab.set(item.ord.toLowerCase(), deepClone(item));
    });

    vocabSearchInput.value = "";
    updateVocabCountBadge();
    renderVocabChecklist("");
    vocabModal.classList.remove("hidden");
  }

  function closeVocabModal() {
    vocabModal.classList.add("hidden");
  }

  vocabSearchInput?.addEventListener("input", (e) => {
    renderVocabChecklist(e.target.value);
  });

  vocabChecklist?.addEventListener("change", (e) => {
    const rawOrd = e.target.dataset.vocabKey;
    if (!rawOrd) return;
    const key = rawOrd.toLowerCase();

    if (e.target.checked) {
      if (tempSelectedVocab.size >= 10) {
        e.target.checked = false;
        alert("Du kan velge maks 10 begreper per oppgave.");
        return;
      }
      const slot = currentTest.slots[activeVocabSlotIdx];
      const data = getGradeData();
      const bank = slot?.type === "forsta_ord_begrep" ? (data.begrepsplanBank || data.ordforstaelseBank) : data.ordforstaelseBank;
      const found = bank.find((b) => b.ord.toLowerCase() === key);
      if (found) {
        tempSelectedVocab.set(key, prepareVocabItem(found));
      }
    } else {
      tempSelectedVocab.delete(key);
    }

    e.target.closest(".vocab-pick-row")?.classList.toggle("is-selected", e.target.checked);
    updateVocabCountBadge();
  });

  document.getElementById("btn-clear-vocab")?.addEventListener("click", () => {
    tempSelectedVocab.clear();
    updateVocabCountBadge();
    renderVocabChecklist(vocabSearchInput.value);
  });

  document.getElementById("btn-close-vocab-modal")?.addEventListener("click", closeVocabModal);
  document.getElementById("btn-cancel-vocab-modal")?.addEventListener("click", closeVocabModal);

  document.getElementById("btn-ok-vocab-modal")?.addEventListener("click", () => {
    if (tempSelectedVocab.size < 2) {
      alert("Velg minst 2 begreper før du trykker OK.");
      return;
    }
    const slot = currentTest.slots[activeVocabSlotIdx];
    slot.items = Array.from(tempSelectedVocab.values());
    slot.count = slot.items.length;
    closeVocabModal();
    renderSidebarSlots();
    renderSheet();
  });

// --- MODAL FOR VALG AV VERB ---
  let activeVerbModalSlot = 0;
  let selectedVerbMap = new Map();

function renderVerbModalList() {
    const listEl = document.getElementById("verb-modal-list");
    const countEl = document.getElementById("verb-modal-count");
    const selectedBoxEl = document.getElementById("verb-modal-selected-box");
    if (!listEl) return;

    const search = (document.getElementById("verb-modal-search")?.value || "").trim().toLowerCase();
    const typeFilter = document.getElementById("verb-modal-type")?.value || "all";
    const levelFilter = document.getElementById("verb-modal-level")?.value || "all";

    const bank = Array.isArray(window.VERB_BANK) ? window.VERB_BANK : [];
    const combined = [...bank];
    selectedVerbMap.forEach((val, key) => {
      if (!combined.some((b) => b.inf.toLowerCase() === key)) {
        combined.unshift({ ...val, type: "custom", level: "custom" });
      }
    });

    const filtered = combined
      .filter((v) => {
        const matchSearch =
          !search ||
          v.inf.toLowerCase().includes(search) ||
          v.pres.toLowerCase().includes(search) ||
          v.pret.toLowerCase().includes(search);
        const matchType = typeFilter === "all" || v.type === typeFilter || v.type === "custom";
        const matchLevel = levelFilter === "all" || v.level === levelFilter || v.level === "custom";
        return matchSearch && matchType && matchLevel;
      })
      .sort((a, b) => {
        const cleanA = a.inf.replace(/^å\s+/i, "");
        const cleanB = b.inf.replace(/^å\s+/i, "");
        return cleanA.localeCompare(cleanB, "nb");
      });

    if (countEl) {
      countEl.textContent = `Valgte verb: ${selectedVerbMap.size} (maks 8)`;
    }

    if (selectedBoxEl) {
      if (selectedVerbMap.size === 0) {
        selectedBoxEl.innerHTML = `<span style="font-size: 0.85rem; color: #64748b; font-style: italic;">Ingen verb valgt ennå. Klikk på verb i listen under for å legge dem til.</span>`;
      } else {
        selectedBoxEl.innerHTML = Array.from(selectedVerbMap.entries())
          .map(
            ([key, v]) => `
              <button type="button" data-remove-verb="${key}" title="Klikk for å fjerne"
                style="display: inline-flex; align-items: center; gap: 6px; background: #fff; border: 1.5px solid #3b82f6; color: #1e40af; border-radius: 999px; padding: 3px 10px; font-size: 0.86rem; font-weight: 600; cursor: pointer;">
                <span>${v.inf}</span>
                <span style="color: #dc2626; font-weight: 700;">&times;</span>
              </button>
            `
          )
          .join("");
      }
    }

    listEl.innerHTML = `
      <table style="width:100%; border-collapse:collapse; font-size:0.9rem;">
        <thead style="position:sticky; top:0; background:#f1f5f9; border-bottom:1px solid #cbd5e1; text-align:left;">
          <tr>
            <th style="padding:8px 10px; width:36px;"></th>
            <th style="padding:8px 10px;">Infinitiv</th>
            <th style="padding:8px 10px;">Presens</th>
            <th style="padding:8px 10px;">Preteritum</th>
            <th style="padding:8px 10px; width:95px;">Type</th>
          </tr>
        </thead>
        <tbody>
          ${filtered
            .map((v) => {
              const key = v.inf.toLowerCase();
              const isChecked = selectedVerbMap.has(key);
              const badge = v.type === "weak" ? "Svakt" : v.type === "strong" ? "Sterkt" : "Eget";
              return `
                <tr data-verb-key="${key}" style="border-bottom:1px solid #e2e8f0; cursor:pointer; background:${isChecked ? "#eff6ff" : "#fff"};">
                  <td style="padding:7px 10px; text-align:center;">
                    <input type="checkbox" ${isChecked ? "checked" : ""} data-verb-check="${key}" />
                  </td>
                  <td style="padding:7px 10px; font-weight:600;">${v.inf}</td>
                  <td style="padding:7px 10px;">${v.pres}</td>
                  <td style="padding:7px 10px;">${v.pret}</td>
                  <td style="padding:7px 10px; color:#64748b; font-size:0.82rem;">${badge}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    `;
  }

  function openVerbModal(slotIdx) {
    activeVerbModalSlot = slotIdx;
    const slot = currentTest.slots[slotIdx];
    selectedVerbMap = new Map();

    (slot.items || []).forEach((it) => {
      if (it.inf) {
        selectedVerbMap.set(it.inf.toLowerCase(), {
          inf: it.inf,
          pres: it.pres,
          pret: it.pret
        });
      }
    });

    const typeSel = document.getElementById("verb-modal-type");
    const levelSel = document.getElementById("verb-modal-level");
    const searchInp = document.getElementById("verb-modal-search");
    if (typeSel) typeSel.value = slot.verbType === "weak" || slot.verbType === "strong" ? slot.verbType : "all";
    if (levelSel) levelSel.value = slot.verbLevel === "easy" || slot.verbLevel === "hard" ? slot.verbLevel : "all";
    if (searchInp) searchInp.value = "";

    renderVerbModalList();
    document.getElementById("verb-modal")?.classList.remove("hidden");
  }

  function closeVerbModal() {
    document.getElementById("verb-modal")?.classList.add("hidden");
  }

  document.getElementById("verb-modal-search")?.addEventListener("input", renderVerbModalList);
  document.getElementById("verb-modal-type")?.addEventListener("change", renderVerbModalList);
  document.getElementById("verb-modal-level")?.addEventListener("change", renderVerbModalList);
  document.getElementById("btn-close-verb-modal")?.addEventListener("click", closeVerbModal);
  document.getElementById("btn-cancel-verb-modal")?.addEventListener("click", closeVerbModal);

  document.getElementById("btn-clear-verb-selection")?.addEventListener("click", () => {
    selectedVerbMap.clear();
    renderVerbModalList();
  });

document.getElementById("verb-modal-selected-box")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-verb]");
    if (!btn) return;
    selectedVerbMap.delete(btn.dataset.removeVerb);
    renderVerbModalList();
  });

  document.getElementById("verb-modal-list")?.addEventListener("click", (e) => {
    const row = e.target.closest("tr[data-verb-key]");
    if (!row) return;
    const key = row.dataset.verbKey;
    const bank = Array.isArray(window.VERB_BANK) ? window.VERB_BANK : [];
    const found = bank.find((v) => v.inf.toLowerCase() === key) || selectedVerbMap.get(key);
    if (!found) return;

    if (selectedVerbMap.has(key)) {
      selectedVerbMap.delete(key);
    } else {
      if (selectedVerbMap.size >= 8) return;
      selectedVerbMap.set(key, { inf: found.inf, pres: found.pres, pret: found.pret });
    }
    renderVerbModalList();
  });

  document.getElementById("btn-add-custom-verb")?.addEventListener("click", () => {
    const infInp = document.getElementById("custom-verb-inf");
    const presInp = document.getElementById("custom-verb-pres");
    const pretInp = document.getElementById("custom-verb-pret");
    let inf = (infInp?.value || "").trim();
    const pres = (presInp?.value || "").trim();
    const pret = (pretInp?.value || "").trim();
    if (!inf || !pres || !pret) return;
    if (!/^å\s+/i.test(inf)) inf = `å ${inf}`;

    if (selectedVerbMap.size < 8) {
      selectedVerbMap.set(inf.toLowerCase(), { inf, pres, pret });
    }
    if (infInp) infInp.value = "";
    if (presInp) presInp.value = "";
    if (pretInp) pretInp.value = "";
    renderVerbModalList();
  });

document.getElementById("btn-save-verb-modal")?.addEventListener("click", () => {
    const picked = Array.from(selectedVerbMap.values());
    if (picked.length === 0) {
      alert("Velg minst 1 verb før du trykker «Bruk valgte verb».");
      return;
    }

    const slot = currentTest.slots[activeVerbModalSlot];
    const givenMode = slot.givenMode || "inf";
    const modes = ["inf", "pres", "pret"];

    // Overstyr antall ord i venstremenyen med nøyaktig de valgte ordene fra modalen
    slot.count = picked.length;
    slot.items = picked.map((v) => ({
      inf: v.inf,
      pres: v.pres,
      pret: v.pret,
      givenCol:
        givenMode === "word_box"
          ? "none"
          : givenMode === "mixed"
          ? modes[Math.floor(Math.random() * modes.length)]
          : givenMode
    }));

    closeVerbModal();
    renderSidebarSlots();
    renderSheet();
  });

// Oppstart: Vis tom startskjerm med midtstilt bilde til brukeren velger eller oppretter en prøve
  populateDatabaseDropdown();
  renderWelcomeScreen();
  setSaveButtonsEnabled(false);
  syncTaskAccordionsState();
});