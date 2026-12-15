/*
 * form_data.js
 * Geometriske figurer, sammensatte bilder, prikkeark og "hvilken figur skal ut"-oppgaver.
 *
 * Lastes inn før app.js i index.html:
 * <script src="data/form_data.js"></script>
 *
 * Struktur:
 * - scenes: Tell former i bilde
 * - dotGrids: Tell/tegn former på prikkeark
 * - oddOneOut: Hvilken figur skal ut?
 * - shapes2D: Plane figurer
 * - shapes3D: Romfigurer
 *
 * Alle oppgavene ligger samlet i én datastruktur. Ingen ekstra sammenslåing
 * eller etterfølgende rettelsesfunksjoner er nødvendig.
 */

window.formData = {
  // 1. Sammensatte bilder – Tell former i bilde
  // counts beskriver formene som eleven skal telle. Ytterrammen er ikke medregnet.
  scenes: [
{
      id: "robot",
      title: "Robot",
      counts: { sirkel: 4, trekant: 3, firkant: 6 },
      svg: `
        <svg viewBox="0 0 200 190" class="sh-scene-svg">
          <rect x="12" y="10" width="176" height="170" fill="#fff" stroke="#94a3b8" stroke-width="2" rx="6"/>
          <polygon points="100,18 92,34 108,34" fill="#fde047" stroke="#1e293b" stroke-width="1.6"/>
          <circle cx="100" cy="16" r="5" fill="#ef4444" stroke="#1e293b" stroke-width="1.5"/>
          <rect x="72" y="34" width="56" height="40" fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>
          <circle cx="88" cy="52" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.6"/>
          <circle cx="112" cy="52" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.6"/>
          <rect x="62" y="78" width="76" height="62" fill="#86efac" stroke="#1e293b" stroke-width="1.6"/>
          <circle cx="100" cy="96" r="9" fill="#fca5a5" stroke="#1e293b" stroke-width="1.5"/>
          <polygon points="82,112 72,130 92,130" fill="#fde047" stroke="#1e293b" stroke-width="1.5"/>
          <polygon points="118,112 108,130 128,130" fill="#fde047" stroke="#1e293b" stroke-width="1.5"/>
          <rect x="34" y="84" width="24" height="14" fill="#fdba74" stroke="#1e293b" stroke-width="1.6"/>
          <rect x="142" y="84" width="24" height="14" fill="#fdba74" stroke="#1e293b" stroke-width="1.6"/>
          <rect x="74" y="140" width="18" height="32" fill="#c4b5fd" stroke="#1e293b" stroke-width="1.6"/>
          <rect x="108" y="140" width="18" height="32" fill="#c4b5fd" stroke="#1e293b" stroke-width="1.6"/>
        </svg>`
    },
    {
      id: "house_boat",
      title: "Hus og båt",
      counts: { sirkel: 3, trekant: 4, firkant: 4 },
      svg: `
        <svg viewBox="0 0 220 180" class="sh-scene-svg">
          <rect x="8" y="8" width="204" height="164" fill="#fff" stroke="#94a3b8" stroke-width="2" rx="6"/>
          <circle cx="38" cy="36" r="14" fill="#fde047" stroke="#1e293b" stroke-width="1.6"/>
          <circle cx="145" cy="146" r="7" fill="#fca5a5" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="175" cy="146" r="7" fill="#fca5a5" stroke="#1e293b" stroke-width="1.5"/>
          <polygon points="24,84 62,48 100,84" fill="#fca5a5" stroke="#1e293b" stroke-width="1.6"/>
          <rect x="30" y="84" width="64" height="68" fill="#fef08a" stroke="#1e293b" stroke-width="1.6"/>
          <rect x="38" y="96" width="18" height="18" fill="#bae6fd" stroke="#1e293b" stroke-width="1.5"/>
          <rect x="64" y="114" width="20" height="38" fill="#fdba74" stroke="#1e293b" stroke-width="1.5"/>
          <rect x="122" y="118" width="76" height="20" fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>
          <polygon points="160,46 160,112 126,112" fill="#86efac" stroke="#1e293b" stroke-width="1.6"/>
          <polygon points="164,62 164,112 194,112" fill="#c4b5fd" stroke="#1e293b" stroke-width="1.6"/>
          <polygon points="160,30 178,37 160,44" fill="#fde047" stroke="#1e293b" stroke-width="1.5"/>
        </svg>`
    },
    {
      id: "rocket",
      title: "Rakett og planeter",
      counts: { sirkel: 5, trekant: 4, firkant: 3 },
      svg: `
        <svg viewBox="0 0 210 185" class="sh-scene-svg">
          <rect x="8" y="8" width="194" height="169" fill="#fff" stroke="#94a3b8" stroke-width="2" rx="6"/>
          <circle cx="38" cy="40" r="13" fill="#fde047" stroke="#1e293b" stroke-width="1.6"/>
          <circle cx="172" cy="48" r="11" fill="#c4b5fd" stroke="#1e293b" stroke-width="1.6"/>
          <circle cx="42" cy="138" r="9" fill="#86efac" stroke="#1e293b" stroke-width="1.6"/>
          <polygon points="105,22 83,56 127,56" fill="#fca5a5" stroke="#1e293b" stroke-width="1.6"/>
          <rect x="83" y="56" width="44" height="76" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/>
          <circle cx="105" cy="78" r="9" fill="#93c5fd" stroke="#1e293b" stroke-width="1.5"/>
          <circle cx="105" cy="106" r="9" fill="#93c5fd" stroke="#1e293b" stroke-width="1.5"/>
          <polygon points="83,102 62,132 83,132" fill="#fdba74" stroke="#1e293b" stroke-width="1.6"/>
          <polygon points="127,102 148,132 127,132" fill="#fdba74" stroke="#1e293b" stroke-width="1.6"/>
          <polygon points="93,136 117,136 105,164" fill="#fde047" stroke="#1e293b" stroke-width="1.6"/>
          <rect x="65" y="164" width="80" height="8" fill="#94a3b8" stroke="#1e293b" stroke-width="1.4"/>
          <rect x="152" y="146" width="24" height="26" fill="#bae6fd" stroke="#1e293b" stroke-width="1.5"/>
        </svg>`
    },
    {
      id: "train",
      title: "Tog",
      counts: { sirkel: 4, trekant: 2, firkant: 4 },
      svg: `
        <svg viewBox="0 0 220 175" class="sh-scene-svg">
          <rect x="8" y="8" width="204" height="159" fill="#fff" stroke="#94a3b8" stroke-width="2" rx="6"/>
          <!-- Skorstein (trekant) + damp (sirkel) -->
          <polygon points="48,46 66,46 57,68" fill="#fdba74" stroke="#1e293b" stroke-width="1.6"/>
          <circle cx="54" cy="30" r="9" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/>
          <!-- Lokomotiv: kjele (firkant), førerhus (firkant), vindu (firkant) -->
          <rect x="34" y="68" width="54" height="44" fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>
          <rect x="88" y="46" width="44" height="66" fill="#fca5a5" stroke="#1e293b" stroke-width="1.6"/>
          <rect x="98" y="56" width="24" height="20" fill="#fef08a" stroke="#1e293b" stroke-width="1.5"/>
          <!-- Vogn (firkant) + last (trekant) -->
          <rect x="142" y="76" width="52" height="36" fill="#86efac" stroke="#1e293b" stroke-width="1.6"/>
          <polygon points="146,76 168,48 190,76" fill="#fde047" stroke="#1e293b" stroke-width="1.6"/>
          <!-- 3 hjul (sirkler) -->
          <circle cx="52" cy="126" r="14" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>
          <circle cx="110" cy="126" r="14" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>
          <circle cx="168" cy="126" r="14" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>
        </svg>`
    },
{
      id: "blomst",
      title: "Blomst",
      counts: { sirkel: 5, trekant: 3, firkant: 2 },
      svg: `<svg viewBox="0 0 200 180" class="sh-scene-svg">
        <rect x="8" y="8" width="184" height="164" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="2"/>
        <!-- Stilk og blader tegnes bak blomsten -->
        <rect x="96" y="52" width="8" height="80" fill="#86efac" stroke="#1e293b" stroke-width="1.5"/>
        <polygon points="97,91 65,75 75,105" fill="#86efac" stroke="#1e293b" stroke-width="1.5"/>
        <polygon points="103,105 135,88 125,118" fill="#86efac" stroke="#1e293b" stroke-width="1.5"/>
        <!-- Blomsterhode: fire kronblad og ett sentrum -->
        <circle cx="100" cy="18" r="10" fill="#f9a8d4" stroke="#1e293b" stroke-width="1.5"/>
        <circle cx="124" cy="42" r="10" fill="#f9a8d4" stroke="#1e293b" stroke-width="1.5"/>
        <circle cx="100" cy="66" r="10" fill="#f9a8d4" stroke="#1e293b" stroke-width="1.5"/>
        <circle cx="76" cy="42" r="10" fill="#f9a8d4" stroke="#1e293b" stroke-width="1.5"/>
        <circle cx="100" cy="42" r="13" fill="#fde047" stroke="#1e293b" stroke-width="1.6"/>
        <!-- Potte: ett trapes og stilken er to firkanter -->
        <polygon points="54,132 146,132 136,158 64,158" fill="#fdba74" stroke="#1e293b" stroke-width="1.5"/>
      </svg>`
    },


{
  id: "ice_cream",
  title: "Iskrem",
  counts: { sirkel: 3, trekant: 1, firkant: 3 },
  svg: `<svg viewBox="0 0 200 180" class="sh-scene-svg">
    <rect x="8" y="8" width="184" height="164" rx="6"
      fill="#fff" stroke="#94a3b8" stroke-width="2"/>

    <!-- Kjeksen: tydelig, lukket trekant -->
    <polygon points="62,88 138,88 100,158"
      fill="#fbbf24" stroke="#1e293b" stroke-width="1.6"/>

    <!-- Tre iskuler -->
    <circle cx="78" cy="66" r="23"
      fill="#f9a8d4" stroke="#1e293b" stroke-width="1.6"/>

    <circle cx="122" cy="66" r="23"
      fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>

    <circle cx="100" cy="39" r="23"
      fill="#fde68a" stroke="#1e293b" stroke-width="1.6"/>

    <!-- Tre firkanter -->
    <rect x="24" y="28" width="24" height="18"
      fill="#86efac" stroke="#1e293b" stroke-width="1.5"/>

    <rect x="152" y="28" width="24" height="18"
      fill="#c4b5fd" stroke="#1e293b" stroke-width="1.5"/>

    <rect x="22" y="132" width="28" height="20"
      fill="#fdba74" stroke="#1e293b" stroke-width="1.5"/>

    <!-- Tegn trekantens øverste kant på nytt -->
    <path d="M 62,88 L 138,88"
      fill="none" stroke="#1e293b" stroke-width="1.6"/>
  </svg>`
},

    {
      id: "castle",
      title: "Slott",
      counts: { sirkel: 1, trekant: 4, firkant: 6 },
      svg: `<svg viewBox="0 0 220 180" class="sh-scene-svg">
        <rect x="8" y="8" width="204" height="164" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="2"/>
        <!-- Tårn og hovedbygning uten skjulte former -->
        <rect x="28" y="88" width="28" height="64" fill="#c4b5fd" stroke="#1e293b" stroke-width="1.6"/>
        <rect x="164" y="88" width="28" height="64" fill="#c4b5fd" stroke="#1e293b" stroke-width="1.6"/>
        <rect x="56" y="68" width="108" height="84" fill="#bfdbfe" stroke="#1e293b" stroke-width="1.6"/>
        <!-- Dør og vinduer -->
        <rect x="86" y="112" width="48" height="40" fill="#fdba74" stroke="#1e293b" stroke-width="1.6"/>
        <rect x="68" y="88" width="20" height="22" fill="#fef08a" stroke="#1e293b" stroke-width="1.5"/>
        <rect x="132" y="88" width="20" height="22" fill="#fef08a" stroke="#1e293b" stroke-width="1.5"/>
        <!-- Fire trekantede tak -->
        <polygon points="28,88 42,48 56,88" fill="#fca5a5" stroke="#1e293b" stroke-width="1.6"/>
        <polygon points="56,68 80,32 104,68" fill="#fca5a5" stroke="#1e293b" stroke-width="1.6"/>
        <polygon points="116,68 140,32 164,68" fill="#fca5a5" stroke="#1e293b" stroke-width="1.6"/>
        <polygon points="164,88 178,48 192,88" fill="#fca5a5" stroke="#1e293b" stroke-width="1.6"/>
        <circle cx="110" cy="20" r="10" fill="#fde047" stroke="#1e293b" stroke-width="1.5"/>
      </svg>`
    },
    {
      id: "fish",
      title: "Fisk",
      counts: { sirkel: 4, trekant: 3, firkant: 2 },
      svg: `<svg viewBox="0 0 220 170" class="sh-scene-svg">
        <rect x="8" y="8" width="204" height="154" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="2"/>
        <!-- Hale og finner bak kroppen -->
        <polygon points="52,84 18,55 18,113" fill="#fca5a5" stroke="#1e293b" stroke-width="1.6"/>
        <polygon points="94,55 112,28 130,55" fill="#86efac" stroke="#1e293b" stroke-width="1.5"/>
        <polygon points="94,113 112,140 130,113" fill="#86efac" stroke="#1e293b" stroke-width="1.5"/>
        <!-- Kroppen dekker bare festepunktene til finner og hale -->
        <ellipse cx="105" cy="84" rx="58" ry="35" fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>
        <!-- Øye og to bobler -->
        <circle cx="145" cy="76" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.5"/>
        <circle cx="146" cy="76" r="3" fill="#1e293b"/>
        <circle cx="76" cy="82" r="5" fill="#fde047" stroke="#1e293b" stroke-width="1.3"/>
        <circle cx="94" cy="96" r="5" fill="#fde047" stroke="#1e293b" stroke-width="1.3"/>
        <!-- To firkanter nederst -->
        <rect x="24" y="132" width="24" height="14" fill="#c4b5fd" stroke="#1e293b" stroke-width="1.4"/>
        <rect x="172" y="132" width="24" height="14" fill="#c4b5fd" stroke="#1e293b" stroke-width="1.4"/>
      </svg>`
    },


{
  id: "car",
  title: "Bil",
  counts: { sirkel: 2, trekant: 0, firkant: 5 },
  svg: `<svg viewBox="0 0 220 170" class="sh-scene-svg">
    <rect x="8" y="8" width="204" height="154"
      fill="#fff" stroke="#94a3b8" stroke-width="2" rx="6"/>

    <!-- Karosseri -->
    <rect x="25" y="80" width="170" height="44"
      fill="#f87171" stroke="#1e293b" stroke-width="1.7"/>

    <!-- Førerhus -->
    <rect x="62" y="38" width="100" height="42"
      fill="#93c5fd" stroke="#1e293b" stroke-width="1.7"/>

    <!-- Vinduer -->
    <rect x="69" y="45" width="39" height="28"
      fill="#dbeafe" stroke="#1e293b" stroke-width="1.5"/>

    <rect x="116" y="45" width="39" height="28"
      fill="#dbeafe" stroke="#1e293b" stroke-width="1.5"/>

    <!-- Grill -->
    <rect x="177" y="91" width="11" height="18"
      fill="#fde68a" stroke="#1e293b" stroke-width="1.5"/>

    <!-- Hjul -->
    <circle cx="62" cy="126" r="16"
      fill="#64748b" stroke="#1e293b" stroke-width="1.7"/>

    <circle cx="158" cy="126" r="16"
      fill="#64748b" stroke="#1e293b" stroke-width="1.7"/>

  </svg>`
},


    {
      id: "house_tree",
      title: "Hus og tre",
      counts: { sirkel: 4, trekant: 1, firkant: 4 },
      svg: `<svg viewBox="0 0 220 180" class="sh-scene-svg">
        <rect x="8" y="8" width="204" height="164" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="2"/>
        <!-- Sol -->
        <circle cx="178" cy="34" r="15" fill="#fde047" stroke="#1e293b" stroke-width="1.5"/>
        <!-- Hus -->
        <polygon points="28,82 72,42 116,82" fill="#fca5a5" stroke="#1e293b" stroke-width="1.6"/>
        <rect x="38" y="82" width="68" height="66" fill="#fef08a" stroke="#1e293b" stroke-width="1.6"/>
        <rect x="48" y="94" width="18" height="18" fill="#93c5fd" stroke="#1e293b" stroke-width="1.4"/>
        <rect x="78" y="112" width="18" height="36" fill="#fdba74" stroke="#1e293b" stroke-width="1.4"/>
        <!-- Tre: stamme bak kronen -->
        <rect x="154" y="92" width="16" height="56" fill="#b45309" stroke="#1e293b" stroke-width="1.5"/>
        <circle cx="162" cy="68" r="27" fill="#86efac" stroke="#1e293b" stroke-width="1.5"/>
        <circle cx="140" cy="76" r="17" fill="#86efac" stroke="#1e293b" stroke-width="1.5"/>
        <circle cx="184" cy="76" r="17" fill="#86efac" stroke="#1e293b" stroke-width="1.5"/>
      </svg>`
    }
],

  // 2. Prikkeark – Tell/tegn former på prikkeark
  // Hver linje er [x1, y1, x2, y2].
  dotGrids: [
{
      id: "boat_house",
      counts: { trekanter: 2, kvadrater: 1, rektangler: 2 },
      lines: [[1,4,3,1],[3,1,5,4],[5,4,1,4],[5,4,7,1],[7,1,9,4],[9,4,5,4],[10,1,13,1],[13,1,13,4],[13,4,10,4],[10,4,10,1],[1,5,5,5],[5,5,5,6],[5,6,1,6],[1,6,1,5],[10,5,14,5],[14,5,14,6],[14,6,10,6],[10,6,10,5]]
    },
    {
      id: "tower_kite",
      counts: { trekanter: 3, kvadrater: 2, rektangler: 1 },
      lines: [[0,3,2,1],[2,1,4,3],[4,3,0,3],[6,3,8,1],[8,1,10,3],[10,3,6,3],[10,3,12,1],[12,1,14,3],[14,3,10,3],[2,4,4,4],[4,4,4,6],[4,6,2,6],[2,6,2,4],[10,4,12,4],[12,4,12,6],[12,6,10,6],[10,6,10,4],[5,4,9,4],[9,4,9,6],[9,6,5,6],[5,6,5,4]]
    },
    {
      id: "arrow_flags",
      counts: { trekanter: 1, kvadrater: 2, rektangler: 2 },
      lines: [[1,1,3,3],[3,3,1,5],[1,5,1,1],[5,1,7,1],[7,1,7,3],[7,3,5,3],[5,3,5,1],[9,1,11,1],[11,1,11,3],[11,3,9,3],[9,3,9,1],[12,1,14,1],[14,1,14,4],[14,4,12,4],[12,4,12,1],[2,5,6,5],[6,5,6,6],[6,6,2,6],[2,6,2,5]]
    },
{
      id: "rocket_dots",
      counts: { trekanter: 3, kvadrater: 0, rektangler: 1 },
      lines: [[7,0,5,2],[5,2,9,2],[9,2,7,0],[5,2,5,5],[9,2,9,5],[5,5,9,5],[5,4,3,6],[3,6,5,6],[5,6,5,4],[9,4,11,6],[11,6,9,6],[9,6,9,4]]
    },
    {
      id: "sailboat",
      counts: { trekanter: 2, kvadrater: 0, rektangler: 0 },
      lines: [[7,0,7,4],[7,1,3,4],[3,4,7,4],[7,1,11,4],[11,4,7,4],[3,4,3,6],[3,6,11,6],[11,6,11,4],[11,4,3,4]]
    },
    {
      id: "gift",
      counts: { trekanter: 2, kvadrater: 0, rektangler: 2 },
      lines: [[4,3,10,3],[10,3,10,6],[10,6,4,6],[4,6,4,3],[4,3,7,1],[7,1,7,3],[7,3,10,1],[10,1,7,1],[7,3,7,6]]
    },
    {
      id: "flag",
      counts: { trekanter: 0, kvadrater: 0, rektangler: 2 },
      lines: [[3,0,3,6],[3,1,9,1],[9,1,9,3],[9,3,3,3],[3,4,7,4],[7,4,7,6],[7,6,3,6],[3,6,3,4]]
    },

{
  id: "house_two",
  counts: { trekanter: 2, kvadrater: 0, rektangler: 3 },
  lines: [[1,3,4,1],[4,1,7,3],[1,3,7,3],[2,3,2,6],[2,6,6,6],[6,6,6,3],[6,3,2,3],[3,4,4,4],[4,4,4,6],[4,6,3,6],[3,6,3,4],[9,3,12,1],[12,1,14,3],[14,3,9,3],[9,3,9,6],[9,6,14,6],[14,6,14,3]]
},

    {
      id: "diamond",
      counts: { trekanter: 4, kvadrater: 0, rektangler: 0 },
      lines: [[7,0,11,3],[11,3,7,6],[7,6,3,3],[3,3,7,0],[7,0,7,6],[3,3,11,3]]
    }
],

  // 3. Hvilken figur skal ut?
  // svgs inneholder fire SVG-figurer. oddIndex er riktig svar (0–3).
  oddOneOut: [
{
      rule: "Tre mangekanter og én sirkel",
      oddIndex: 2,
      svgs: [
        `<polygon points="15,52 45,14 75,52" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="20,16 72,18 46,35 74,52 18,48" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<ellipse cx="45" cy="34" rx="26" ry="19" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="18,16 36,36 74,34 32,52" fill="none" stroke="#1e293b" stroke-width="2"/>`
      ]
    },
    {
      rule: "Tre lukkede sirkler og én åpen kurve",
      oddIndex: 2,
      svgs: [
        `<circle cx="45" cy="34" r="20" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<ellipse cx="45" cy="34" rx="24" ry="18" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<path d="M 62,23 A 20,20 0 1,0 62,45" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<circle cx="45" cy="34" r="17" fill="none" stroke="#1e293b" stroke-width="2"/>`
      ]
    },
    {
      rule: "Tre trekanter og én femkant",
      oddIndex: 3,
      svgs: [
        `<polygon points="22,14 22,52 68,52" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="22,16 68,16 45,52" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="22,34 66,14 54,34 66,52" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="45,13 68,29 59,52 31,52 22,29" fill="none" stroke="#1e293b" stroke-width="2"/>`
      ]
    },
    {
      rule: "Tre firkanter og én figur med buet kant",
      oddIndex: 1,
      svgs: [
        `<polygon points="20,16 32,38 74,48 20,48" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<path d="M 24,16 L 66,16 L 66,52 L 24,52 Q 48,34 24,16 Z" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<rect x="32" y="12" width="26" height="44" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="34,14 68,26 68,52 34,52 20,33" fill="none" stroke="#1e293b" stroke-width="2"/>`
      ]
    },
    {
      rule: "Tre figurer med rette kanter og én halvsirkel",
      oddIndex: 0,
      svgs: [
        `<path d="M 20,46 A 25,25 0 0,1 70,46 Z" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<rect x="23" y="16" width="44" height="36" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="45,12 72,34 45,54 18,34" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="28,16 62,16 72,50 18,50" fill="none" stroke="#1e293b" stroke-width="2"/>`
      ]
    },
{
      rule: "Tre store figurer og én liten figur",
      oddIndex: 1,
      svgs: [
        `<circle cx="45" cy="34" r="23" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<circle cx="45" cy="34" r="9" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<rect x="22" y="11" width="46" height="46" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="45,10 70,55 20,55" fill="none" stroke="#1e293b" stroke-width="2"/>`
      ]
    },
{
      rule: "Tre figurer med hjørner og én sirkel",
      oddIndex: 3,
      svgs: [
        `<polygon points="45,10 70,55 20,55" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<rect x="23" y="12" width="44" height="44" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="45,10 68,27 59,55 31,55 22,27" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<circle cx="45" cy="34" r="22" fill="none" stroke="#1e293b" stroke-width="2"/>`
      ]
    },
{
      rule: "Tre figurer med fire sider og én med tre sider",
      oddIndex: 2,
      svgs: [
        `<rect x="23" y="14" width="44" height="40" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="20,20 65,14 72,50 27,56" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="45,10 70,56 20,56" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="24,14 66,14 66,54 24,54" fill="none" stroke="#1e293b" stroke-width="2"/>`
      ]
    },
{
      rule: "Tre figurer som peker oppover og én som peker nedover",
      oddIndex: 3,
      svgs: [
        `<polygon points="45,10 70,55 20,55" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="45,10 70,55 20,55" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="45,10 70,55 20,55" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<polygon points="20,12 70,12 45,58" fill="none" stroke="#1e293b" stroke-width="2"/>`
      ]
    },
{
      rule: "Tre like store sirkler og én oval",
      oddIndex: 0,
      svgs: [
        `<ellipse cx="45" cy="34" rx="27" ry="13" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<circle cx="45" cy="34" r="19" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<circle cx="45" cy="34" r="19" fill="none" stroke="#1e293b" stroke-width="2"/>`,
        `<circle cx="45" cy="34" r="19" fill="none" stroke="#1e293b" stroke-width="2"/>`
      ]
    }
],

  // 4. Plane figurer (2D)
  // SVG-fragmentene tegnes i viewBox="0 0 94 70".
shapes2D: [
    { name: "Åttekant", img: "figurer/attekant.png" },
    { name: "Kvadrat", img: "figurer/kvadrat.png" },
    { name: "Oval", img: "figurer/oval.png" },
    { name: "Parallellogram", img: "figurer/parallellogram.png" },
    { name: "Rektangel", img: "figurer/rektangel.png" },
    { name: "Rombe", img: "figurer/rombe.png" },
    { name: "Sekskant", img: "figurer/sekskant.png" },
    { name: "Sirkel", img: "figurer/sirkel.png" },
    { name: "Trapes", img: "figurer/trapes.png" }
  ],

  // 5. Romfigurer (3D)
  // SVG-fragmentene tegnes i viewBox="0 0 94 70".
shapes3D: [
    { name: "Halvkule", img: "figurer/halvkule.png" },
    { name: "Kjegle", img: "figurer/kjegle.png" },
    { name: "Kube", img: "figurer/kube.png" },
    { name: "Kule", img: "figurer/kule.png" },
    { name: "Prisme", img: "figurer/prisme.png" },
    { name: "Pyramide", img: "figurer/pyramide.png" },
    { name: "Sylinder", img: "figurer/sylinder.png" },
    { name: "Tetraeder", img: "figurer/tetraeder.png" },
    { name: "Trekantet prisme", img: "figurer/trekantet_prisme.png" }
  ]
};
