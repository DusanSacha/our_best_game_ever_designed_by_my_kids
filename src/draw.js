import { VIEW_W, VIEW_H, GROUND_Y } from './levels.js';

// ---------- Pozadí a terén ----------

export function drawBackground(ctx, theme, camX) {
  if (theme === 'cave') {
    const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    g.addColorStop(0, '#120e18');
    g.addColorStop(1, '#2e2538');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    // Vzdálené skály (parallax)
    ctx.fillStyle = '#251d2e';
    for (let i = -1; i < 8; i++) {
      const x = i * 260 - ((camX * 0.4) % 260);
      ctx.beginPath();
      ctx.moveTo(x, GROUND_Y);
      ctx.lineTo(x + 90, GROUND_Y - 120);
      ctx.lineTo(x + 170, GROUND_Y - 60);
      ctx.lineTo(x + 260, GROUND_Y);
      ctx.fill();
    }
    return;
  }

  if (theme === 'jungle') {
    // Džungle – zelené šero, stromy a liány
    const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    g.addColorStop(0, '#0e3b22');
    g.addColorStop(1, '#4f8a3c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    for (let layer = 0; layer < 2; layer++) {
      const speed = layer ? 0.5 : 0.25;
      ctx.fillStyle = layer ? '#1f5a2c' : '#174a27';
      for (let i = -1; i < 7; i++) {
        const x = i * 190 - ((camX * speed) % 190) + layer * 90;
        ctx.fillRect(x, 0, 18 + layer * 6, GROUND_Y);
        ctx.beginPath();
        ctx.ellipse(x + 10, 40 + layer * 30, 80, 45, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.strokeStyle = '#2e7d32';
    ctx.lineWidth = 3;
    for (let i = -1; i < 9; i++) {
      const x = i * 130 - ((camX * 0.7) % 130);
      const len = 80 + ((i * 53 + 900) % 90);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.quadraticCurveTo(x + 14, len / 2, x, len);
      ctx.stroke();
      ctx.fillStyle = '#43a047';
      ctx.beginPath();
      ctx.ellipse(x + 4, len, 6, 3, 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (theme === 'night') {
    // Strašidelná noc – hvězdy, měsíc a holé stromy
    const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    g.addColorStop(0, '#0b1030');
    g.addColorStop(1, '#2a2350');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    for (let i = 0; i < 60; i++) {
      const sx = (((i * 197) % 1400) - camX * 0.1 + 1400) % 1400;
      ctx.fillRect(sx - 200, (i * 53) % 230, 2, 2);
    }
    ctx.fillStyle = '#fdf6d8';
    ctx.beginPath();
    ctx.arc(720 - camX * 0.05, 80, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0b1030';
    ctx.beginPath();
    ctx.arc(705 - camX * 0.05, 72, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1a1533';
    ctx.lineCap = 'round';
    for (let i = -1; i < 6; i++) {
      const x = i * 300 - ((camX * 0.5) % 300) + 120;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(x, GROUND_Y);
      ctx.lineTo(x + 5, GROUND_Y - 160);
      ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + 4, GROUND_Y - 110);
      ctx.lineTo(x - 35, GROUND_Y - 160);
      ctx.moveTo(x + 5, GROUND_Y - 135);
      ctx.lineTo(x + 45, GROUND_Y - 185);
      ctx.moveTo(x - 20, GROUND_Y - 140);
      ctx.lineTo(x - 30, GROUND_Y - 175);
      ctx.stroke();
    }
    return;
  }

  if (theme === 'vault') {
    // Pokladnice – tmavá cihlová zeď
    const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    g.addColorStop(0, '#1a120b');
    g.addColorStop(1, '#3b2a1a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.fillStyle = 'rgba(90,64,40,0.35)';
    const off = (camX * 0.6) % 80;
    for (let row = 0; row * 32 < GROUND_Y; row++) {
      const shift = row % 2 ? 40 : 0;
      for (let x = -80; x < VIEW_W + 80; x += 80) {
        ctx.fillRect(x - off + shift, row * 32 + 2, 74, 26);
      }
    }
    return;
  }

  const sky = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  sky.addColorStop(0, '#6ec6ff');
  sky.addColorStop(1, '#d6f0ff');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  [120, 480, 860, 1250, 1600].forEach((cx, i) => {
    const x = cx - camX * 0.3;
    const y = 60 + (i % 2) * 40;
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.arc(x + 25, y - 10, 28, 0, Math.PI * 2);
    ctx.arc(x + 55, y, 22, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#8fd18f';
  for (let i = -1; i < 8; i++) {
    const x = i * 320 - ((camX * 0.5) % 320);
    ctx.beginPath();
    ctx.ellipse(x + 160, GROUND_Y, 200, 110, 0, Math.PI, 0);
    ctx.fill();
  }
}

export function drawGround(ctx, theme, worldW, t = 0) {
  if (theme === 'jungle') {
    ctx.fillStyle = '#5a3d22';
    ctx.fillRect(0, GROUND_Y, worldW, VIEW_H - GROUND_Y);
    ctx.fillStyle = '#2e7d32';
    ctx.fillRect(0, GROUND_Y, worldW, 10);
    ctx.fillStyle = '#43a047';
    for (let x = 10; x < worldW; x += 46) {
      ctx.beginPath();
      ctx.moveTo(x, GROUND_Y + 2);
      ctx.lineTo(x + 6, GROUND_Y - 12 - (x % 3) * 4);
      ctx.lineTo(x + 12, GROUND_Y + 2);
      ctx.fill();
    }
    ctx.fillStyle = '#3f2a16';
    for (let x = 20; x < worldW; x += 70) {
      ctx.fillRect(x, GROUND_Y + 30, 14, 6);
      ctx.fillRect(x + 35, GROUND_Y + 50, 10, 5);
    }
    return;
  }
  if (theme === 'night') {
    ctx.fillStyle = '#2b2236';
    ctx.fillRect(0, GROUND_Y, worldW, VIEW_H - GROUND_Y);
    ctx.fillStyle = '#3c5a3a';
    ctx.fillRect(0, GROUND_Y, worldW, 10);
    ctx.fillStyle = '#1d1726';
    for (let x = 20; x < worldW; x += 70) {
      ctx.fillRect(x, GROUND_Y + 30, 14, 6);
      ctx.fillRect(x + 35, GROUND_Y + 50, 10, 5);
    }
    // Náhrobky
    for (let x = 1450; x < worldW - 200; x += 230) {
      ctx.fillStyle = '#4a4458';
      ctx.beginPath();
      ctx.moveTo(x, GROUND_Y);
      ctx.lineTo(x, GROUND_Y - 30);
      ctx.arc(x + 14, GROUND_Y - 30, 14, Math.PI, 0);
      ctx.lineTo(x + 28, GROUND_Y);
      ctx.fill();
      ctx.fillStyle = '#2e2a38';
      ctx.fillRect(x + 12, GROUND_Y - 38, 4, 18);
      ctx.fillRect(x + 7, GROUND_Y - 32, 14, 4);
    }
    return;
  }
  if (theme === 'vault') {
    // Kamenná dlažba
    ctx.fillStyle = '#4a3b2c';
    ctx.fillRect(0, GROUND_Y, worldW, VIEW_H - GROUND_Y);
    ctx.fillStyle = '#6b5640';
    ctx.fillRect(0, GROUND_Y, worldW, 8);
    ctx.fillStyle = '#33281d';
    for (let x = 0; x < worldW; x += 60) {
      ctx.fillRect(x, GROUND_Y + 8, 3, VIEW_H - GROUND_Y);
      ctx.fillRect(x + 30, GROUND_Y + 38, 3, VIEW_H - GROUND_Y);
    }
    ctx.fillRect(0, GROUND_Y + 36, worldW, 3);
    // Pochodně na zdi
    for (let x = 200; x < worldW; x += 380) {
      ctx.fillStyle = '#5b4632';
      ctx.fillRect(x - 3, 150, 6, 30);
      const flick = Math.sin(t * 13 + x) * 2 + Math.sin(t * 7 + x * 3) * 1.5;
      const glow = ctx.createRadialGradient(x, 140, 2, x, 140, 60);
      glow.addColorStop(0, 'rgba(255,170,60,0.45)');
      glow.addColorStop(1, 'rgba(255,170,60,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, 140, 60, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ff9800';
      ctx.beginPath();
      ctx.ellipse(x, 140, 6, 12 + flick, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe082';
      ctx.beginPath();
      ctx.ellipse(x, 144, 3, 6 + flick * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }
  if (theme === 'cave') {
    ctx.fillStyle = '#3d3846';
    ctx.fillRect(0, GROUND_Y, worldW, VIEW_H - GROUND_Y);
    ctx.fillStyle = '#5c566a';
    ctx.fillRect(0, GROUND_Y, worldW, 8);
    ctx.fillStyle = '#2c2833';
    for (let x = 30; x < worldW; x += 80) {
      ctx.fillRect(x, GROUND_Y + 28, 18, 8);
      ctx.fillRect(x + 40, GROUND_Y + 50, 12, 6);
    }
    // Krápníky
    ctx.fillStyle = '#3d3846';
    for (let x = 140; x < worldW; x += 110) {
      const len = 30 + ((x * 37) % 50);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 14, len);
      ctx.lineTo(x + 28, 0);
      ctx.fill();
    }
    return;
  }

  ctx.fillStyle = '#8b5a2b';
  ctx.fillRect(0, GROUND_Y, worldW, VIEW_H - GROUND_Y);
  ctx.fillStyle = '#4caf50';
  ctx.fillRect(0, GROUND_Y, worldW, 12);
  ctx.fillStyle = '#6e4420';
  for (let x = 20; x < worldW; x += 70) {
    ctx.fillRect(x, GROUND_Y + 30, 14, 6);
    ctx.fillRect(x + 35, GROUND_Y + 50, 10, 5);
  }
}

// ---------- Překážky ----------

export function drawSpikes(ctx, s) {
  const count = s.count ?? 5;
  const sw = s.width / count;
  for (let i = 0; i < count; i++) {
    const x = s.x + i * sw;
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y);
    ctx.lineTo(x + sw / 2, GROUND_Y - s.height);
    ctx.lineTo(x + sw, GROUND_Y);
    ctx.closePath();
    ctx.fillStyle = '#b0b7c3';
    ctx.fill();
    ctx.strokeStyle = '#4a505c';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

export function drawBeam(ctx, b) {
  const bottom = GROUND_Y - b.clearance;
  const top = bottom - b.thickness - 16;
  ctx.strokeStyle = '#555';
  ctx.lineWidth = 4;
  // Úzký trám visí na jednom laně uprostřed.
  const ropes = b.width < 80 ? [b.x + b.width / 2] : [b.x + 25, b.x + b.width - 25];
  ropes.forEach((cx) => {
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, top);
    ctx.stroke();
  });
  ctx.fillStyle = '#6d4c41';
  ctx.fillRect(b.x, top, b.width, b.thickness);
  ctx.strokeStyle = '#3e2723';
  ctx.lineWidth = 3;
  ctx.strokeRect(b.x, top, b.width, b.thickness);
  const count = b.count ?? 9;
  const sw = b.width / count;
  const base = top + b.thickness;
  for (let i = 0; i < count; i++) {
    const x = b.x + i * sw;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x + sw / 2, bottom);
    ctx.lineTo(x + sw, base);
    ctx.closePath();
    ctx.fillStyle = '#b0b7c3';
    ctx.fill();
    ctx.strokeStyle = '#4a505c';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

// ---------- Žebříky, předměty, cíle ----------

function ladderRails(ctx, x, width, top, bottom) {
  ctx.fillStyle = '#a0522d';
  ctx.fillRect(x, top, 8, bottom - top);
  ctx.fillRect(x + width - 8, top, 8, bottom - top);
  for (let y = top + 15; y < bottom; y += 28) {
    ctx.fillRect(x + 8, y, width - 16, 6);
  }
}

// Díra v zemi – kreslí se pod panáčkem.
export function drawLadderHole(ctx, l) {
  ctx.fillStyle = '#1a1208';
  ctx.fillRect(l.x - 6, GROUND_Y, l.width + 12, VIEW_H - GROUND_Y);
  ladderRails(ctx, l.x, l.width, GROUND_Y + 4, VIEW_H);
}

// Horní konec žebříku, který trčí ze země.
export function drawLadderTop(ctx, l, t) {
  ladderRails(ctx, l.x, l.width, GROUND_Y - 36, GROUND_Y + 4);
  // Blikající šipka dolů
  const bob = Math.sin(t * 5) * 4;
  ctx.fillStyle = '#ffcf4a';
  ctx.beginPath();
  const cx = l.x + l.width / 2;
  ctx.moveTo(cx - 12, GROUND_Y - 70 + bob);
  ctx.lineTo(cx + 12, GROUND_Y - 70 + bob);
  ctx.lineTo(cx, GROUND_Y - 54 + bob);
  ctx.closePath();
  ctx.fill();
}

export function drawEntryLadder(ctx, l) {
  ladderRails(ctx, l.x, l.width, 0, GROUND_Y);
}

function gunShape(ctx, x, y, dir, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * scale, scale);
  ctx.fillStyle = '#2b2b2b';
  ctx.fillRect(0, -3, 14, 5); // hlaveň
  ctx.fillStyle = '#4a4a4a';
  ctx.fillRect(-2, -4, 8, 6); // tělo
  ctx.fillStyle = '#6d4c41';
  ctx.fillRect(-2, 1, 5, 7); // rukojeť
  ctx.restore();
}

export function drawPistolPickup(ctx, pistol, t) {
  const y = GROUND_Y - 22 + Math.sin(t * 4) * 4;
  const cx = pistol.x + 12;
  const glow = ctx.createRadialGradient(cx, y, 2, cx, y, 26);
  glow.addColorStop(0, 'rgba(255,230,120,0.8)');
  glow.addColorStop(1, 'rgba(255,230,120,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, y, 26, 0, Math.PI * 2);
  ctx.fill();
  gunShape(ctx, pistol.x + 4, y, 1, 1.5);
}

export function drawWeb(ctx, web, alpha) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = 'rgba(235,235,245,0.85)';
  ctx.lineWidth = 1.5;
  const cx = web.x + web.width / 2;
  const cy = GROUND_Y / 2;
  // Paprsky
  for (let i = 0; i <= 12; i++) {
    const y = (GROUND_Y / 12) * i;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(web.x, y);
    ctx.moveTo(cx, cy);
    ctx.lineTo(web.x + web.width, y);
    ctx.stroke();
  }
  // Příčná vlákna
  for (let y = 10; y < GROUND_Y; y += 22) {
    ctx.beginPath();
    ctx.moveTo(web.x, y);
    ctx.quadraticCurveTo(cx, y + 8, web.x + web.width, y);
    ctx.stroke();
  }
  ctx.restore();
}

// ---------- Cvakačka ----------

function teeth(ctx, x, width, baseY, tipY, offset) {
  const count = 4;
  const sw = width / count;
  ctx.fillStyle = '#cfd5de';
  ctx.strokeStyle = '#4a505c';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < count; i++) {
    const tx = x + i * sw + offset;
    ctx.beginPath();
    ctx.moveTo(tx, baseY);
    ctx.lineTo(tx + sw / 2, tipY);
    ctx.lineTo(tx + sw, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

// jaws = { topTip, bottomTip, warn } – spočítané v Game.jsx
export function drawCrusher(ctx, c, jaws) {
  const { x, width } = c;
  // Rám
  ctx.fillStyle = '#5b6270';
  ctx.fillRect(x - 10, 0, 8, GROUND_Y);
  ctx.fillRect(x + width + 2, 0, 8, GROUND_Y);
  // Štěrbina v zemi
  ctx.fillStyle = '#2a1c0e';
  ctx.fillRect(x, GROUND_Y, width, 14);

  // Horní čelist
  const topBase = jaws.topTip - 18;
  ctx.fillStyle = '#7a8291';
  ctx.fillRect(x, 0, width, topBase);
  ctx.strokeStyle = '#3c424d';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, -2, width, topBase + 2);
  teeth(ctx, x, width, topBase, jaws.topTip, 0);

  // Spodní čelist (vyjíždí ze země – ořízneme ji na úroveň terénu)
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, 0, width, GROUND_Y);
  ctx.clip();
  const bottomBase = jaws.bottomTip + 18;
  ctx.fillStyle = '#7a8291';
  ctx.fillRect(x, bottomBase, width, 200);
  teeth(ctx, x, width, bottomBase, jaws.bottomTip, 0);
  ctx.restore();

  // Výstražné světlo
  ctx.fillStyle = jaws.warn ? '#ff3b3b' : '#5a1d1d';
  ctx.beginPath();
  ctx.arc(x + width / 2, 14, 7, 0, Math.PI * 2);
  ctx.fill();
}

// ---------- Plošinky, klíč, dveře ----------

export function drawPlatform(ctx, pl) {
  ctx.fillStyle = '#5c566a';
  ctx.fillRect(pl.x, pl.top, pl.width, 16);
  ctx.fillStyle = '#7a7389';
  ctx.fillRect(pl.x, pl.top, pl.width, 4);
  ctx.fillStyle = '#3d3846';
  ctx.beginPath();
  ctx.moveTo(pl.x + 10, pl.top + 16);
  ctx.lineTo(pl.x + pl.width / 2, pl.top + 34);
  ctx.lineTo(pl.x + pl.width - 10, pl.top + 16);
  ctx.fill();
}

const KEY_COLORS = { key: '#ffc107', 'key-gold': '#ffc107', 'key-silver': '#d7dde3', 'key-old': '#c77d43' };

function keyShape(ctx, x, y, scale = 1, color = '#ffc107', dir = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * dir, scale);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillRect(6, -1.5, 16, 3);
  ctx.fillRect(16, 1, 3, 5);
  ctx.fillRect(20, 1, 3, 4);
  ctx.restore();
}

export function drawKeyPickup(ctx, key, t) {
  const y = key.y + Math.sin(t * 4) * 4;
  const rgb = { 'key-silver': '220,235,255', 'key-old': '230,150,90' }[key.id] ?? '255,220,90';
  const glow = ctx.createRadialGradient(key.x + 10, y, 2, key.x + 10, y, 26);
  glow.addColorStop(0, `rgba(${rgb},0.8)`);
  glow.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(key.x + 10, y, 26, 0, Math.PI * 2);
  ctx.fill();
  keyShape(ctx, key.x, y, 1.2, KEY_COLORS[key.id]);
}

function goldBarShape(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#ffb300';
  ctx.strokeStyle = '#8d5b00';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-15, 7);
  ctx.lineTo(15, 7);
  ctx.lineTo(10, -7);
  ctx.lineTo(-10, -7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe082';
  ctx.fillRect(-8, -5, 10, 3);
  ctx.restore();
}

export function drawGoldBar(ctx, g, t) {
  const cx = g.x + 15;
  const y = g.y + Math.sin(t * 4 + g.x) * 3;
  const glow = ctx.createRadialGradient(cx, y, 2, cx, y, 28);
  glow.addColorStop(0, 'rgba(255,200,60,0.7)');
  glow.addColorStop(1, 'rgba(255,200,60,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, y, 28, 0, Math.PI * 2);
  ctx.fill();
  goldBarShape(ctx, cx, y);
}

// open = 0 (zavřeno) až 1 (otevřeno)
export function drawChest(ctx, c, open, t) {
  const { x, width } = c;
  const top = GROUND_Y - 36;
  // Záře pokladu po otevření
  if (open > 0) {
    const glow = ctx.createRadialGradient(x + width / 2, top, 4, x + width / 2, top, 90);
    glow.addColorStop(0, `rgba(255,215,80,${0.8 * open})`);
    glow.addColorStop(1, 'rgba(255,215,80,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x + width / 2, top, 90, 0, Math.PI * 2);
    ctx.fill();
  }
  // Tělo truhly
  ctx.fillStyle = '#7b4a26';
  ctx.fillRect(x, top, width, 36);
  ctx.strokeStyle = '#4a2a12';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, top, width, 36);
  ctx.fillStyle = '#d4a017';
  ctx.fillRect(x + 8, top, 6, 36);
  ctx.fillRect(x + width - 14, top, 6, 36);
  // Víko – při otevírání se zvedá a sklápí dozadu
  ctx.save();
  ctx.translate(x, top);
  ctx.rotate(-open * 1.9);
  ctx.fillStyle = '#8d5630';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -10);
  ctx.quadraticCurveTo(width / 2, -26, width, -10);
  ctx.lineTo(width, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4a2a12';
  ctx.stroke();
  ctx.fillStyle = '#d4a017';
  ctx.fillRect(8, -16, 6, 16);
  ctx.fillRect(width - 14, -16, 6, 16);
  ctx.restore();
  if (open > 0) {
    // Zlato uvnitř
    ctx.fillStyle = '#ffca28';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(x + 12 + i * 11, top + 2 + Math.sin(t * 3 + i) * 1.5, 6, Math.PI, 0);
      ctx.fill();
    }
  } else {
    // Zámek
    ctx.fillStyle = '#d4a017';
    ctx.fillRect(x + width / 2 - 8, top - 4, 16, 16);
    ctx.fillStyle = '#1a1208';
    ctx.beginPath();
    ctx.arc(x + width / 2, top + 3, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + width / 2 - 1, top + 3, 2, 6);
  }
}

// Předmět v ruce nebo v inventáři. (x, y) = místo, kde ho drží ruka.
// 'cord' se nekreslí – šňůru kreslí drawCord až k ruce.
// swordAngle = natočení meče (radiány, 0 = vodorovně dopředu, záporné = nahoru)
function itemShape(ctx, item, x, y, dir, scale = 1, swordAngle = -0.9) {
  if (item === 'pistol') gunShape(ctx, x, y, dir, scale);
  else if (KEY_COLORS[item]) keyShape(ctx, x, y, 0.8 * scale, KEY_COLORS[item], dir);
  else if (item === 'diamond') diamondShape(ctx, x + dir * 6 * scale, y, 0.55 * scale);
  else if (item === 'glasses') glassesShape(ctx, x + dir * 10 * scale, y, 0.75 * scale);
  else if (item === 'sword') swordShape(ctx, x, y, dir, scale, swordAngle);
  else if (item === 'chicken') chickenShape(ctx, x + dir * 9 * scale, y, dir, 0.7 * scale);
  else if (item === 'medkit') medkitShape(ctx, x + dir * 9 * scale, y, 0.7 * scale);
  else if (item === 'nuggets') nuggetsShape(ctx, x + dir * 10 * scale, y, 0.75 * scale);
  else if (item === 'soup') soupShape(ctx, x + dir * 11 * scale, y, 0.7 * scale);
}

// Miska rajčatové polévky
function soupShape(ctx, cx, cy, scale, t = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  // Pára
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 2;
  [-6, 4].forEach((sx, i) => {
    ctx.beginPath();
    ctx.moveTo(sx, -8);
    ctx.quadraticCurveTo(sx + 5 * Math.sin(t * 3 + i), -16, sx, -24);
    ctx.stroke();
  });
  // Miska
  ctx.fillStyle = '#fafafa';
  ctx.strokeStyle = '#9e9e9e';
  ctx.beginPath();
  ctx.moveTo(-17, -5);
  ctx.quadraticCurveTo(-15, 12, 0, 12);
  ctx.quadraticCurveTo(15, 12, 17, -5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Polévka
  ctx.fillStyle = '#d84315';
  ctx.beginPath();
  ctx.ellipse(0, -5, 17, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff8a65';
  ctx.beginPath();
  ctx.ellipse(-5, -6, 4, 1.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Lžíce
  ctx.strokeStyle = '#b0bec5';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(6, -6);
  ctx.lineTo(16, -18);
  ctx.stroke();
  ctx.restore();
}

// Rukojeť je v bodě (x, y), čepel míří ve směru angle.
function swordShape(ctx, x, y, dir, scale, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * scale, scale);
  ctx.rotate(angle);
  ctx.fillStyle = '#6d4c41';
  ctx.fillRect(-7, -2, 8, 4); // rukojeť
  ctx.fillStyle = '#ffc107';
  ctx.fillRect(0, -6, 3, 12); // záštita
  ctx.fillStyle = '#e0e6ee';
  ctx.strokeStyle = '#78838f';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(3, -2.5);
  ctx.lineTo(28, -2.5);
  ctx.lineTo(33, 0);
  ctx.lineTo(28, 2.5);
  ctx.lineTo(3, 2.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// Kuřecí stehýnko
function chickenShape(ctx, cx, cy, dir, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(dir * scale, scale);
  ctx.fillStyle = '#f5f0e6';
  ctx.fillRect(-16, -2, 10, 4); // kost
  ctx.beginPath();
  ctx.arc(-17, -3, 3, 0, Math.PI * 2);
  ctx.arc(-17, 3, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a35a';
  ctx.strokeStyle = '#9c5a1e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(2, 0, 12, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function medkitShape(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#fafafa';
  ctx.strokeStyle = '#9e9e9e';
  ctx.lineWidth = 2;
  ctx.fillRect(-14, -10, 28, 20);
  ctx.strokeRect(-14, -10, 28, 20);
  ctx.fillRect(-5, -14, 10, 4);
  ctx.fillStyle = '#e53935';
  ctx.fillRect(-3, -7, 6, 14);
  ctx.fillRect(-7, -3, 14, 6);
  ctx.restore();
}

// Krabička s nugetkami
function nuggetsShape(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#d7a04a';
  ctx.strokeStyle = '#8a5a1a';
  ctx.lineWidth = 1.5;
  [
    [-8, -9],
    [2, -11],
    [10, -8],
    [-3, -14],
  ].forEach(([nx, ny]) => {
    ctx.beginPath();
    ctx.ellipse(nx, ny, 6, 4.5, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
  ctx.fillStyle = '#e53935';
  ctx.beginPath();
  ctx.moveTo(-14, -8);
  ctx.lineTo(14, -8);
  ctx.lineTo(11, 12);
  ctx.lineTo(-11, 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffca28';
  ctx.fillRect(-6, -2, 12, 3);
  ctx.fillRect(-6, 4, 12, 3);
  ctx.restore();
}

function diamondShape(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#7fe3ff';
  ctx.strokeStyle = '#1f7ea8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-14, -5);
  ctx.lineTo(-8, -13);
  ctx.lineTo(8, -13);
  ctx.lineTo(14, -5);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(31,126,168,0.7)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-14, -5);
  ctx.lineTo(14, -5);
  ctx.moveTo(-5, -5);
  ctx.lineTo(0, 14);
  ctx.lineTo(5, -5);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(-7, -11, 5, 3);
  ctx.restore();
}

function glassesShape(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#212121';
  ctx.lineWidth = 2.5;
  ctx.fillStyle = 'rgba(160,120,255,0.6)';
  [-9, 9].forEach((ox) => {
    ctx.beginPath();
    ctx.arc(ox, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
  ctx.beginPath();
  ctx.moveTo(-2, -1);
  ctx.quadraticCurveTo(0, -4, 2, -1);
  ctx.stroke();
  ctx.restore();
}

// Předmět k sebrání ležící ve světě (klíče, diamant, brýle).
export function drawPickup(ctx, item, t) {
  if (KEY_COLORS[item.id]) {
    drawKeyPickup(ctx, item, t);
    return;
  }
  const cx = item.x + 12;
  const y = item.y + Math.sin(t * 4 + item.x) * 4;
  const color =
    { diamond: '127,227,255', glasses: '190,150,255', sword: '220,230,255', medkit: '255,120,120', soup: '255,140,90' }[item.id] ??
    '255,200,120';
  const glow = ctx.createRadialGradient(cx, y, 2, cx, y, 28);
  glow.addColorStop(0, `rgba(${color},0.8)`);
  glow.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, y, 28, 0, Math.PI * 2);
  ctx.fill();
  if (item.id === 'diamond') {
    diamondShape(ctx, cx, y, 1);
    // Třpyt
    const tw = (Math.sin(t * 6) + 1) / 2;
    ctx.fillStyle = `rgba(255,255,255,${tw})`;
    ctx.fillRect(cx + 9, y - 16, 2, 8);
    ctx.fillRect(cx + 6, y - 13, 8, 2);
  } else if (item.id === 'glasses') {
    glassesShape(ctx, cx, y, 1.1);
  } else if (item.id === 'sword') {
    swordShape(ctx, cx - 14, y + 6, 1, 1.1, -0.35);
  } else if (item.id === 'chicken') {
    chickenShape(ctx, cx + 3, y, 1, 1);
  } else if (item.id === 'medkit') {
    medkitShape(ctx, cx, y, 1);
  } else if (item.id === 'soup') {
    soupShape(ctx, cx, y + 4, 1.1, t);
  }
}

// ---------- Gorila, kameny, pejsek a kočičky ----------

export function drawGorilla(ctx, g, t) {
  if (g.dead && g.deathTime > 1.5) return;
  const cx = g.x + g.width / 2;
  const top = GROUND_Y - g.height;
  ctx.save();
  if (g.dead) {
    // Svalí se na záda a zmizí
    ctx.globalAlpha = Math.max(0, 1 - g.deathTime / 1.5);
    ctx.translate(cx + 30, GROUND_Y);
    ctx.rotate(Math.min(1, g.deathTime * 2) * (Math.PI / 2));
    ctx.translate(-(cx + 30), -GROUND_Y);
  }
  const fur = g.flash > 0 ? '#ffffff' : '#2f2f35';
  const skin = g.flash > 0 ? '#ffffff' : '#6d5a4e';
  // Nohy
  ctx.fillStyle = fur;
  ctx.fillRect(cx - 30, GROUND_Y - 40, 22, 40);
  ctx.fillRect(cx + 8, GROUND_Y - 40, 22, 40);
  // Tělo
  ctx.beginPath();
  ctx.ellipse(cx, top + 72, 44, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  // Hruď
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(cx - 4, top + 78, 24, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  // Ruce – levá hází kámen, jinak si gorila bubnuje na hruď
  ctx.strokeStyle = fur;
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  const beat = g.dead ? 0 : Math.sin(t * 10) * 6;
  ctx.beginPath();
  if (g.throwAnim > 0) {
    ctx.moveTo(cx - 32, top + 50);
    ctx.lineTo(cx - 40, top + 10);
  } else {
    ctx.moveTo(cx - 36, top + 50);
    ctx.lineTo(cx - 18, top + 76 + beat);
  }
  ctx.moveTo(cx + 36, top + 50);
  ctx.lineTo(cx + 42, top + 112);
  ctx.stroke();
  // Hlava
  ctx.fillStyle = fur;
  ctx.beginPath();
  ctx.arc(cx - 6, top + 22, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(cx - 12, top + 28, 15, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  // Oči a nos (kouká doleva na panáčka)
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(cx - 19, top + 20, 2.6, 0, Math.PI * 2);
  ctx.arc(cx - 7, top + 20, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(cx - 17, top + 30, 8, 3);
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - 24, top + 13);
  ctx.lineTo(cx - 14, top + 16);
  ctx.moveTo(cx - 2, top + 13);
  ctx.lineTo(cx - 12, top + 16);
  ctx.stroke();
  ctx.restore();
}

export function drawStones(ctx, stones) {
  stones.forEach((s) => {
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.rot);
    ctx.fillStyle = '#8d8a85';
    ctx.strokeStyle = '#55514c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-9, -3);
    ctx.lineTo(-4, -9);
    ctx.lineTo(6, -8);
    ctx.lineTo(10, 0);
    ctx.lineTo(5, 8);
    ctx.lineTo(-6, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });
}

// Pejsek: leží smutný s poraněným ocáskem, po vyléčení stojí a vrtí ocáskem s obvazem.
function dogShape(ctx, x, t, state) {
  const lying = state === 'blocking';
  const running = state === 'running';
  const bodyY = lying ? GROUND_Y - 14 : GROUND_Y - 24;
  const hop = running ? Math.abs(Math.sin(t * 14)) * 6 : 0;
  ctx.save();
  ctx.translate(0, -hop);
  ctx.lineCap = 'round';
  // Nohy
  ctx.strokeStyle = '#a0612f';
  ctx.lineWidth = 6;
  if (!lying) {
    const leg = running ? Math.sin(t * 14) * 6 : 0;
    ctx.beginPath();
    [x + 14, x + 22, x + 42, x + 50].forEach((lx, i) => {
      ctx.moveTo(lx, bodyY + 6);
      ctx.lineTo(lx + (i % 2 ? leg : -leg), GROUND_Y);
    });
    ctx.stroke();
  }
  // Ocásek
  const wag = lying ? 0 : Math.sin(t * 18) * 0.6;
  const tailBase = { x: x + 6, y: bodyY - 4 };
  const tailTip = lying
    ? { x: x - 14, y: GROUND_Y - 4 }
    : { x: tailBase.x - 14 * Math.cos(wag), y: tailBase.y - 16 + Math.sin(wag) * 6 };
  ctx.strokeStyle = '#a0612f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(tailBase.x, tailBase.y);
  ctx.lineTo(tailTip.x, tailTip.y);
  ctx.stroke();
  const mid = { x: (tailBase.x + tailTip.x) / 2, y: (tailBase.y + tailTip.y) / 2 };
  if (lying) {
    // Poraněné místo
    ctx.fillStyle = '#e53935';
    ctx.beginPath();
    ctx.arc(mid.x, mid.y, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Obvaz
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(mid.x, mid.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e53935';
    ctx.fillRect(mid.x - 1, mid.y - 3, 2, 6);
    ctx.fillRect(mid.x - 3, mid.y - 1, 6, 2);
  }
  // Tělo
  ctx.fillStyle = '#c47a3c';
  ctx.beginPath();
  ctx.ellipse(x + 30, bodyY, 26, lying ? 11 : 13, 0, 0, Math.PI * 2);
  ctx.fill();
  // Hlava
  const hx = x + 58;
  const hy = lying ? GROUND_Y - 16 : bodyY - 14;
  ctx.beginPath();
  ctx.arc(hx, hy, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a4520';
  ctx.beginPath();
  ctx.ellipse(hx - 6, hy - 2, 4, 9, lying ? 0.3 : -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(hx + 11, hy + 2, 2.5, 0, Math.PI * 2);
  ctx.fill();
  if (lying) {
    // Smutné oko a slzička
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(hx + 4, hy - 1, 2.5, Math.PI * 0.1, Math.PI * 0.9);
    ctx.stroke();
    ctx.fillStyle = '#64b5f6';
    ctx.beginPath();
    ctx.arc(hx + 5, hy + 4 + ((t * 8) % 6), 1.6, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(hx + 4, hy - 3, 2, 0, Math.PI * 2);
    ctx.fill();
    // Jazyk
    ctx.fillStyle = '#ef7a8f';
    ctx.fillRect(hx + 6, hy + 6, 4, 6);
  }
  ctx.restore();
}

const CAT_COLORS = ['#f4a340', '#9e9e9e', '#3a3a3a'];

// Veselá kočička – poskakuje a má ocásek nahoru
function catShape(ctx, x, t, i, running) {
  const hop = Math.abs(Math.sin(t * (running ? 14 : 5) + i * 1.3)) * (running ? 8 : 10);
  const base = GROUND_Y - hop;
  const color = CAT_COLORS[i % CAT_COLORS.length];
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  // Ocásek
  ctx.beginPath();
  ctx.moveTo(x + 2, base - 14);
  ctx.quadraticCurveTo(x - 10, base - 26, x - 4 + Math.sin(t * 6 + i) * 4, base - 38);
  ctx.stroke();
  // Nožky
  ctx.lineWidth = 4;
  ctx.beginPath();
  [x + 6, x + 12, x + 22, x + 28].forEach((lx) => {
    ctx.moveTo(lx, base - 10);
    ctx.lineTo(lx, base);
  });
  ctx.stroke();
  // Tělo
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x + 17, base - 15, 16, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  // Hlava s oušky
  const hx = x + 34;
  const hy = base - 26;
  ctx.beginPath();
  ctx.arc(hx, hy, 10, 0, Math.PI * 2);
  ctx.moveTo(hx - 9, hy - 4);
  ctx.lineTo(hx - 7, hy - 16);
  ctx.lineTo(hx - 1, hy - 9);
  ctx.moveTo(hx + 9, hy - 4);
  ctx.lineTo(hx + 7, hy - 16);
  ctx.lineTo(hx + 1, hy - 9);
  ctx.fill();
  // Zavřená veselá očička a úsměv
  ctx.strokeStyle = i === 2 ? '#ffeb3b' : '#222';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(hx - 4, hy - 1, 2.5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.moveTo(hx + 6.5, hy - 1);
  ctx.arc(hx + 4, hy - 1, 2.5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(hx, hy + 3, 3.5, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.fillStyle = '#ef7a8f';
  ctx.beginPath();
  ctx.arc(hx, hy + 2, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// a = konfigurace z levelu, state = { state, offset }
export function drawAnimals(ctx, a, state, t) {
  const running = state.state === 'running';
  a.cats.forEach((cx, i) => catShape(ctx, cx + state.offset, t, i, running));
  dogShape(ctx, a.dogX + state.offset, t, state.state);
  // Srdíčka po vyléčení
  if (state.state === 'healed') {
    ctx.fillStyle = '#e91e63';
    ctx.font = 'bold 18px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('♥', a.dogX + 58, GROUND_Y - 60 - ((t * 30) % 20));
    ctx.fillText('♥', a.dogX + 80, GROUND_Y - 70 - ((t * 30 + 10) % 20));
  }
}

// ---------- Mimino a hra „Donner, Wetter, Blitz“ ----------

// bg = konfigurace z levelu, b = { phase, elapsed, done, doneTime }
export function drawBabyGame(ctx, bg, b, t) {
  // Startovní čára – šachovnicový pruh přes zem a vlaječka
  const sx = bg.startX;
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 2; j++) {
      ctx.fillStyle = (i + j) % 2 ? '#222' : '#fafafa';
      ctx.fillRect(sx - 6 + j * 6, GROUND_Y + i * 6 - 2, 6, 6);
    }
  }
  ctx.fillStyle = '#5d4037';
  ctx.fillRect(sx - 2, GROUND_Y - 90, 4, 90);
  ctx.fillStyle = '#e53935';
  ctx.beginPath();
  ctx.moveTo(sx + 2, GROUND_Y - 90);
  ctx.lineTo(sx + 34, GROUND_Y - 80 + Math.sin(t * 4) * 2);
  ctx.lineTo(sx + 2, GROUND_Y - 70);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 10px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('START', sx + 4, GROUND_Y - 77);

  // Mimino sedí na dece
  const x = bg.babyX;
  const cx = x + 25;
  const blitz = !b.done && b.phase === 'blitz';
  const bounce = b.done ? Math.abs(Math.sin(t * 8)) * 8 : !blitz ? Math.abs(Math.sin(t * 10)) * 2 : 0;
  ctx.fillStyle = '#90caf9';
  ctx.fillRect(x - 15, GROUND_Y - 4, 80, 6);
  ctx.save();
  ctx.translate(0, -bounce);
  ctx.lineCap = 'round';
  // Nožičky
  ctx.strokeStyle = '#ffd7a8';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(cx - 8, GROUND_Y - 10);
  ctx.lineTo(cx - 20, GROUND_Y - 5);
  ctx.moveTo(cx + 8, GROUND_Y - 10);
  ctx.lineTo(cx + 20, GROUND_Y - 5);
  ctx.stroke();
  // Tělíčko v dupačkách a plenka
  ctx.fillStyle = '#f48fb1';
  ctx.beginPath();
  ctx.ellipse(cx, GROUND_Y - 22, 16, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(cx, GROUND_Y - 10, 14, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Ručičky – při BLITZ nahoře, jinak mávají
  ctx.strokeStyle = '#ffd7a8';
  ctx.lineWidth = 6;
  const wave = Math.sin(t * 12) * 6;
  ctx.beginPath();
  if (blitz || b.done) {
    ctx.moveTo(cx - 12, GROUND_Y - 30);
    ctx.lineTo(cx - 22, GROUND_Y - 52);
    ctx.moveTo(cx + 12, GROUND_Y - 30);
    ctx.lineTo(cx + 22, GROUND_Y - 52);
  } else {
    ctx.moveTo(cx - 12, GROUND_Y - 28);
    ctx.lineTo(cx - 24, GROUND_Y - 34 + wave);
    ctx.moveTo(cx + 12, GROUND_Y - 28);
    ctx.lineTo(cx + 24, GROUND_Y - 34 - wave);
  }
  ctx.stroke();
  // Hlavička s pačesem
  const hy = GROUND_Y - 50;
  ctx.fillStyle = '#ffd7a8';
  ctx.beginPath();
  ctx.arc(cx, hy, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8d6e63';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, hy - 14);
  ctx.quadraticCurveTo(cx + 6, hy - 22, cx + 2, hy - 18);
  ctx.stroke();
  // Obličej – kouká doleva na panáčka
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(cx - 6, hy - 2, 1.8, 0, Math.PI * 2);
  ctx.arc(cx + 3, hy - 2, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c2185b';
  ctx.beginPath();
  if (blitz) ctx.ellipse(cx - 2, hy + 6, 3.5, 4.5, 0, 0, Math.PI * 2); // křičí
  else ctx.arc(cx - 2, hy + 4, 4, 0.1, Math.PI - 0.1);
  ctx.fill();
  ctx.fillStyle = 'rgba(239,122,143,0.6)';
  ctx.beginPath();
  ctx.arc(cx - 11, hy + 3, 3, 0, Math.PI * 2);
  ctx.arc(cx + 8, hy + 3, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Bublina s vykřikovaným slovem
  let text = null;
  if (b.done) text = b.doneTime < 3 ? 'Yay! 😄' : null;
  else text = { donner: 'Donner!', wetter: 'Wetter!', blitz: 'BLITZ! ⚡' }[b.phase];
  if (text) {
    const bx = cx - 30;
    const by = GROUND_Y - 112;
    ctx.font = blitz ? 'bold 22px system-ui, sans-serif' : 'bold 17px system-ui, sans-serif';
    const tw = ctx.measureText(text).width + 20;
    ctx.fillStyle = blitz ? '#fff59d' : '#ffffff';
    ctx.strokeStyle = blitz ? '#f9a825' : '#555';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx - tw / 2, by - 18, tw, 32, 10);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx + 6, by + 14);
    ctx.lineTo(cx - 8, GROUND_Y - 68);
    ctx.lineTo(bx + 18, by + 14);
    ctx.fill();
    ctx.fillStyle = blitz ? '#e65100' : '#333';
    ctx.textAlign = 'center';
    ctx.fillText(text, bx, by + 5);
  }
}

// ---------- Level 7: páčky, láva, mříž, zlý panáček ----------

// Páčka na podstavci s číslem; po zatažení je překlopená doprava.
export function drawLever(ctx, lever, n) {
  const x = lever.x;
  ctx.fillStyle = '#5c566a';
  ctx.fillRect(x - 16, GROUND_Y - 14, 32, 14);
  ctx.fillStyle = '#7a7389';
  ctx.fillRect(x - 16, GROUND_Y - 14, 32, 3);
  const angle = lever.pulled ? 0.7 : -0.7;
  ctx.save();
  ctx.translate(x, GROUND_Y - 12);
  ctx.rotate(angle);
  ctx.strokeStyle = '#9e9e9e';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -36);
  ctx.stroke();
  ctx.fillStyle = '#e53935';
  ctx.beginPath();
  ctx.arc(0, -38, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Číslo páčky
  ctx.fillStyle = '#ffcf4a';
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(String(n), x, GROUND_Y - 62);
}

export function drawLavaHole(ctx, h, t) {
  ctx.fillStyle = '#1a0a05';
  ctx.fillRect(h.x, GROUND_Y, h.width, VIEW_H - GROUND_Y);
  const g = ctx.createLinearGradient(0, GROUND_Y + 25, 0, VIEW_H);
  g.addColorStop(0, '#ffb300');
  g.addColorStop(1, '#d84315');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(h.x, VIEW_H);
  for (let x = 0; x <= h.width; x += 7) {
    ctx.lineTo(h.x + x, GROUND_Y + 30 + Math.sin(t * 5 + x / 6) * 3);
  }
  ctx.lineTo(h.x + h.width, VIEW_H);
  ctx.closePath();
  ctx.fill();
  // Otevřená padací dvířka po stranách
  ctx.fillStyle = '#4e342e';
  ctx.fillRect(h.x - 4, GROUND_Y, 6, 30);
  ctx.fillRect(h.x + h.width - 2, GROUND_Y, 6, 30);
}

// open = 0 (dole) až 1 (vytažená nahoru)
export function drawGate(ctx, gate, open) {
  const bottom = GROUND_Y - open * (GROUND_Y - 40);
  // Rám
  ctx.fillStyle = '#2c2833';
  ctx.fillRect(gate.x - 14, 0, 10, GROUND_Y);
  ctx.fillRect(gate.x + gate.width + 4, 0, 10, GROUND_Y);
  ctx.fillRect(gate.x - 14, 0, gate.width + 28, 30);
  // Mříž
  ctx.strokeStyle = '#78838f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let x = gate.x; x <= gate.x + gate.width; x += gate.width / 3) {
    ctx.moveTo(x, 30);
    ctx.lineTo(x, bottom);
  }
  for (let y = bottom - 10; y > 30; y -= 36) {
    ctx.moveTo(gate.x - 2, y);
    ctx.lineTo(gate.x + gate.width + 2, y);
  }
  ctx.stroke();
  // Hroty dole
  ctx.fillStyle = '#78838f';
  for (let x = gate.x; x <= gate.x + gate.width; x += gate.width / 3) {
    ctx.beginPath();
    ctx.moveTo(x - 4, bottom);
    ctx.lineTo(x, bottom + 9);
    ctx.lineTo(x + 4, bottom);
    ctx.fill();
  }
}

// Zlý panáček na vysoké kamenné plošině; kouká na panáčka hráče.
export function drawBaddie(ctx, b, throwing, player, t) {
  // Plošina (sloup)
  ctx.fillStyle = '#4a4458';
  ctx.fillRect(b.x, b.top, b.width, GROUND_Y - b.top);
  ctx.fillStyle = '#5c566a';
  ctx.fillRect(b.x - 6, b.top, b.width + 12, 10);
  ctx.fillStyle = '#3d3846';
  for (let y = b.top + 24, row = 0; y < GROUND_Y; y += 28, row++) {
    ctx.fillRect(b.x + (row % 2 ? 10 : 45), y, 30, 4);
  }
  const cx = b.x + b.width / 2;
  const feet = b.top;
  const dir = player.x + player.w / 2 < cx ? -1 : 1;
  ctx.save();
  ctx.lineCap = 'round';
  // Nohy
  ctx.strokeStyle = '#212121';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - 4, feet - 18);
  ctx.lineTo(cx - 7, feet);
  ctx.moveTo(cx + 4, feet - 18);
  ctx.lineTo(cx + 7, feet);
  ctx.stroke();
  // Tělo – tmavý plášť
  ctx.fillStyle = '#37203f';
  ctx.beginPath();
  ctx.moveTo(cx - 13, feet - 16);
  ctx.lineTo(cx - 9, feet - 40);
  ctx.lineTo(cx + 9, feet - 40);
  ctx.lineTo(cx + 13, feet - 16);
  ctx.closePath();
  ctx.fill();
  // Ruce – jedna se napřahuje k hodu
  ctx.strokeStyle = '#9e8c7a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx + dir * 8, feet - 36);
  if (throwing) ctx.lineTo(cx + dir * 4, feet - 58);
  else ctx.lineTo(cx + dir * 16, feet - 46 + Math.sin(t * 6) * 3);
  ctx.moveTo(cx - dir * 8, feet - 36);
  ctx.lineTo(cx - dir * 14, feet - 24);
  ctx.stroke();
  if (!throwing) {
    // Kámen připravený v ruce
    ctx.fillStyle = '#8d8a85';
    ctx.beginPath();
    ctx.arc(cx + dir * 17, feet - 48 + Math.sin(t * 6) * 3, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Hlava s kapucí, rudé oči a zamračené obočí
  ctx.fillStyle = '#9e8c7a';
  ctx.beginPath();
  ctx.arc(cx, feet - 50, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#37203f';
  ctx.beginPath();
  ctx.arc(cx, feet - 52, 11, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#ff1744';
  ctx.beginPath();
  ctx.arc(cx + dir * 2, feet - 50, 1.8, 0, Math.PI * 2);
  ctx.arc(cx + dir * 7, feet - 50, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cx, feet - 55);
  ctx.lineTo(cx + dir * 4, feet - 53);
  ctx.moveTo(cx + dir * 9, feet - 55);
  ctx.lineTo(cx + dir * 5, feet - 53);
  ctx.moveTo(cx + dir * 1, feet - 45);
  ctx.lineTo(cx + dir * 7, feet - 46);
  ctx.stroke();
  ctx.restore();
}

export function drawFallingRock(ctx, r) {
  ctx.save();
  ctx.translate(r.x, r.y);
  ctx.rotate(r.rot);
  ctx.fillStyle = '#8a8580';
  ctx.strokeStyle = '#55514c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-28, -6);
  ctx.lineTo(-16, -26);
  ctx.lineTo(12, -24);
  ctx.lineTo(28, -4);
  ctx.lineTo(20, 22);
  ctx.lineTo(-18, 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// ---------- Balvan, duchovská bariéra, oheň ----------

// state = { x, state, pull, angle }; hand = { x, y } když panáček drží šňůrku, jinak null
export function drawBoulder(ctx, b, state, hand) {
  const r = b.height / 2;
  const cx = state.x + b.width / 2;
  const cy = GROUND_Y - r;
  // Šňůrka trčí z levé spodní části balvanu
  if (state.state === 'blocking') {
    const shake = state.pull > 0 ? Math.sin(performance.now() / 25) * state.pull * 1.5 : 0;
    const from = { x: state.x + 14 + shake, y: GROUND_Y - 30 };
    const end = hand ?? { x: b.cordX, y: GROUND_Y - 8 };
    ctx.strokeStyle = '#e0c48a';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    if (hand) ctx.lineTo(end.x, end.y);
    else ctx.quadraticCurveTo(from.x - 8, GROUND_Y - 4, end.x, end.y);
    ctx.stroke();
    if (!hand) {
      ctx.fillStyle = '#e0c48a';
      ctx.beginPath();
      ctx.arc(end.x, end.y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(state.angle);
  ctx.scale(b.width / b.height, 1);
  ctx.fillStyle = '#8a8580';
  ctx.strokeStyle = '#55514c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  const pts = 11;
  for (let i = 0; i < pts; i++) {
    const a = (i / pts) * Math.PI * 2;
    const rr = r * (0.9 + ((i * 7) % 3) * 0.05);
    if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
    else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Praskliny a skvrny
  ctx.strokeStyle = '#6b6661';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-r * 0.4, -r * 0.5);
  ctx.lineTo(-r * 0.1, -r * 0.2);
  ctx.lineTo(-r * 0.25, r * 0.1);
  ctx.moveTo(r * 0.3, r * 0.2);
  ctx.lineTo(r * 0.5, r * 0.45);
  ctx.stroke();
  ctx.fillStyle = '#a19c96';
  ctx.beginPath();
  ctx.ellipse(-r * 0.35, -r * 0.55, r * 0.2, r * 0.1, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawGhostGate(ctx, gate, alpha, t) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const g = ctx.createLinearGradient(gate.x, 0, gate.x + gate.width, 0);
  g.addColorStop(0, 'rgba(150,90,255,0)');
  g.addColorStop(0.5, 'rgba(150,90,255,0.55)');
  g.addColorStop(1, 'rgba(150,90,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(gate.x - 10, 0, gate.width + 20, GROUND_Y);
  ctx.strokeStyle = 'rgba(220,200,255,0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    for (let y = 0; y <= GROUND_Y; y += 10) {
      const x = gate.x + gate.width / 2 + Math.sin(y / 30 + t * 3 + i * 2) * (gate.width / 2);
      if (y === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

// cooking = právě se v ohni něco peče (plameny šlehají výš)
export function drawFire(ctx, fire, t, cooking) {
  const cx = fire.x + fire.width / 2;
  // Kameny kolem
  ctx.fillStyle = '#757575';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.ellipse(fire.x + 4 + i * ((fire.width - 8) / 5), GROUND_Y - 4, 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Polena
  ctx.strokeStyle = '#5d4037';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 22, GROUND_Y - 4);
  ctx.lineTo(cx + 16, GROUND_Y - 16);
  ctx.moveTo(cx + 22, GROUND_Y - 4);
  ctx.lineTo(cx - 16, GROUND_Y - 16);
  ctx.stroke();
  // Záře
  const h = cooking ? 70 : 48;
  const glow = ctx.createRadialGradient(cx, GROUND_Y - 25, 4, cx, GROUND_Y - 25, 90);
  glow.addColorStop(0, 'rgba(255,170,60,0.55)');
  glow.addColorStop(1, 'rgba(255,170,60,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, GROUND_Y - 25, 90, 0, Math.PI * 2);
  ctx.fill();
  // Plameny
  [
    ['#ff5722', 1, 0],
    ['#ff9800', 0.75, 1.7],
    ['#ffeb3b', 0.45, 3.1],
  ].forEach(([color, size, ph]) => {
    const fh = h * size * (0.85 + Math.sin(t * 11 + ph) * 0.15);
    const fw = 18 * size + 4;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx - fw, GROUND_Y - 10);
    ctx.quadraticCurveTo(cx - fw, GROUND_Y - 10 - fh * 0.6, cx + Math.sin(t * 7 + ph) * 5, GROUND_Y - 10 - fh);
    ctx.quadraticCurveTo(cx + fw, GROUND_Y - 10 - fh * 0.6, cx + fw, GROUND_Y - 10);
    ctx.closePath();
    ctx.fill();
  });
}

// ---------- Jáma, šňůra, duchové ----------

const PULLEY_Y = 110;

// cover = 0 (otevřená jáma) až 1 (zakrytá poklopem)
export function drawPit(ctx, pit, cover) {
  const { x, width } = pit;
  // Díra až dolů, s bodáky na dně
  ctx.fillStyle = '#05040a';
  ctx.fillRect(x, GROUND_Y, width, VIEW_H - GROUND_Y);
  ctx.fillStyle = '#2a2633';
  for (let i = 0; i < width; i += 20) {
    ctx.beginPath();
    ctx.moveTo(x + i, VIEW_H);
    ctx.lineTo(x + i + 10, VIEW_H - 18);
    ctx.lineTo(x + i + 20, VIEW_H);
    ctx.fill();
  }
  // Poklop (dřevěná prkna) se vysouvá zleva
  const cw = width * cover;
  if (cw > 0) {
    ctx.fillStyle = '#6d4c41';
    ctx.fillRect(x, GROUND_Y, cw, 12);
    ctx.strokeStyle = '#3e2723';
    ctx.lineWidth = 2;
    for (let px = x; px < x + cw; px += 35) {
      ctx.strokeRect(px, GROUND_Y, Math.min(35, x + cw - px), 12);
    }
    ctx.fillStyle = '#8d6e63';
    ctx.fillRect(x, GROUND_Y, cw, 3);
  }
  // Sloupek s kladkou, ze které visí šňůra
  const postX = pit.cordX + 34;
  ctx.fillStyle = '#5d4037';
  ctx.fillRect(postX - 4, PULLEY_Y - 10, 8, GROUND_Y - PULLEY_Y + 10);
  ctx.fillRect(pit.cordX - 4, PULLEY_Y - 12, postX - pit.cordX + 8, 6);
  ctx.fillStyle = '#9e9e9e';
  ctx.beginPath();
  ctx.arc(pit.cordX, PULLEY_Y, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#424242';
  ctx.beginPath();
  ctx.arc(pit.cordX, PULLEY_Y, 2.5, 0, Math.PI * 2);
  ctx.fill();
}

// hand = { x, y } když panáček šňůru drží, jinak null
export function drawCord(ctx, pit, cover, hand, locked) {
  ctx.save();
  ctx.strokeStyle = '#e0c48a';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  // Z kladky k přední hraně poklopu
  ctx.beginPath();
  ctx.moveTo(pit.cordX + 6, PULLEY_Y);
  ctx.lineTo(pit.x + pit.width * cover, GROUND_Y + 4);
  ctx.stroke();
  // Volný konec – v ruce, nebo visí dolů s úchytem
  if (!locked) {
    const end = hand ?? { x: pit.cordX, y: GROUND_Y - 40 };
    ctx.beginPath();
    ctx.moveTo(pit.cordX - 6, PULLEY_Y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
    if (!hand) {
      ctx.fillStyle = '#c62828';
      ctx.fillRect(end.x - 5, end.y, 10, 12);
    }
  }
  ctx.restore();
}

// opts: { flash, angry, alpha } – angry = duch na boj mečem (načervenalý s rudýma očima)
export function drawGhost(ctx, pos, t, opts = {}) {
  const { x, y, dir } = pos;
  const { flash = false, angry = false, alpha = 1 } = opts;
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = 0.85 * alpha;
  ctx.fillStyle = flash ? '#ffffff' : angry ? '#f3dcef' : '#eef3ff';
  ctx.beginPath();
  ctx.arc(x, y - 6, 18, Math.PI, 0);
  ctx.lineTo(x + 18, y + 18);
  // Vlnitý spodní okraj
  for (let i = 0; i < 4; i++) {
    const wx = x + 18 - (i + 1) * 9;
    ctx.quadraticCurveTo(wx + 4.5, y + 10 + Math.sin(t * 8 + i) * 3, wx, y + 18);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = angry ? '#b71c1c' : '#1b1b2f';
  ctx.beginPath();
  ctx.ellipse(x - 6 + dir * 3, y - 8, 3.5, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 6 + dir * 3, y - 8, 3.5, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  if (angry) {
    // Zamračené obočí
    ctx.strokeStyle = '#4a0e0e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 11 + dir * 3, y - 16);
    ctx.lineTo(x - 2 + dir * 3, y - 13);
    ctx.moveTo(x + 11 + dir * 3, y - 16);
    ctx.lineTo(x + 2 + dir * 3, y - 13);
    ctx.stroke();
    ctx.fillStyle = '#4a0e0e';
  }
  ctx.beginPath();
  ctx.ellipse(x + dir * 3, y + 3, 4, 3 + Math.sin(t * 5), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// open = 0 (zavřeno) až 1 (otevřeno)
export function drawDoor(ctx, door, worldW, open) {
  const top = GROUND_Y - door.height;
  // Skalní stěna
  ctx.fillStyle = '#2c2833';
  ctx.fillRect(door.x - 20, 0, worldW - door.x + 20, GROUND_Y);
  ctx.fillStyle = '#3d3846';
  for (let y = 20; y < GROUND_Y; y += 45) {
    ctx.fillRect(door.x - 10 + ((y * 7) % 30), y, 40, 12);
  }
  // Světlo za dveřmi
  const light = ctx.createLinearGradient(door.x, 0, door.x + door.width, 0);
  light.addColorStop(0, 'rgba(255,240,170,0.7)');
  light.addColorStop(1, 'rgba(255,255,230,1)');
  ctx.fillStyle = light;
  ctx.fillRect(door.x, top, door.width, door.height);
  // Dveřní křídlo (při otevírání se zužuje ke straně)
  const panelW = door.width * (1 - open * 0.85);
  ctx.fillStyle = '#7b4a26';
  ctx.fillRect(door.x, top, panelW, door.height);
  ctx.strokeStyle = '#4a2a12';
  ctx.lineWidth = 3;
  ctx.strokeRect(door.x, top, panelW, door.height);
  if (open < 0.3) {
    ctx.fillStyle = '#4a2a12';
    ctx.fillRect(door.x + 8, top + 15, door.width - 16, 3);
    ctx.fillRect(door.x + 8, top + door.height - 20, door.width - 16, 3);
    // Klíčová dírka
    ctx.fillStyle = '#ffc107';
    ctx.beginPath();
    ctx.arc(door.x + door.width - 14, top + 58, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1a1208';
    ctx.beginPath();
    ctx.arc(door.x + door.width - 14, top + 58, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(door.x + door.width - 15, top + 58, 2, 6);
  }
  // Zárubeň
  ctx.strokeStyle = '#5c566a';
  ctx.lineWidth = 6;
  ctx.strokeRect(door.x - 3, top - 3, door.width + 6, door.height + 3);
}

// ---------- Pavouk ----------

export function drawSpider(ctx, s) {
  if (s.dead && s.deathTime > 1.2) return;
  const cx = s.x + s.width / 2;
  const cy = GROUND_Y - 22;
  ctx.save();
  if (s.dead) {
    ctx.globalAlpha = Math.max(0, 1 - s.deathTime / 1.2);
    ctx.translate(cx, GROUND_Y - 10);
    ctx.scale(1, -1); // převrácený na zádech
    ctx.translate(-cx, -(GROUND_Y - 10));
  }
  const body = s.flash > 0 ? '#ffffff' : '#1b1b1f';
  // Nohy
  ctx.strokeStyle = s.flash > 0 ? '#fff' : '#2a2a30';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const wiggle = s.dead ? 0 : Math.sin(s.legPhase + i * 1.3) * 5;
    const spread = 8 + i * 7;
    [-1, 1].forEach((side) => {
      ctx.beginPath();
      ctx.moveTo(cx + side * 6, cy);
      ctx.lineTo(cx + side * (spread + 10), cy - 16 + wiggle);
      ctx.lineTo(cx + side * (spread + 18), GROUND_Y - (s.dead ? 30 : 0));
      ctx.stroke();
    });
  }
  // Zadeček a hlava
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(cx - s.dir * 10, cy - 4, 20, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + s.dir * 14, cy, 10, 0, Math.PI * 2);
  ctx.fill();
  // Červený znak na zádech
  ctx.fillStyle = '#c62828';
  ctx.beginPath();
  ctx.arc(cx - s.dir * 10, cy - 8, 4, 0, Math.PI * 2);
  ctx.fill();
  // Oči
  ctx.fillStyle = '#ff3b3b';
  [-3, 3].forEach((dy) => {
    ctx.beginPath();
    ctx.arc(cx + s.dir * 19, cy - 3 + dy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

// ---------- Panáček a střely ----------

// held = předmět v ruce ('pistol', klíče, 'diamond', 'cord') nebo 'glasses' (nasazené) nebo null
// slash = průběh máchnutí mečem (1 = začátek, 0 = žádné máchnutí)
export function drawPlayer(ctx, p, held, slash = 0) {
  const swordAngle = slash > 0 ? -1.6 + (1 - slash) * 2.2 : -0.9;
  // Brýle se nosí na očích, ne v ruce
  const wearingGlasses = held === 'glasses';
  if (wearingGlasses) held = null;
  const holding = !!held;
  const cx = p.x + p.w / 2;
  const feet = p.y + p.h;
  ctx.save();
  ctx.lineCap = 'round';

  if (p.crouching) {
    ctx.fillStyle = '#ffd7a8';
    ctx.beginPath();
    ctx.arc(cx + p.facing * 9, p.y + 8, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e53935';
    ctx.fillRect(p.x + 2, p.y + 10, p.w - 4, 10);
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 8, feet - 6);
    ctx.lineTo(cx - 12, feet);
    ctx.moveTo(cx + 8, feet - 6);
    ctx.lineTo(cx + 12, feet);
    ctx.stroke();
    if (held) itemShape(ctx, held, cx + p.facing * 14, p.y + 14, p.facing, 1, swordAngle);
  } else {
    const swing = p.onGround ? Math.sin(p.walkPhase) * 7 : 5;
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 3, feet - 16);
    ctx.lineTo(cx - 3 + swing, feet);
    ctx.moveTo(cx + 3, feet - 16);
    ctx.lineTo(cx + 3 - swing, feet);
    ctx.stroke();
    ctx.fillStyle = '#e53935';
    ctx.fillRect(p.x + 5, p.y + 16, p.w - 10, 20);
    ctx.strokeStyle = '#ffd7a8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (holding) {
      // Ruka natažená dopředu s pistolkou
      const sx = p.facing > 0 ? p.x + p.w - 6 : p.x + 6;
      ctx.moveTo(sx, p.y + 20);
      ctx.lineTo(sx + p.facing * 10, p.y + 22);
      const bx = p.facing > 0 ? p.x + 6 : p.x + p.w - 6;
      ctx.moveTo(bx, p.y + 20);
      ctx.lineTo(bx - p.facing * (5 + swing * 0.5), p.y + 32);
    } else {
      ctx.moveTo(p.x + 6, p.y + 20);
      ctx.lineTo(p.x + 1 - swing * 0.5, p.y + 32);
      ctx.moveTo(p.x + p.w - 6, p.y + 20);
      ctx.lineTo(p.x + p.w - 1 + swing * 0.5, p.y + 32);
    }
    ctx.stroke();
    if (held) {
      const hx = (p.facing > 0 ? p.x + p.w - 6 : p.x + 6) + p.facing * 10;
      itemShape(ctx, held, hx, p.y + 22, p.facing, 1, swordAngle);
    }
    ctx.fillStyle = '#ffd7a8';
    ctx.beginPath();
    ctx.arc(cx, p.y + 8, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  const headX = p.crouching ? cx + p.facing * 9 : cx;
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(headX + p.facing * 4, p.y + 7, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e88e5';
  ctx.fillRect(headX - 9, p.y - 2, 18, 5);
  if (wearingGlasses) glassesShape(ctx, headX + p.facing * 3, p.y + 7, 0.55);
  // Stopa máchnutí mečem
  if (held === 'sword' && slash > 0) {
    const hx = cx + p.facing * (p.crouching ? 14 : 19);
    const hy = p.y + (p.crouching ? 14 : 22);
    ctx.strokeStyle = `rgba(255,255,255,${0.7 * slash})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    const a0 = -1.6;
    const a1 = -1.6 + (1 - slash) * 2.2;
    if (p.facing > 0) ctx.arc(hx, hy, 34, a0, a1);
    else ctx.arc(hx, hy, 34, Math.PI - a1, Math.PI - a0);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawBullets(ctx, bullets) {
  ctx.fillStyle = '#ffd54f';
  bullets.forEach((b) => {
    ctx.fillRect(b.x, b.y - 2, 10, 4);
  });
}

// ---------- Texty a HUD ----------

export function drawHints(ctx, hints, theme) {
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = theme === 'meadow' ? 'rgba(20,30,50,0.75)' : 'rgba(240,228,255,0.75)';
  hints.forEach((h) => ctx.fillText(h.text, h.x, h.y));
}

export function drawHud(ctx, w) {
  // Level + inventář (rámeček = předmět v ruce)
  const SLOT = 40;
  ctx.fillStyle = 'rgba(15,20,32,0.6)';
  ctx.fillRect(10, 10, 104 + w.items.length * (SLOT + 4), 30);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`LEVEL ${w.level.id}`, 22, 31);
  w.items.forEach((item, i) => {
    const sx = 110 + i * (SLOT + 4);
    if (i === w.held) {
      ctx.strokeStyle = '#ffcf4a';
      ctx.lineWidth = 2;
      ctx.strokeRect(sx, 13, SLOT, 24);
    }
    const scale = { pistol: 1.4, sword: 0.85 }[item] ?? 1.2;
    itemShape(ctx, item, item === 'pistol' ? sx + 12 : sx + 9, item === 'sword' ? 28 : 25, 1, scale, -0.25);
  });
  if (w.items.length > 1) {
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText('Q = switch', 18, 56);
  }

  // Zlaté cihličky
  if (w.goldBars.length > 0) {
    const gx = VIEW_W - 130;
    ctx.fillStyle = 'rgba(15,20,32,0.6)';
    ctx.fillRect(gx, 10, 120, 30);
    goldBarShape(ctx, gx + 26, 25, 0.9);
    ctx.fillStyle = w.gold === w.goldBars.length ? '#ffcf4a' : '#fff';
    ctx.font = 'bold 16px system-ui, sans-serif';
    ctx.fillText(`${w.gold} / ${w.goldBars.length}`, gx + 52, 31);
  }

  if (w.spider && !w.spider.dead) {
    ctx.fillStyle = 'rgba(15,20,32,0.6)';
    ctx.fillRect(VIEW_W - 170, 10, 160, 30);
    ctx.fillStyle = '#fff';
    ctx.fillText('Spider', VIEW_W - 160, 31);
    for (let i = 0; i < w.level.spider.hp; i++) {
      ctx.fillStyle = i < w.spider.hp ? '#e53935' : '#555';
      ctx.fillRect(VIEW_W - 92 + i * 26, 18, 20, 14);
    }
  }

  const g = w.gorilla;
  if (g && !g.dead) {
    const bw = 90 + g.maxHp * 22;
    ctx.fillStyle = 'rgba(15,20,32,0.6)';
    ctx.fillRect(VIEW_W - bw - 10, 10, bw, 30);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Gorilla', VIEW_W - bw, 31);
    for (let i = 0; i < g.maxHp; i++) {
      ctx.fillStyle = i < g.hp ? '#e53935' : '#555';
      ctx.fillRect(VIEW_W - 10 - g.maxHp * 22 + i * 22, 18, 16, 14);
    }
  }

  if (w.bannerTime > 0) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, w.bannerTime);
    ctx.font = 'bold 56px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffcf4a';
    ctx.strokeStyle = '#1d2433';
    ctx.lineWidth = 6;
    ctx.strokeText(`LEVEL ${w.level.id}`, VIEW_W / 2, 150);
    ctx.fillText(`LEVEL ${w.level.id}`, VIEW_W / 2, 150);
    ctx.restore();
  }

  if (w.messageTime > 0) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, w.messageTime);
    ctx.font = 'bold 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#1d2433';
    ctx.lineWidth = 5;
    ctx.strokeText(w.message, VIEW_W / 2, 200);
    ctx.fillText(w.message, VIEW_W / 2, 200);
    ctx.restore();
  }
}
