// Szenen je Geschichte. VW steht in scene.html und ist der Standard.
function pizzaDraw(px, py, r, rot, bite = 0) {
  x.save(); x.translate(px, py); x.rotate(rot);
  x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 36; x.shadowOffsetY = 16;
  x.fillStyle = '#d9953f'; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill(); x.shadowColor = 'transparent';
  const g = x.createRadialGradient(-r * .2, -r * .2, 5, 0, 0, r); g.addColorStop(0, '#ffe08a'); g.addColorStop(1, '#f0ad3c');
  x.fillStyle = g; x.beginPath(); x.arc(0, 0, r * .85, 0, TAU); x.fill();
  for (let i = 0; i < 11; i++) { const a = i * 2.4, d = r * .68 * Math.sqrt((i + .6) / 11); x.fillStyle = '#c8362b'; x.beginPath(); x.arc(Math.cos(a) * d, Math.sin(a) * d, r * .11, 0, TAU); x.fill(); x.fillStyle = 'rgba(255,150,120,.5)'; x.beginPath(); x.arc(Math.cos(a) * d - 4, Math.sin(a) * d - 4, r * .045, 0, TAU); x.fill(); }
  x.strokeStyle = 'rgba(150,80,20,.55)'; x.lineWidth = 4;
  for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(i * Math.PI / 4) * r * .97, Math.sin(i * Math.PI / 4) * r * .97); x.stroke(); }
  x.restore();
}
function coin(px, py, r, spin = 0) {
  x.save(); x.translate(px, py); x.scale(Math.max(.18, Math.abs(Math.cos(spin))), 1);
  const g = x.createRadialGradient(-r * .3, -r * .3, 3, 0, 0, r); g.addColorStop(0, '#fff0a8'); g.addColorStop(.6, '#ffc233'); g.addColorStop(1, '#b87408');
  x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill();
  x.strokeStyle = 'rgba(120,70,0,.7)'; x.lineWidth = r * .09; x.beginPath(); x.arc(0, 0, r * .76, 0, TAU); x.stroke();
  txt('₿', 0, r * .05, r * 1.15, '#7a4a00');
  x.restore();
}
const de = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const big = (s, y, size, col, opt = {}) => txt(s, 540, y, size, col, { max: 960, stroke: 12, ...opt });
const outro = (t, u) => {
  pop(540, 420, u / .4, () => big('MEHR BÖRSEN-', 420, 102, C.white));
  pop(540, 535, (u - .12) / .4, () => big('GESCHICHTEN?', 535, 102, C.mint, { glow: C.mint }));
  pop(540, 740, (u - .35) / .45, () => { const s = 1 + .035 * Math.sin(t * 6); x.save(); x.translate(540, 740); x.scale(s, s); x.shadowColor = C.mint; x.shadowBlur = 45; x.fillStyle = C.mint; rr(-330, -70, 660, 140, 70); x.fill(); x.shadowBlur = 0; txt('+ @dasdepotdiary', 0, 4, 58, C.bg, { max: 580 }); x.restore(); });
  pop(540, 890, (u - .6) / .4, () => txt('Kanntest du die Story? 👇', 540, 890, 48, C.white, { w: 700 }));
  txt('Wahre Begebenheit · Keine Anlageberatung', 540, 975, 32, C.dim, { w: 600 });
};

