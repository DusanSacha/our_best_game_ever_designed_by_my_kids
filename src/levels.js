// Definice levelů – všechny rozměry jsou v pixelech herního světa.

export const VIEW_W = 900;
export const VIEW_H = 450;
export const GROUND_Y = 380;

export const PLAYER = {
  width: 30,
  standHeight: 50,
  crouchHeight: 26,
};

export const LEVELS = [
  {
    id: 1,
    theme: 'meadow',
    worldW: 2560,
    startX: 80,
    // Ostré bodáky na zemi – nutno přeskočit. count = počet bodáků (výchozí 5).
    spikes: [
      { x: 520, width: 80, height: 32 },
      // Malé překážky s jediným bodákem.
      { x: 1250, width: 24, height: 32, count: 1 },
      { x: 1580, width: 24, height: 32, count: 1 },
    ],
    // Visící trám s ostny – nutno podlézt přikrčený. count = počet ostnů (výchozí 9).
    // clearance = volná výška pod trámem (víc než přikrčený, míň než stojící panáček).
    beams: [
      { x: 950, width: 180, clearance: 38, thickness: 34 },
      // Malé trámy s jediným ostnem.
      { x: 1440, width: 40, clearance: 38, thickness: 34, count: 1 },
      { x: 1770, width: 40, clearance: 38, thickness: 34, count: 1 },
    ],
    // Cvakačka – ostré čelisti se každé 2 sekundy secvaknou, nutno proběhnout, když je otevřeno.
    crushers: [{ x: 1950, width: 60, period: 2 }],
    platforms: [],
    // Pistolka, kterou si panáček sebere.
    pistol: { x: 2160 },
    // Žebřík vedoucí dolů do levelu 2.
    ladderDown: { x: 2340, width: 50 },
    hints: [
      { text: 'START', x: 95, y: 300 },
      { text: '↑ jump over!', x: 560, y: 290 },
      { text: '↓ crawl under!', x: 1040, y: 230 },
      { text: '↑ ↓ ↑ ↓', x: 1520, y: 230 },
      { text: 'run through!', x: 1980, y: 250 },
      { text: 'pistol', x: 2172, y: 320 },
      { text: '↓ climb down', x: 2365, y: 290 },
    ],
  },
  {
    id: 2,
    theme: 'cave',
    worldW: 1900,
    startX: 60,
    spikes: [],
    beams: [],
    crushers: [],
    // Žebřík, kterým panáček přišel shora.
    entryLadder: { x: 50, width: 50 },
    // Pavouk hlídkuje mezi minX a maxX.
    spider: { x: 850, minX: 600, maxX: 1060, width: 64, height: 38, speed: 110, hp: 3 },
    // Pavučina blokuje cestu, dokud pavouk žije.
    web: { x: 1140, width: 40 },
    // Plošinky, na které se dá vyskočit (top = horní hrana).
    platforms: [
      { x: 1250, width: 110, top: 285 },
      { x: 1410, width: 110, top: 180 },
    ],
    // Klíč nahoře na plošince (id = předmět, který panáček dostane do inventáře).
    pickups: [{ id: 'key', x: 1455, y: 140, message: 'You got the key! Now open the door.' }],
    // Zamčené dveře – otevřou se klíčem 'key' a vedou do levelu 3.
    door: { x: 1700, width: 60, height: 110, lock: 'key' },
    hints: [
      { text: 'Space = shoot', x: 260, y: 260 },
      { text: 'Shoot the spider!', x: 830, y: 230 },
      { text: 'Jump for the key!', x: 1310, y: 120 },
      { text: 'DOOR', x: 1730, y: 250 },
    ],
  },
  {
    id: 3,
    theme: 'vault',
    worldW: 2450,
    startX: 60,
    spikes: [
      { x: 330, width: 80, height: 32 },
      { x: 650, width: 80, height: 32 },
      { x: 1910, width: 48, height: 32, count: 3 },
    ],
    beams: [{ x: 1350, width: 130, clearance: 38, thickness: 34 }],
    crushers: [{ x: 1600, width: 60, period: 2 }],
    platforms: [
      { x: 470, width: 110, top: 285 },
      { x: 1000, width: 110, top: 285 },
      { x: 1160, width: 110, top: 190 },
      { x: 1740, width: 110, top: 260 },
    ],
    // Zlaté cihličky – všechny 3 jsou potřeba, aby šla truhla otevřít.
    goldBars: [
      { x: 510, y: 255 },
      { x: 1200, y: 160 },
      // Pod trámem – sebere se jen přikrčený.
      { x: 1400, y: 368 },
    ],
    // Předměty k sebrání – dva klíče, truhlu otevírá jen jeden z nich.
    pickups: [
      { id: 'key-gold', x: 850, y: 350, message: 'You got the gold key! (Q = switch item)' },
      { id: 'key-silver', x: 1785, y: 230, message: 'You got the silver key! (Q = switch item)' },
    ],
    // Truhla – otevře se jen se všemi cihličkami a se správným klíčem v ruce.
    chest: { x: 2080, width: 70, key: 'key-silver' },
    // Východ z levelu – otevře se, až se otevře truhla.
    door: { x: 2250, width: 60, height: 110, lock: 'chest' },
    hints: [
      { text: 'Collect 3 gold bars and 2 keys!', x: 250, y: 220 },
      { text: 'Q = switch item', x: 870, y: 290 },
      { text: '↓ crawl & grab!', x: 1415, y: 230 },
      { text: 'TREASURE', x: 2115, y: 290 },
      { text: 'EXIT', x: 2280, y: 250 },
    ],
  },
  {
    id: 4,
    theme: 'night',
    worldW: 2250,
    startX: 60,
    spikes: [],
    beams: [],
    // Stejná cvakačka jako v levelu 1.
    crushers: [{ x: 350, width: 60, period: 2 }],
    platforms: [],
    pickups: [
      // Starý klíč – zatím k ničemu neslouží.
      { id: 'key-old', x: 560, y: 350, message: 'An old key... what could it open?' },
      // Diamant těsně před jámou.
      { id: 'diamond', x: 905, y: 300, message: 'You found a diamond! 💎' },
      // Brýle, se kterými jsou vidět duchové.
      { id: 'glasses', x: 1330, y: 350, message: 'Magic glasses on – now you can see ghosts!' },
    ],
    // Jáma – zakryje se, když panáček chytí šňůru (E) a odtáhne ji doleva.
    // cordX = kde visí šňůra, pull = o kolik pixelů je potřeba šňůru odtáhnout.
    pit: { x: 960, width: 280, cordX: 800, pull: 100 },
    // Neviditelní duchové – pohyb: x = x + ax·sin(t·speed + phase), y = y + ay·sin(…).
    ghosts: [
      // Vznáší se nahoru a dolů – projdi pod ním, když je nahoře.
      { x: 1560, y: 260, ax: 0, ay: 90, speed: 1.6, phase: 0 },
      // Létá sem a tam ve výšce hlavy – podlez ho přikrčený.
      { x: 1820, y: 328, ax: 110, ay: 0, speed: 1.3, phase: 1 },
    ],
    // Východ – otevřený (bez zámku).
    door: { x: 2100, width: 60, height: 110 },
    hints: [
      { text: 'run through!', x: 380, y: 250 },
      { text: 'E = grab the cord', x: 780, y: 230 },
      { text: 'then walk left ←', x: 780, y: 255 },
      { text: 'Something spooky is here...', x: 1600, y: 120 },
      { text: 'EXIT', x: 2130, y: 250 },
    ],
  },
  {
    id: 5,
    theme: 'meadow',
    worldW: 2250,
    startX: 60,
    spikes: [],
    beams: [],
    crushers: [],
    platforms: [{ x: 1760, width: 110, top: 285 }],
    // Balvan – nejde přeskočit ani obejít. Trčí z něj šňůrka (volný konec u cordX);
    // když ji panáček chytí (E) a odtáhne o `pull` px doleva, balvan se odvalí. Záměrně bez nápovědy.
    boulder: { x: 400, width: 130, height: 160, cordX: 375, pull: 80 },
    pickups: [
      { id: 'sword', x: 760, y: 350, message: 'You got a sword! Space = swing' },
      { id: 'medkit', x: 1600, y: 350, message: 'You got a first aid kit!' },
      { id: 'chicken', x: 1800, y: 255, message: 'You got a chicken! 🍗' },
    ],
    // Duchové, se kterými se musí bojovat mečem. hp = počet zásahů.
    foes: [
      { x: 1080, y: 345, hp: 2 },
      { x: 1280, y: 345, hp: 2 },
    ],
    // Duchovská bariéra – zmizí, až jsou oba duchové poraženi.
    ghostGate: { x: 1450, width: 30 },
    // Oheň – vlož do něj kuře (E), vzniknou nugetky a otevře se žebřík dolů.
    fire: { x: 2040, width: 60 },
    // Žebřík dolů do dalšího levelu – skrytý, dokud panáček nedostane nugetky.
    ladderDown: { x: 2150, width: 50, hidden: true },
    hints: [
      { text: 'Defeat the ghosts!', x: 1180, y: 200 },
      { text: 'campfire', x: 2070, y: 270 },
    ],
  },
  {
    id: 6,
    theme: 'jungle',
    worldW: 2500,
    startX: 60,
    spikes: [],
    beams: [],
    crushers: [],
    platforms: [],
    // Gorila hází kameny. hp = počet zásahů (mečem i pistolkou), throwEvery = sekundy mezi hody.
    gorilla: { x: 650, width: 90, height: 130, hp: 5, throwEvery: 1.7 },
    // Poraněný pejsek a veselé kočičky, přes které nejde projít (wallX).
    // Pejskovi je potřeba dát lékárničku nebo Chicken McNuggets (E) – pak všichni utečou.
    animals: { dogX: 1220, cats: [1330, 1380, 1430], wallX: 1305 },
    // Mimino a hra „Donner, Wetter, Blitz“: od startovní čáry (startX) se smí jít jen při
    // „Donner“ a „Wetter“; kdo se při „BLITZ“ pohne, vrací se na start. Vyhrává dotek mimina.
    babyGame: { startX: 1650, babyX: 2100 },
    door: { x: 2350, width: 60, height: 110 },
    hints: [
      { text: 'Hit the gorilla 5 times!', x: 400, y: 200 },
      { text: '(sword or pistol)', x: 400, y: 225 },
      { text: 'Go on DONNER & WETTER', x: 1650, y: 190 },
      { text: 'freeze on BLITZ!', x: 1650, y: 215 },
      { text: 'EXIT', x: 2380, y: 250 },
    ],
  },
  {
    id: 7,
    theme: 'cave',
    worldW: 2150,
    startX: 60,
    spikes: [],
    beams: [],
    crushers: [],
    platforms: [],
    // Čtyři páčky (E). action: 'lava' = otevře se propadlo do lávy, 'rock' = spadne kámen,
    // 'nothing' = nic, 'gate' = otevře mříž a pustí panáčka dál.
    levers: [
      { x: 300, action: 'lava' },
      { x: 410, action: 'rock' },
      { x: 520, action: 'nothing' },
      { x: 630, action: 'gate' },
    ],
    // Mříž, kterou otevře čtvrtá páčka.
    gate: { x: 760, width: 30 },
    ladders: [
      // Žebřík zpátky do levelu 4 – nemusí se použít, dá se přejít.
      { x: 950, width: 50, to: 4 },
      // Žebřík do levelu 8 – objeví se, až panáček sní rajčatovou polévku.
      { x: 1960, width: 50, hidden: true },
    ],
    // Zlý panáček na vysoké plošině hází kameny – nejde zabít, je potřeba proběhnout.
    // top = výška plošiny (horní hrana), range = na jakou vzdálenost hází.
    baddie: { x: 1350, width: 90, top: 230, throwEvery: 1.1, range: 550 },
    pickups: [{ id: 'soup', x: 1790, y: 355, message: 'Tomato soup! Hold it and press E to eat.' }],
    hints: [
      { text: 'Pick the right lever...', x: 465, y: 200 },
      { text: '↓ Level 4', x: 975, y: 280 },
    ],
  },
];
