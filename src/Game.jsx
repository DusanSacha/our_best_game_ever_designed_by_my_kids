import { useCallback, useEffect, useRef, useState } from 'react';
import { VIEW_W, VIEW_H, GROUND_Y, PLAYER, LEVELS } from './levels.js';
import {
  drawBackground,
  drawGround,
  drawSpikes,
  drawBeam,
  drawLadderHole,
  drawLadderTop,
  drawEntryLadder,
  drawPistolPickup,
  drawWeb,
  drawCrusher,
  drawPlatform,
  drawPickup,
  drawPit,
  drawCord,
  drawGhost,
  drawBoulder,
  drawGhostGate,
  drawFire,
  drawGorilla,
  drawStones,
  drawAnimals,
  drawBabyGame,
  drawLever,
  drawLavaHole,
  drawGate,
  drawBaddie,
  drawFallingRock,
  drawGoldBar,
  drawChest,
  drawDoor,
  drawSpider,
  drawPlayer,
  drawBullets,
  drawHints,
  drawHud,
} from './draw.js';

const GRAVITY = 1900;
const JUMP_SPEED = 720;
const WALK_SPEED = 260;
const CROUCH_SPEED = 120;
const BULLET_SPEED = 650;
const SHOOT_COOLDOWN = 0.3;
const DESCEND_SPEED = 140;

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

// Hitboxy jsou lehce zmenšené, aby kolize působila férově.
const spikeBox = (s) => ({ x: s.x + 8, y: GROUND_Y - s.height + 10, w: s.width - 16, h: s.height - 10 });
const beamBox = (b) => ({ x: b.x, y: 0, w: b.width, h: GROUND_Y - b.clearance });
const pistolBox = (p) => ({ x: p.x - 5, y: GROUND_Y - 40, w: 35, h: 40 });
const ladderBox = (l) => ({ x: l.x + 5, y: GROUND_Y - 60, w: l.width - 10, h: 60 });
const spiderBox = (s) => ({ x: s.x + 6, y: GROUND_Y - s.height, w: s.width - 12, h: s.height });
const keyBox = (k) => ({ x: k.x - 10, y: k.y - 15, w: 40, h: 30 });
const goldBox = (g) => ({ x: g.x - 5, y: g.y - 15, w: 40, h: 30 });
const chestBox = (c) => ({ x: c.x, y: GROUND_Y - 50, w: c.width, h: 50 });

// Duch se vznáší po sinusovce kolem bodu (x, y).
function ghostPos(g, t) {
  const s = Math.sin(t * g.speed + g.phase);
  return { x: g.x + g.ax * s, y: g.y + g.ay * s, dir: g.ax * Math.cos(t * g.speed + g.phase) >= 0 ? 1 : -1 };
}
const ghostBox = (pos) => ({ x: pos.x - 16, y: pos.y - 18, w: 32, h: 36 });
const doorwayBox = (d) => ({ x: d.x + 20, y: GROUND_Y - d.height, w: d.width - 20, h: d.height });

// Cvakačka: v každém cyklu (2 s) je ~1,3 s otevřená, pak se rychle secvakne,
// chvíli zůstane zavřená a zase se otevře. Před secvaknutím bliká výstražné světlo.
const OPEN_TOP_TIP = 140; // hroty horní čelisti v otevřeném stavu (nad hlavou i při skoku)
const CLOSED_TOP_TIP = GROUND_Y - 40;
const CLOSED_BOTTOM_TIP = GROUND_Y - 56;
function crusherJaws(c, t) {
  const ph = t % c.period;
  const k = c.period / 2;
  let close;
  if (ph < 1.3 * k) close = 0;
  else if (ph < 1.45 * k) close = (ph - 1.3 * k) / (0.15 * k);
  else if (ph < 1.8 * k) close = 1;
  else close = 1 - (ph - 1.8 * k) / (0.2 * k);
  return {
    topTip: OPEN_TOP_TIP + (CLOSED_TOP_TIP - OPEN_TOP_TIP) * close,
    bottomTip: GROUND_Y + 2 + (CLOSED_BOTTOM_TIP - GROUND_Y - 2) * close,
    warn: ph > 0.9 * k && ph < 1.3 * k && Math.floor(ph * 10) % 2 === 0,
  };
}
function crusherBoxes(c, t) {
  const j = crusherJaws(c, t);
  const boxes = [{ x: c.x + 4, y: 0, w: c.width - 8, h: j.topTip - 4 }];
  if (j.bottomTip < GROUND_Y - 6) {
    boxes.push({ x: c.x + 4, y: j.bottomTip + 4, w: c.width - 8, h: GROUND_Y - j.bottomTip - 4 });
  }
  return boxes;
}

function createPlayer(level) {
  return {
    x: level.startX,
    y: GROUND_Y - PLAYER.standHeight,
    w: PLAYER.width,
    h: PLAYER.standHeight,
    vx: 0,
    vy: 0,
    onGround: true,
    crouching: false,
    facing: 1,
    walkPhase: 0,
  };
}

// Názvy předmětů pro hlášky.
const ITEM_NAMES = {
  pistol: 'pistol',
  key: 'key',
  'key-gold': 'gold key',
  'key-silver': 'silver key',
  'key-old': 'old key',
  diamond: 'diamond',
  glasses: 'glasses',
  sword: 'sword',
  medkit: 'first aid kit',
  chicken: 'chicken',
  nuggets: 'Chicken McNuggets',
};