const STORIES = {
  pizza: {
    title: 'BÖRSENGESCHICHTE · PIZZA 2010',
    ACCENT: [C.gold, C.blue, C.mint, C.gold, C.mint, C.gold, C.mint],
    MOOD: ['wow', 'explain', 'happy', 'smirk', 'wow', 'happy', 'happy'],
    GEST: ['both', 'point', null, 'point', 'both', null, 'wave'],
    HITS: [[0, '10.000'], [3, '41'], [4, 'Millionen']],
    SC: [
      (t, u) => {
        big('2 PIZZEN FÜR', 330, 96, C.white);
        big('10.000 BITCOIN', 450, 118, C.gold, { glow: 'rgba(255,211,92,.7)' });
        pizzaDraw(350, 740, 190, t * .5); pizzaDraw(730, 770, 170, -t * .4);
        for (let i = 0; i < 9; i++) coin(120 + i * 105, 940 + Math.sin(t * 4 + i) * 16, 34, t * 3 + i);
      },
      (t, u) => {
        pop(540, 330, u / .35, () => { card(330, 270, 420, 120, C.blue); txt('MAI 2010', 540, 332, 60, C.white); });
        card(90, 450, 900, 470, '#46538c');
        txt('FORUM', 160, 505, 34, C.dim, { align: 'left' });
        x.fillStyle = '#2b366b'; x.fillRect(130, 540, 820, 4);
        const line = 'Ich zahle 10.000 Bitcoin für zwei Pizzen.';
        const shown = line.slice(0, Math.floor(clamp((u - .5) / 2.6) * line.length));
        x.font = F(50, 700); let words = shown.split(' '), rows = [''];
        for (const w of words) { const test = (rows[rows.length - 1] + ' ' + w).trim(); if (x.measureText(test).width > 760) rows.push(w); else rows[rows.length - 1] = test; }
        rows.forEach((r, i) => txt(r + (i === rows.length - 1 && Math.sin(t * 9) > 0 ? '|' : ''), 150, 620 + i * 78, 50, C.white, { align: 'left', w: 700 }));
        txt('sinngemäß', 930, 880, 28, C.dim, { align: 'right', w: 600 });
      },
      (t, u) => {
        const p = eo(u / .8);
        pizzaDraw(lerp(-300, 360, p), 600, 200, t * .6);
        pizzaDraw(lerp(1380, 730, p), 660, 185, -t * .5);
        pop(540, 340, (u - .4) / .35, () => big('GELIEFERT!', 340, 110, C.mint, { glow: C.mint }));
        pop(540, 930, (u - .9) / .35, () => { x.fillStyle = C.mint; x.beginPath(); x.arc(540, 915, 66, 0, TAU); x.fill(); txt('✓', 540, 920, 84, C.bg); });
      },
      (t, u) => {
        const a = wt(3, '41', 2) - S[3].s;
        big('WERT DAMALS', 340, 66, C.dim);
        for (let i = 0; i < 5; i++) coin(240 + i * 150, 480, 62, t * 2 + i * .5);
        pop(540, 740, (u - .25) / .4, () => { card(180, 590, 720, 300, C.gold); txt(u < a - .15 ? '? $' : 'rund 41 $', 540, 715, 140, C.gold, { glow: C.gold, max: 660 }); txt('für 10.000 Bitcoin', 540, 825, 42, C.white, { w: 700 }); });
      },
      (t, u) => {
        const a = wt(4, 'Millionen', 1.4) - S[4].s;
        for (let i = 0; i < 36; i++) { const px = rnd(i + 3) * W, py = 230 + ((rnd(i + 21) * 780 + u * (170 + rnd(i) * 260)) % 780); x.globalAlpha = .6; coin(px, py, 22 + rnd(i + 9) * 24, t * 5 + i); x.globalAlpha = 1; }
        big('HEUTE WÄREN DAS', 340, 66, C.white);
        const v = DATA.btc * 10000 / 1e6 * eo(u / Math.max(.8, a));
        pop(540, 640, u / .35, () => { card(80, 480, 920, 330, C.mint, 'rgba(9,40,34,.95)'); txt('rund', 540, 545, 46, C.dim); txt(de(v) + ' Mio. $', 540, 660, 160, C.mint, { glow: C.mint, max: 850 }); txt('Bitcoin-Kurs vom ' + DATA.btcDate, 540, 765, 34, C.dim, { w: 600 }); });
      },
      (t, u) => {
        pop(540, 560, u / .4, () => {
          card(300, 330, 480, 500, C.gold, 'rgba(248,250,255,.97)');
          x.fillStyle = C.red; rr(300, 330, 480, 130, [34, 34, 0, 0]); x.fill();
          txt('MAI', 540, 398, 66, C.white); txt('22', 540, 630, 240, '#141a38'); txt('PIZZA DAY', 540, 782, 58, '#c8362b');
        });
        pizzaDraw(170, 760, 110, t); pizzaDraw(915, 420, 96, -t);
        coin(165, 400, 60, t * 3); coin(915, 800, 60, t * 3 + 2);
      },
      outro,
    ],
  },
  barings: {
    title: 'BÖRSENGESCHICHTE · BARINGS 1995',
    ACCENT: [C.red, C.gold, C.blue, C.red, C.red, C.red, C.blue, C.mint],
    MOOD: ['wow', 'explain', 'smirk', 'serious', 'serious', 'wow', 'explain', 'happy'],
    GEST: ['both', 'point', null, 'both', 'point', 'both', null, 'wave'],
    HITS: [[0, 'versenkt'], [3, 'bebt'], [5, '827'], [6, 'Pfund']],
    SC: [
      (t, u) => {
        big('EIN HÄNDLER.', 320, 94, C.white);
        big('EINE BANK WEG.', 430, 104, C.red, { glow: C.red });
        bank(540, 695, .94, clamp((u - 1.6) / 1.6), t);
        big('233 JAHRE ALT', 955, 62, C.gold);
      },
      (t, u) => {
        pop(540, 330, u / .35, () => big('BARINGS BANK', 330, 100, C.gold));
        bank(540, 625, 1.0, 0, t);
        pop(540, 930, (u - .8) / .4, () => { card(150, 875, 780, 120, C.gold); txt('Großbritanniens älteste Handelsbank', 540, 937, 40, C.white, { max: 720 }); });
      },
      (t, u) => {
        pop(540, 320, u / .35, () => big('SINGAPUR', 320, 80, C.blue));
        const a = wt(2, 'Geheimkonto', 2.5) - S[2].s;
        card(130, 420, 820, 250, '#46538c');
        linePath([[180, 620], [270, 570], [350, 600], [450, 540], [540, 575], [640, 500], [720, 560], [800, 530], [900, 590]], u / 2.5, C.blue, 12);
        pop(540, 840, (u - a + .2) / .4, () => {
          card(190, 720, 700, 270, C.red, 'rgba(48,10,26,.96)'); txt('🔒 GEHEIMKONTO', 540, 785, 44, C.dim);
          const n = Math.floor(clamp((u - a) / 1.1) * 5);
          txt('8'.repeat(n) + '·'.repeat(5 - n), 540, 900, 140, C.red, { glow: C.red });
        });
      },
      (t, u) => {
        const a = wt(3, 'bebt', 1.4) - S[3].s, q = u > a && u < a + 1.3 ? 18 * (1 - (u - a) / 1.3) : 0;
        x.save(); x.translate((rnd(Math.floor(t * 30)) - .5) * q * 2, (rnd(Math.floor(t * 30) + 5) - .5) * q * 2);
        big('JANUAR 1995 · KOBE', 320, 66, C.white);
        card(80, 400, 920, 260, '#46538c');
        const pts = []; for (let i = 0; i <= 46; i++) { const px = 120 + i * 18.3; const amp = i > 14 && i < 36 ? 95 * Math.sin((i - 14) / 22 * Math.PI) : 8; pts.push([px, 530 + (i % 2 ? amp : -amp) * (0.5 + rnd(i) * .5)]); }
        linePath(pts, u / (a + .9), C.red, 8);
        const b = wt(3, 'Börse', 3) - S[3].s;
        pop(540, 840, (u - b + .3) / .4, () => { card(80, 710, 920, 290, C.red); txt('JAPANS BÖRSE BRICHT EIN', 540, 760, 46, C.white, { max: 850 }); linePath([[140, 825], [300, 815], [420, 850], [520, 835], [640, 900], [760, 890], [940, 975]], (u - b + .2) / 1.1, C.red, 12); });
        x.restore();
      },
      (t, u) => {
        big('NOCH MEHR EINSATZ', 320, 76, C.white);
        for (let col = 0; col < 5; col++) {
          const n = Math.floor(clamp((u - col * .28) / 1.0) * (2 + col * 2));
          for (let i = 0; i < n; i++) { const px = 190 + col * 175, py = 900 - i * 44; x.fillStyle = col > 2 ? '#d93a58' : '#c9922c'; x.beginPath(); x.ellipse(px, py + 14, 70, 24, 0, 0, TAU); x.fill(); x.fillStyle = col > 2 ? C.red : C.gold; x.beginPath(); x.ellipse(px, py, 70, 24, 0, 0, TAU); x.fill(); txt('£', px, py + 1, 28, '#3a1500'); }
        }
        txt('schematisch', 945, 975, 28, C.dim, { w: 600 });
      },
      (t, u) => {
        const a = wt(5, '827', .8) - S[5].s;
        for (let i = 0; i < 24; i++) { const px = rnd(i + 2) * W, py = 240 + ((rnd(i + 31) * 800 + u * (190 + rnd(i) * 240)) % 800); x.save(); x.translate(px, py); x.rotate(Math.sin(t * 3 + i) * .6); x.globalAlpha = .5; x.fillStyle = '#8c2f45'; rr(-46, -24, 92, 48, 8); x.fill(); txt('£', 0, 2, 30, '#ffc2cc'); x.restore(); }
        big('AM ENDE FEHLEN', 360, 70, C.white);
        pop(540, 650, u / .35, () => { card(80, 490, 920, 330, C.red, 'rgba(50,12,28,.95)'); txt(de(827 * eo(u / Math.max(.7, a + .5))) + ' Mio. £', 540, 655, 160, C.red, { glow: C.red, max: 850 }); });
      },
      (t, u) => {
        const a = wt(6, 'ein', 1.8) - S[6].s;
        big('BANK PLEITE', 330, 110, C.red, { glow: C.red });
        pop(540, 640, (u - a + .3) / .4, () => {
          card(240, 440, 600, 400, C.gold, 'rgba(248,244,228,.98)');
          txt('VERKAUFT AN ING', 540, 510, 46, '#141a38', { max: 540 });
          const g = x.createRadialGradient(500, 620, 10, 540, 660, 130); g.addColorStop(0, '#fff2ae'); g.addColorStop(1, '#c4860f');
          x.fillStyle = g; x.beginPath(); x.arc(540, 670, 118, 0, TAU); x.fill(); txt('£1', 540, 676, 106, '#5c3a00');
          txt('Kaufpreis: 1 Pfund', 540, 815, 34, '#4a5170', { w: 700 });
        });
      },
      outro,
    ],
  },
};
function bank(px, py, s, crack, t) {
  x.save(); x.translate(px + (crack > 0 && crack < 1 ? Math.sin(t * 60) * 6 : 0), py); x.scale(s, s);
  x.translate(0, 180); x.rotate(crack * .09); x.translate(0, -180);
  x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 36;
  const g = x.createLinearGradient(0, -170, 0, 190); g.addColorStop(0, '#f4ead2'); g.addColorStop(1, '#a89774');
  x.fillStyle = g;
  x.beginPath(); x.moveTo(-290, -70); x.lineTo(0, -180); x.lineTo(290, -70); x.closePath(); x.fill(); x.shadowBlur = 0;
  x.fillRect(-270, -70, 540, 36);
  for (let i = 0; i < 5; i++) { const cx = -220 + i * 110; x.fillRect(cx - 30, -34, 60, 180); x.fillStyle = 'rgba(80,60,30,.28)'; x.fillRect(cx - 12, -34, 8, 180); x.fillRect(cx + 12, -34, 6, 180); x.fillStyle = g; }
  x.fillRect(-285, 146, 570, 34); x.fillRect(-310, 180, 620, 30);
  txt('BANK', 0, -105, 52, '#4a3a1c');
  if (crack > 0) { x.strokeStyle = '#1a0a10'; x.lineWidth = 11; x.shadowColor = C.red; x.shadowBlur = 22; const pts = [[10, -180], [-30, -90], [30, -30], [-25, 40], [35, 110], [-5, 210]]; x.beginPath(); x.moveTo(...pts[0]); const n = crack * (pts.length - 1); for (let i = 1; i <= Math.floor(n); i++) x.lineTo(...pts[i]); x.stroke(); }
  x.restore();
}