const SWORD_TIME = 0.25; // jak dlouho trvá máchnutí mečem
const SWORD_COOLDOWN = 0.45;
const SWORD_REACH = 50;
const FOE_SPEED = 75;
const FOE_SIGHT = 450; // na jakou vzdálenost duch panáčka zpozoruje a letí k němu
const COOK_TIME = 1.5;

const STONE_GRAVITY = 900;
const ANIMALS_RUN_SPEED = 320;

// Hra „Donner, Wetter, Blitz“
const BLITZ_GRACE = 0.2; // krátká chvilka na reakci po zaznění BLITZ
const BABY_HEAR_DIST = 750; // na jakou vzdálenost je mimino slyšet
const babyBox = (b) => ({ x: b.babyX, y: GROUND_Y - 62, w: 50, h: 62 });
const BABY_WORDS = { donner: 'Donner', wetter: 'Wetter', blitz: 'Blitz!' };
const randRange = (a, b) => a + Math.random() * (b - a);

// Mimino slova i říká – přes hlasovou syntézu prohlížeče (pokud ji umí), vysokým dětským hlasem.
function say(word) {
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(word);
  u.lang = 'de-DE';
  u.pitch = 2;
  u.rate = 1.3;
  synth.speak(u);
}
const gorillaBox = (g) => ({ x: g.x + 10, y: GROUND_Y - g.height, w: g.width - 20, h: g.height });
const stoneBox = (s) => ({ x: s.x - 8, y: s.y - 8, w: 16, h: 16 });

const LEVER_REACH = 25;
const rockBox = (r) => ({ x: r.x - 28, y: r.y - 26, w: 56, h: 52 });
// Zlý panáček stojí uprostřed horní hrany své plošiny.
const baddieHand = (b) => ({ x: b.x + b.width / 2, y: b.top - 45 });

// Kámen hozený z (x0, y0) tak, aby dopadl zhruba tam, kam panáček míří.
function throwStone(w, x0, y0, p, maxVx = 520) {
  const vy = -380 - Math.random() * 160;
  const tFly = (-vy + Math.sqrt(vy * vy + 2 * STONE_GRAVITY * (GROUND_Y - y0))) / STONE_GRAVITY;
  const target = p.x + p.w / 2 + p.vx * 0.25;
  const vx = Math.max(-maxVx, Math.min(maxVx, (target - x0) / tFly));
  w.stones.push({ x: x0, y: y0, vx, vy, rot: 0 });
}

const boulderBox = (b) => ({ x: b.x, y: GROUND_Y - b.height, w: b.width, h: b.height });
const foePos = (f) => ({ x: f.x, y: f.y + Math.sin(f.bob * 3) * 6, dir: f.dir });
const near = (p, x, dist) => Math.abs(p.x + p.w / 2 - x) < dist;

// Inventář: w.items = seznam předmětů, w.held = index předmětu, který panáček drží v ruce.
const heldItem = (w) => w.items[w.held] ?? null;

function addItem(w, item) {
  w.items.push(item);
  w.held = w.items.length - 1; // nově sebraný předmět si panáček vezme do ruky
}

function removeItem(w, item) {
  const wasHeld = heldItem(w) === item;
  w.items = w.items.filter((i) => i !== item);
  if (wasHeld || w.held >= w.items.length) w.held = w.items.length - 1;
}

// Objeví skryté žebříky (po splnění úkolu v levelu).
function revealLadders(w) {
  w.revealed = true;
  w.ladders.forEach((l) => (l.open = true));
}

function createWorld(levelIndex, items = []) {
  const level = LEVELS[levelIndex];
  return {
    levelIndex,
    level,
    player: createPlayer(level),
    items: [...items],
    held: items.length - 1,
    startItems: [...items],
    pickups: (level.pickups ?? []).map((k) => ({ ...k, taken: false })),
    ghosts: level.ghosts ?? [],
    // Duchové na boj mečem
    foes: (level.foes ?? []).map((f) => ({ ...f, dir: -1, bob: f.x, flash: 0, kb: 0, dead: false, deathTime: 0 })),
    gateAlpha: level.ghostGate ? 1 : 0,
    swing: 0,
    swingHit: false,
    // Balvan se šňůrkou
    boulder: level.boulder ? { x: level.boulder.x, state: 'blocking', pull: 0, angle: 0 } : null,
    // Oheň
    cooking: 0,
    // Páčky, mříž, propadla do lávy a padající kámen (level 7)
    levers: (level.levers ?? []).map((l) => ({ ...l, pulled: false })),
    gateOpen: 0, // 0 = zavřeno, 1 = otevřeno
    gateOpening: false,
    lavaHoles: [],
    fallingRock: null,
    baddieTimer: 1,
    baddieThrow: 0,
    // Gorila házející kameny
    gorilla: level.gorilla
      ? { ...level.gorilla, maxHp: level.gorilla.hp, flash: 0, dead: false, deathTime: 0, throwTimer: 1.2, throwAnim: 0 }
      : null,
    stones: [],
    // Pejsek a kočičky: 'blocking' → 'healed' → 'running' → 'gone'
    animals: level.animals ? { state: 'blocking', timer: 0, offset: 0 } : null,
    // Hra s miminem: phase = 'donner' | 'wetter' | 'blitz', timer = kolik zbývá do dalšího slova
    baby: level.babyGame ? { phase: 'blitz', timer: 1, elapsed: 0, done: false, doneTime: 0 } : null,
    // Skrytý žebřík (hidden: true) se objeví až později – v levelu 5 po uvaření nugetek.
    // Žebříky dolů: level.ladders (nebo starší jediný level.ladderDown). to = id cílového levelu
    // (bez něj vede žebřík do následujícího levelu). Skryté (hidden) se objeví až po splnění úkolu.
    ladders: (level.ladders ?? (level.ladderDown ? [level.ladderDown] : [])).map((l) => ({ ...l, open: !l.hidden })),
    revealed: false,
    // Šňůra, kterou panáček drží: null, 'pit' (poklop nad jámou) nebo 'boulder'
    cordHeld: null,
    grabRequest: false,
    cover: 0, // 0 = jáma otevřená, 1 = zakrytá
    coverLocked: false,
    deathCause: '',
    goldBars: (level.goldBars ?? []).map((g) => ({ ...g, taken: false })),
    gold: 0,
    chestOpened: false,
    chestOpen: 0,
    bullets: [],
    shootCooldown: 0,
    spider: level.spider
      ? { ...level.spider, dir: -1, legPhase: 0, flash: 0, dead: false, deathTime: 0 }
      : null,
    webAlpha: level.web ? 1 : 0,
    // Dveře bez zámku jsou otevřené rovnou.
    doorOpening: !!level.door && !level.door.lock,
    doorOpen: level.door && !level.door.lock ? 1 : 0,
    descending: null, // žebřík, po kterém panáček právě slézá
    bannerTime: 1.8,
    message: '',
    messageTime: 0,
    time: 0,
  };
}

export default function Game() {
  const canvasRef = useRef(null);
  const worldRef = useRef(createWorld(0));
  const keysRef = useRef({});
  const statusRef = useRef('playing');
  const [status, setStatus] = useState('playing');

  const finish = useCallback((result) => {
    statusRef.current = result;
    setStatus(result);
  }, []);

  // Prohra = opakuje se aktuální level, výhra = hra začíná znovu od levelu 1.
  const restart = useCallback(() => {
    const w = worldRef.current;
    worldRef.current =
      statusRef.current === 'won' ? createWorld(0) : createWorld(w.levelIndex, w.startItems);
    keysRef.current = {};
    statusRef.current = 'playing';
    setStatus('playing');
    document.activeElement?.blur();
  }, []);

  // Klávesnice
  useEffect(() => {
    const handled = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'q', 'Q', 'e', 'E'];
    const down = (e) => {
      if (handled.includes(e.key)) e.preventDefault();
      if (e.key === 'Enter' && statusRef.current !== 'playing') restart();
      // Přepínání předmětu v ruce: Q = další, 1–9 = konkrétní předmět
      const w = worldRef.current;
      if (statusRef.current === 'playing' && !e.repeat && w.items.length > 0) {
        if (e.key === 'q' || e.key === 'Q') w.held = (w.held + 1) % w.items.length;
        const n = Number(e.key);
        if (n >= 1 && n <= w.items.length) w.held = n - 1;
      }
      // E = chytit / pustit šňůru
      if (statusRef.current === 'playing' && !e.repeat && (e.key === 'e' || e.key === 'E')) w.grabRequest = true;
      keysRef.current[e.key] = true;
    };
    const up = (e) => {
      keysRef.current[e.key] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [restart]);

  // Herní smyčka
  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d');
    let last = performance.now();
    let frameId;

    const showMessage = (w, text) => {
      w.message = text;
      w.messageTime = 2.5;
    };
    // Opakovaná hláška (např. při stání u zamčených dveří) – nová se ukáže hned, stejná až po odeznění.
    const showHint = (w, text) => {
      if (w.message !== text || w.messageTime <= 0) showMessage(w, text);
    };

    // Páčky v levelu 7 – každá dělá něco jiného
    const pullLever = (w, lever, p) => {
      lever.pulled = true;
      if (lever.action === 'lava') {
        // Pod panáčkem se otevře propadlo do lávy
        w.lavaHoles.push({ x: p.x + p.w / 2 - 35, width: 70 });
        p.onGround = false;
      } else if (lever.action === 'rock') {
        w.fallingRock = { x: p.x + p.w / 2, y: -60, vy: 0, rot: 0 };
      } else if (lever.action === 'gate') {
        w.gateOpening = true;
        showMessage(w, 'The gate is opening!');
      } else {
        showMessage(w, 'Click... nothing happened.');
      }
    };

    // Zásah gorily – mečem i pistolkou se počítá stejně
    const hitGorilla = (w, G) => {
      G.hp -= 1;
      G.flash = 0.2;
      if (G.hp <= 0) {
        G.dead = true;
        showMessage(w, 'The gorilla is defeated! 🦍');
      }
    };

    const updateSpider = (w, dt) => {
      const s = w.spider;
      if (!s) return;
      s.flash = Math.max(0, s.flash - dt);
      if (s.dead) {
        s.deathTime += dt;
        w.webAlpha = Math.max(0, w.webAlpha - dt);
        return;
      }
      s.x += s.dir * s.speed * dt;
      if (s.x < s.minX) {
        s.x = s.minX;
        s.dir = 1;
      } else if (s.x > s.maxX) {
        s.x = s.maxX;
        s.dir = -1;
      }
      s.legPhase += dt * 12;
    };

    const update = (dt) => {
      const w = worldRef.current;
      const L = w.level;
      const p = w.player;
      const keys = keysRef.current;

      w.time += dt;
      w.bannerTime -= dt;
      w.messageTime -= dt;
      updateSpider(w, dt);

      // Sestup po žebříku do dalšího (nebo zadaného) levelu
      if (w.descending) {
        p.y += DESCEND_SPEED * dt;
        if (p.y > VIEW_H) {
          const l = w.descending;
          const next = l.to ? LEVELS.findIndex((lv) => lv.id === l.to) : w.levelIndex + 1;
          // Za posledním levelem je konec hry
          if (next >= 0 && next < LEVELS.length) worldRef.current = createWorld(next, w.items);
          else finish('won');
        }
        return;
      }
      const ladder = w.ladders.find((l) => l.open && overlaps(p, ladderBox(l)));
      if (ladder && keys.ArrowDown && p.onGround) {
        w.descending = ladder;
        w.cordHeld = null;
        p.crouching = false;
        p.h = PLAYER.standHeight;
        p.y = GROUND_Y - p.h;
        p.x = ladder.x + ladder.width / 2 - p.w / 2;
        p.walkPhase = 0;
        return;
      }

      // Přikrčení / postavení (postavit se nejde, pokud je nad hlavou trám)
      const wantCrouch = keys.ArrowDown && p.onGround;
      if (wantCrouch && !p.crouching) {
        p.y += p.h - PLAYER.crouchHeight;
        p.h = PLAYER.crouchHeight;
        p.crouching = true;
      } else if (!wantCrouch && p.crouching) {
        const standing = { x: p.x, y: p.y + p.h - PLAYER.standHeight, w: p.w, h: PLAYER.standHeight };
        if (!L.beams.some((b) => overlaps(standing, beamBox(b)))) {
          p.y = standing.y;
          p.h = PLAYER.standHeight;
          p.crouching = false;
        }
      }

      // Vodorovný pohyb
      const speed = p.crouching ? CROUCH_SPEED : WALK_SPEED;
      p.vx = 0;
      if (keys.ArrowLeft) p.vx -= speed;
      if (keys.ArrowRight) p.vx += speed;
      if (p.vx !== 0) p.facing = Math.sign(p.vx);

      // Výskok
      if (keys.ArrowUp && p.onGround && !p.crouching && !w.cordHeld) {
        p.vy = -JUMP_SPEED;
        p.onGround = false;
      }

      // Fyzika
      const prevBottom = p.y + p.h;
      p.vy += GRAVITY * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.onGround = false;
      // Jáma: nezakrytou částí panáček propadne (rozhoduje střed panáčka)
      // Díry v zemi: nezakrytá část jámy a propadla do lávy
      const pit = L.pit;
      const holes = w.lavaHoles.map((h) => ({ x: h.x, end: h.x + h.width }));
      if (pit) holes.push({ x: pit.x + w.cover * pit.width, end: pit.x + pit.width, wall: pit.x });
      const inPit = holes.length > 0 && prevBottom > GROUND_Y + 1;
      const cx = p.x + p.w / 2;
      const overHole = holes.some((h) => cx > h.x && cx < h.end);
      if (inPit) {
        // Už padá – drží se mezi stěnami díry
        const h = holes.find((o) => cx >= (o.wall ?? o.x) - 5 && cx <= o.end + 5);
        if (h) p.x = Math.max(h.wall ?? h.x, Math.min(h.end - p.w, p.x));
      } else if (!overHole && p.y + p.h >= GROUND_Y) {
        p.y = GROUND_Y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
      // Plošinky – dá se na ně doskočit shora, zespodu jimi panáček proskočí
      for (const pl of L.platforms) {
        const overX = p.x + p.w > pl.x + 4 && p.x < pl.x + pl.width - 4;
        if (overX && p.vy >= 0 && prevBottom <= pl.top + 1 && p.y + p.h >= pl.top) {
          p.y = pl.top - p.h;
          p.vy = 0;
          p.onGround = true;
        }
      }
      p.x = Math.max(0, Math.min(L.worldW - p.w, p.x));

      // E = chytit/pustit šňůru (u jámy nebo u balvanu), nebo vložit předmět do ohně
      const B = L.boulder;
      if (w.grabRequest) {
        w.grabRequest = false;
        const lever = w.levers.find((l) => !l.pulled && near(p, l.x, LEVER_REACH));
        if (w.cordHeld) {
          w.cordHeld = null;
        } else if (lever && p.onGround) {
          pullLever(w, lever, p);
        } else if (heldItem(w) === 'soup') {
          removeItem(w, 'soup');
          revealLadders(w);
          showMessage(w, 'Yummy! 😋 A ladder opened ↓');
        } else if (pit && !w.coverLocked && p.onGround && near(p, pit.cordX, 30)) {
          w.cordHeld = 'pit';
          showMessage(w, 'Got the cord! Now walk left ← to pull it.');
        } else if (B && w.boulder.state === 'blocking' && p.onGround && near(p, B.cordX, 30)) {
          w.cordHeld = 'boulder'; // bez hlášky – hráč má přijít sám na to, co dělat
        } else if (L.animals && w.animals.state === 'blocking' && near(p, L.animals.dogX + 30, 90)) {
          // Pejskovi pomůže lékárnička nebo nugetky
          const held = heldItem(w);
          if (held === 'medkit' || held === 'nuggets') {
            removeItem(w, held);
            w.animals.state = 'healed';
            w.animals.timer = 1.4;
            showMessage(
              w,
              held === 'medkit' ? "You bandaged the puppy's tail! 🐶" : 'The puppy loves Chicken McNuggets! 🐶'
            );
          } else {
            showHint(w, 'The puppy needs something to get better...');
          }
        } else if (L.fire && near(p, L.fire.x + L.fire.width / 2, 70) && !w.cooking && !w.revealed) {
          if (heldItem(w) === 'chicken') {
            removeItem(w, 'chicken');
            w.cooking = COOK_TIME;
            showMessage(w, 'Cooking... 🔥');
          } else {
            showHint(w, 'You need something to cook in your hand!');
          }
        }
      }
      if (w.cordHeld) {
        // Se šňůrou v ruce nejde odejít doprava za místo, kde je uchycená
        const anchor = w.cordHeld === 'pit' ? pit.cordX : B.cordX;
        const pullDist = w.cordHeld === 'pit' ? pit.pull : B.pull;
        p.x = Math.min(p.x, anchor + 5 - p.w / 2);
        const pulled = Math.max(0, Math.min(1, (anchor - (p.x + p.w / 2)) / pullDist));
        if (w.cordHeld === 'pit') {
          w.cover = pulled;
          if (pulled >= 1) {
            w.coverLocked = true;
            w.cordHeld = null;
            showMessage(w, 'Click! The pit is covered.');
          }
        } else {
          w.boulder.pull = pulled;
          if (pulled >= 1) {
            w.boulder.state = 'rolling';
            w.cordHeld = null;
          }
        }
      }
      if (pit && !w.coverLocked && w.cordHeld !== 'pit') {
        // Puštěná šňůra – poklop sjede zpátky
        w.cover = Math.max(0, w.cover - dt * 1.5);
      }
      // Balvan: dokud blokuje, nejde projít; po zatažení za šňůrku se odvalí doprava pryč
      if (B) {
        const bs = w.boulder;
        if (bs.state === 'blocking') {
          if (w.cordHeld !== 'boulder') bs.pull = Math.max(0, bs.pull - dt * 2);
          bs.angle = -bs.pull * 0.12; // naklání se k panáčkovi
          if (p.x + p.w > bs.x) p.x = bs.x - p.w;
        } else if (bs.state === 'rolling') {
          const speed = 380;
          bs.x += speed * dt;
          bs.angle += (speed * dt) / (B.height / 2);
          if (bs.x > L.worldW + 200) bs.state = 'gone';
        }
      }
      // Duchovská bariéra – neprůchodná, dokud žije nějaký duch
      const foesAlive = w.foes.some((f) => !f.dead);
      if (L.ghostGate) {
        if (foesAlive && p.x + p.w > L.ghostGate.x) p.x = L.ghostGate.x - p.w;
        if (!foesAlive) w.gateAlpha = Math.max(0, w.gateAlpha - dt);
      }
      // Oheň – z kuřete jsou nugetky a otevře se žebřík dolů do dalšího levelu
      if (L.fire) {
        if (w.cooking > 0) {
          w.cooking -= dt;
          if (w.cooking <= 0) {
            w.cooking = 0;
            addItem(w, 'nuggets');
            revealLadders(w);
            showMessage(w, 'Chicken McNuggets! 🍗 A ladder opened ↓');
          }
        } else if (!w.revealed && heldItem(w) === 'chicken' && near(p, L.fire.x + L.fire.width / 2, 70)) {
          showHint(w, 'E = put the chicken in the fire');
        }
      }
      // Mříž – neprůchodná, dokud není úplně zvednutá
      if (L.gate) {
        if (w.gateOpening) w.gateOpen = Math.min(1, w.gateOpen + dt * 0.8);
        if (w.gateOpen < 1 && p.x + p.w > L.gate.x) p.x = L.gate.x - p.w;
      }
      // Padající kámen míří přímo na panáčka
      if (w.fallingRock) {
        const r = w.fallingRock;
        r.vy += GRAVITY * dt;
        r.y += r.vy * dt;
        r.x += (p.x + p.w / 2 - r.x) * Math.min(1, dt * 12);
        r.rot += dt * 4;
      }
      // Zlý panáček na plošině
      const BD = L.baddie;
      if (BD) {
        w.baddieThrow = Math.max(0, w.baddieThrow - dt);
        w.baddieTimer -= dt;
        const hand = baddieHand(BD);
        if (w.baddieTimer <= 0 && Math.abs(p.x + p.w / 2 - hand.x) < BD.range) {
          w.baddieTimer = BD.throwEvery * (0.8 + Math.random() * 0.4);
          w.baddieThrow = 0.3;
          throwStone(w, hand.x, hand.y, p);
        }
      }
      // Pavučina je neprůchodná, dokud pavouk žije
      if (L.web && w.webAlpha > 0 && p.x + p.w > L.web.x) p.x = L.web.x - p.w;
      // Zamčené dveře – lock 'key' = otevře je klíč, lock 'chest' = otevřou se po otevření truhly
      if (L.door && w.doorOpen < 1 && p.x + p.w > L.door.x) {
        p.x = L.door.x - p.w;
        if (!w.doorOpening) {
          if (L.door.lock === 'key' && w.items.includes('key')) {
            removeItem(w, 'key');
            w.doorOpening = true;
            showMessage(w, 'Unlocked!');
          } else if (L.door.lock === 'chest') {
            showHint(w, 'Locked! Open the treasure chest first.');
          } else {
            showHint(w, 'Locked! You need a key.');
          }
        }
      }
      if (w.doorOpening) w.doorOpen = Math.min(1, w.doorOpen + dt * 1.5);

      if (p.onGround && p.vx !== 0) p.walkPhase += dt * 14;
      else p.walkPhase = 0;

      // Sebrání pistolky
      if (L.pistol && !w.items.includes('pistol') && overlaps(p, pistolBox(L.pistol))) {
        addItem(w, 'pistol');
        showMessage(w, 'You got a pistol! Space = shoot');
      }

      // Sebrání klíčů
      for (const k of w.pickups) {
        if (!k.taken && overlaps(p, keyBox(k))) {
          k.taken = true;
          addItem(w, k.id);
          showMessage(w, k.message);
        }
      }

      // Sebrání zlatých cihliček
      const totalGold = w.goldBars.length;
      for (const g of w.goldBars) {
        if (!g.taken && overlaps(p, goldBox(g))) {
          g.taken = true;
          w.gold += 1;
          showMessage(w, w.gold === totalGold ? 'All gold bars collected!' : `Gold bar ${w.gold}/${totalGold}`);
        }
      }

      // Truhla – potřeba všechny cihličky a správný klíč v ruce
      if (L.chest && !w.chestOpened && overlaps(p, chestBox(L.chest))) {
        const held = heldItem(w);
        if (w.gold < totalGold) {
          showHint(w, `Collect all gold bars first! (${w.gold}/${totalGold})`);
        } else if (!held || !held.startsWith('key')) {
          showHint(w, 'Hold a key in your hand! (Q = switch item)');
        } else if (held !== L.chest.key) {
          showHint(w, `The ${ITEM_NAMES[held]} doesn't fit! Try another one.`);
        } else {
          w.chestOpened = true;
          removeItem(w, held);
          w.doorOpening = true;
          showMessage(w, 'The chest is open! The exit is unlocked.');
        }
      }
      if (w.chestOpened) w.chestOpen = Math.min(1, w.chestOpen + dt * 2);

      // Střelba – jen když má panáček v ruce pistolku
      w.shootCooldown -= dt;
      if (heldItem(w) === 'pistol' && !w.cordHeld && keys[' '] && w.shootCooldown <= 0) {
        w.bullets.push({
          x: p.facing > 0 ? p.x + p.w + 14 : p.x - 24,
          y: p.y + (p.crouching ? 13 : 21),
          vx: p.facing * BULLET_SPEED,
        });
        w.shootCooldown = SHOOT_COOLDOWN;
      }

      // Meč – máchnutí mezerníkem, zasáhne ducha nebo gorilu před panáčkem
      const G = w.gorilla;
      w.swing = Math.max(0, w.swing - dt);
      if (heldItem(w) === 'sword' && !w.cordHeld && keys[' '] && w.shootCooldown <= 0) {
        w.swing = SWORD_TIME;
        w.swingHit = false;
        w.shootCooldown = SWORD_COOLDOWN;
      }
      if (w.swing > 0 && !w.swingHit) {
        const reach = {
          x: p.facing > 0 ? p.x + p.w : p.x - SWORD_REACH,
          y: p.y - 15,
          w: SWORD_REACH,
          h: p.h + 15,
        };
        for (const f of w.foes) {
          if (!f.dead && overlaps(reach, ghostBox(foePos(f)))) {
            w.swingHit = true; // jedno máchnutí = jeden zásah
            f.hp -= 1;
            f.flash = 0.2;
            f.kb = p.facing * 420; // odhození dozadu
            if (f.hp <= 0) {
              f.dead = true;
              const left = w.foes.filter((o) => !o.dead).length;
              showMessage(w, left ? 'Ghost defeated! One more...' : 'Both ghosts defeated! The way is clear.');
            }
            break;
          }
        }
        if (!w.swingHit && G && !G.dead && overlaps(reach, gorillaBox(G))) {
          w.swingHit = true;
          hitGorilla(w, G);
        }
      }

      // Gorila – hází kameny po panáčkovi, nejde ji obejít ani přeskočit
      if (G) {
        G.flash = Math.max(0, G.flash - dt);
        if (G.dead) {
          G.deathTime += dt;
        } else {
          G.throwAnim = Math.max(0, G.throwAnim - dt);
          G.throwTimer -= dt;
          if (G.throwTimer <= 0 && Math.abs(p.x - G.x) < 750) {
            G.throwTimer = G.throwEvery * (0.8 + Math.random() * 0.4);
            G.throwAnim = 0.35;
            throwStone(w, G.x + 8, GROUND_Y - G.height + 25, p);
            // Gorila hází jen doleva (panáček je vždycky před ní)
            const st = w.stones[w.stones.length - 1];
            st.vx = Math.min(-15, st.vx);
          }
          if (p.x + p.w > G.x + G.width / 2) p.x = G.x + G.width / 2 - p.w;
        }
      }
      w.stones = w.stones.filter((st) => {
        st.vy += STONE_GRAVITY * dt;
        st.x += st.vx * dt;
        st.y += st.vy * dt;
        st.rot += dt * 9;
        return st.y < GROUND_Y - 6 && st.x > -20;
      });

      // Mimino a hra „Donner, Wetter, Blitz“
      const BG = L.babyGame;
      if (BG) {
        const bb = w.baby;
        if (bb.done) {
          bb.doneTime += dt;
        } else {
          const hear = Math.abs(p.x - BG.babyX) < BABY_HEAR_DIST;
          bb.elapsed += dt;
          bb.timer -= dt;
          if (bb.timer <= 0) {
            // Další slovo v cyklu: Donner → Wetter → BLITZ → Donner …
            bb.phase = { donner: 'wetter', wetter: 'blitz', blitz: 'donner' }[bb.phase];
            bb.timer = bb.phase === 'blitz' ? randRange(1.5, 2.5) : randRange(0.5, 1);
            bb.elapsed = 0;
            if (hear) say(BABY_WORDS[bb.phase]);
          }
          const inGame = p.x + p.w > BG.startX;
          const moving = keys.ArrowLeft || keys.ArrowRight || keys.ArrowUp || keys.ArrowDown;
          if (inGame && bb.phase === 'blitz' && bb.elapsed > BLITZ_GRACE && moving) {
            // Pohnul se při BLITZ → zpátky na startovní čáru
            p.x = BG.startX - p.w - 4;
            p.y = GROUND_Y - p.h;
            p.vx = 0;
            p.vy = 0;
            showMessage(w, 'You moved on BLITZ! Back to the start line.');
          }
          // Mimino nejde obejít – hra končí, až se ho panáček dotkne
          if (p.x + p.w > BG.babyX + 8) p.x = BG.babyX + 8 - p.w;
          if (overlaps(p, babyBox(BG))) {
            bb.done = true;
            showMessage(w, 'You won the game! The baby is happy 👶');
            window.speechSynthesis?.cancel();
          }
        }
      }

      // Pejsek a kočičky – blokují cestu, dokud pejsek není vyléčený; pak utečou doprava
      const A = L.animals;
      if (A) {
        const an = w.animals;
        if (an.state === 'blocking') {
          if (p.x + p.w > A.wallX) p.x = A.wallX - p.w;
          if (w.messageTime <= 0 && near(p, A.dogX + 30, 90)) {
            showHint(w, 'The puppy has a hurt tail... can you help? (E)');
          }
        } else if (an.state === 'healed') {
          an.timer -= dt;
          if (an.timer <= 0) an.state = 'running';
        } else if (an.state === 'running') {
          an.offset += ANIMALS_RUN_SPEED * dt;
          if (A.dogX + an.offset > L.worldW + 300) an.state = 'gone';
        }
      }

      // Duchové – když panáčka zpozorují, letí k němu
      for (const f of w.foes) {
        f.flash = Math.max(0, f.flash - dt);
        if (f.dead) {
          f.deathTime += dt;
          continue;
        }
        f.bob += dt;
        const dx = p.x + p.w / 2 - f.x;
        if (Math.abs(dx) < FOE_SIGHT && Math.abs(dx) > 2 && f.kb === 0) {
          f.dir = Math.sign(dx);
          f.x += f.dir * FOE_SPEED * dt;
        }
        if (f.kb !== 0) {
          f.x += f.kb * dt;
          f.kb *= Math.max(0, 1 - dt * 8);
          if (Math.abs(f.kb) < 20) f.kb = 0;
        }
      }

      // Pohyb střel a zásahy
      const s = w.spider;
      w.bullets = w.bullets.filter((b) => {
        b.x += b.vx * dt;
        if (b.x < -20 || b.x > L.worldW + 20) return false;
        const box = { x: b.x, y: b.y - 2, w: 10, h: 4 };
        if (G && !G.dead && overlaps(box, gorillaBox(G))) {
          hitGorilla(w, G);
          return false;
        }
        if (s && !s.dead && overlaps(box, spiderBox(s))) {
          s.hp -= 1;
          s.flash = 0.15;
          if (s.hp <= 0) {
            s.dead = true;
            showMessage(w, 'The spider is defeated! The way is clear.');
          }
          return false;
        }
        if (L.web && w.webAlpha > 0 && b.x > L.web.x) return false;
        if (L.door && w.doorOpen < 1 && b.x > L.door.x) return false;
        return true;
      });

      // Smrtící kolize
      let cause = '';
      if (
        L.spikes.some((sp) => overlaps(p, spikeBox(sp))) ||
        L.beams.some((b) => overlaps(p, beamBox(b))) ||
        L.crushers.some((c) => crusherBoxes(c, w.time).some((box) => overlaps(p, box)))
      ) {
        cause = 'Sharp things got you.';
      } else if (s && !s.dead && overlaps(p, spiderBox(s))) {
        cause = 'The spider got you.';
      } else if (w.ghosts.some((g) => overlaps(p, ghostBox(ghostPos(g, w.time))))) {
        cause = heldItem(w) === 'glasses' ? 'A ghost got you!' : 'Something invisible got you! 👻';
      } else if (w.foes.some((f) => !f.dead && overlaps(p, ghostBox(foePos(f))))) {
        cause = 'A ghost got you!';
      } else if (G && !G.dead && overlaps(p, gorillaBox(G))) {
        cause = 'The gorilla got you!';
      } else if (w.stones.some((st) => overlaps(p, stoneBox(st)))) {
        cause = 'A stone hit you!';
      } else if (w.fallingRock && overlaps(p, rockBox(w.fallingRock))) {
        cause = 'A rock fell on you!';
      } else if (w.lavaHoles.length && p.y > GROUND_Y + 10) {
        cause = 'You fell into the lava! 🔥';
      } else if (p.y > VIEW_H) {
        cause = 'You fell into the pit.';
      }
      if (cause) {
        w.deathCause = cause;
        finish('lost');
        return;
      }

      // Průchod otevřenými dveřmi – do dalšího levelu, za posledním levelem konec hry
      if (L.door && w.doorOpen >= 1 && overlaps(p, doorwayBox(L.door))) {
        if (w.levelIndex + 1 < LEVELS.length) worldRef.current = createWorld(w.levelIndex + 1, w.items);
        else finish('won');
      }
    };

    const render = () => {
      const w = worldRef.current;
      const L = w.level;
      const p = w.player;
      const camX = Math.max(0, Math.min(L.worldW - VIEW_W, p.x - VIEW_W / 3));

      drawBackground(ctx, L.theme, camX);
      ctx.save();
      ctx.translate(-Math.round(camX), 0);
      drawGround(ctx, L.theme, L.worldW, w.time);
      if (L.door) drawDoor(ctx, L.door, L.worldW, w.doorOpen);
      drawHints(ctx, L.hints, L.theme);
      if (L.entryLadder) drawEntryLadder(ctx, L.entryLadder);
      L.platforms.forEach((pl) => drawPlatform(ctx, pl));
      if (L.chest) drawChest(ctx, L.chest, w.chestOpen, w.time);
      if (L.pit) drawPit(ctx, L.pit, w.cover);
      w.pickups.forEach((k) => !k.taken && drawPickup(ctx, k, w.time));
      w.goldBars.forEach((g) => !g.taken && drawGoldBar(ctx, g, w.time));
      w.ladders.forEach((l) => l.open && drawLadderHole(ctx, l));
      L.spikes.forEach((sp) => drawSpikes(ctx, sp));
      if (L.pistol && !w.items.includes('pistol')) drawPistolPickup(ctx, L.pistol, w.time);
      if (w.spider) drawSpider(ctx, w.spider);
      if (L.fire) drawFire(ctx, L.fire, w.time, w.cooking > 0);
      w.lavaHoles.forEach((h) => drawLavaHole(ctx, h, w.time));
      w.levers.forEach((l, i) => drawLever(ctx, l, i + 1));
      if (L.gate) drawGate(ctx, L.gate, w.gateOpen);
      if (L.baddie) drawBaddie(ctx, L.baddie, w.baddieThrow > 0, w.player, w.time);
      if (L.animals && w.animals.state !== 'gone') drawAnimals(ctx, L.animals, w.animals, w.time);
      if (L.babyGame) drawBabyGame(ctx, L.babyGame, w.baby, w.time);
      if (w.gorilla) drawGorilla(ctx, w.gorilla, w.time);
      if (L.ghostGate) drawGhostGate(ctx, L.ghostGate, w.gateAlpha, w.time);
      const hand = { x: p.x + p.w / 2 + p.facing * (p.crouching ? 14 : 19), y: p.y + (p.crouching ? 14 : 22) };
      if (L.boulder && w.boulder.state !== 'gone') {
        drawBoulder(ctx, L.boulder, w.boulder, w.cordHeld === 'boulder' ? hand : null);
      }

      if (w.descending) {
        // Při sestupu je panáček vidět jen nad zemí a v díře
        const l = w.descending;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, L.worldW, GROUND_Y);
        ctx.rect(l.x - 6, GROUND_Y, l.width + 12, VIEW_H - GROUND_Y);
        ctx.clip();
        drawPlayer(ctx, p, heldItem(w));
        ctx.restore();
      } else {
        drawPlayer(ctx, p, w.cordHeld ? 'cord' : heldItem(w), w.swing / SWORD_TIME);
      }

      // Šňůra vede z kladky k poklopu a buď visí, nebo ji panáček drží v ruce
      if (L.pit) drawCord(ctx, L.pit, w.cover, w.cordHeld === 'pit' ? hand : null, w.coverLocked);
      w.foes.forEach((f) => {
        if (f.dead && f.deathTime > 1) return;
        drawGhost(ctx, foePos(f), w.time, { flash: f.flash > 0, angry: true, alpha: f.dead ? 1 - f.deathTime : 1 });
      });
      // Duchové jsou vidět jen přes kouzelné brýle
      if (heldItem(w) === 'glasses') {
        w.ghosts.forEach((g) => drawGhost(ctx, ghostPos(g, w.time), w.time));
      }

      w.ladders.forEach((l) => l.open && drawLadderTop(ctx, l, w.time));
      L.beams.forEach((b) => drawBeam(ctx, b));
      L.crushers.forEach((c) => drawCrusher(ctx, c, crusherJaws(c, w.time)));
      if (L.web) drawWeb(ctx, L.web, w.webAlpha);
      drawBullets(ctx, w.bullets);
      drawStones(ctx, w.stones);
      if (w.fallingRock) drawFallingRock(ctx, w.fallingRock);
      ctx.restore();

      // Záblesk při BLITZ
      if (w.baby && !w.baby.done && w.baby.phase === 'blitz' && w.baby.elapsed < 0.15 &&
          Math.abs(p.x - L.babyGame.babyX) < BABY_HEAR_DIST) {
        ctx.fillStyle = `rgba(255,250,200,${0.35 * (1 - w.baby.elapsed / 0.15)})`;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      }
      drawHud(ctx, w);
    };

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      if (statusRef.current === 'playing') update(dt);
      render();
      frameId = requestAnimationFrame(loop);
    };
    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [finish]);

  return (
    <div className="game">
      <canvas ref={canvasRef} width={VIEW_W} height={VIEW_H} />
      {status === 'won' && (
        <div className="overlay win">
          <h2>Victory! 🎉</h2>
          <p>
            You beat all {LEVELS.length} levels
            {worldRef.current.items.includes('nuggets') ? ' and cooked yourself some Chicken McNuggets! 🍗' : '!'}
          </p>
          <button onClick={restart}>Play again (Enter)</button>
        </div>
      )}
      {status === 'lost' && (
        <div className="overlay lose">
          <h2>Ouch! 💥</h2>
          <p>{worldRef.current.deathCause}</p>
          <button onClick={restart}>Retry level (Enter)</button>
        </div>
      )}
    </div>
  );
}
