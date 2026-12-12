/* ============================================================
   Museum-grade pixel sprites — every pixel intentional
   ============================================================ */
const SPR = {};

function bake(w, h, draw, scale) {
  const src = document.createElement('canvas');
  src.width = w; src.height = h;
  const ctx = src.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  draw(ctx);
  const out = document.createElement('canvas');
  out.width = w * scale; out.height = h * scale;
  const o = out.getContext('2d');
  o.imageSmoothingEnabled = false;
  o.drawImage(src, 0, 0, out.width, out.height);
  return out.toDataURL('image/png');
}
function p(ctx, x, y, c) { ctx.fillStyle = c; ctx.fillRect(x|0, y|0, 1, 1); }
function r(ctx, x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x|0, y|0, w|0, h|0); }
function oval(ctx, cx, cy, rx, ry, c) {
  ctx.fillStyle = c;
  for (let y = -ry; y <= ry; y++) {
    for (let x = -rx; x <= rx; x++) {
      if ((x*x)/(rx*rx) + (y*y)/(ry*ry) <= 1) ctx.fillRect(cx+x, cy+y, 1, 1);
    }
  }
}

/* ===================== LUCK 48×48 ===================== */
function drawLuck(ctx, happy) {
  const fur  = '#f3e6c8';
  const furL = '#fff8e8';
  const furD = '#dcc8a4';
  const furX = '#c4aa80';
  const brn  = '#c49a52';
  const brnL = '#e0b86a';
  const brnD = '#9a7438';
  const brnX = '#6e5020';
  const eye  = '#1a100c';
  const nose = '#2a1810';
  const pink = '#e8a0a8';
  const white= '#ffffff';

  // soft ground shadow
  oval(ctx, 24, 45, 14, 3, 'rgba(0,0,0,0.2)');

  // --- ears (back layer) ---
  // left ear
  r(ctx, 7, 8, 7, 11, brnD);
  r(ctx, 8, 7, 5, 2, brn);
  r(ctx, 9, 9, 4, 7, brn);
  r(ctx, 10, 10, 2, 5, brnL);
  p(ctx, 11, 12, furL);
  // right ear
  r(ctx, 34, 8, 7, 11, brnD);
  r(ctx, 35, 7, 5, 2, brn);
  r(ctx, 35, 9, 4, 7, brn);
  r(ctx, 36, 10, 2, 5, brnL);
  p(ctx, 36, 12, furL);

  // --- head ---
  oval(ctx, 24, 18, 13, 11, fur);
  r(ctx, 12, 12, 24, 14, fur);
  r(ctx, 14, 10, 20, 3, fur);
  r(ctx, 16, 9, 16, 2, furD);
  // forehead light
  r(ctx, 16, 12, 12, 8, furL);

  // bangs / top fluff
  r(ctx, 15, 8, 18, 4, furL);
  p(ctx, 16, 7, furL); p(ctx, 20, 6, fur); p(ctx, 24, 6, furL);
  p(ctx, 28, 6, fur); p(ctx, 31, 7, furL);
  p(ctx, 18, 7, furD); p(ctx, 27, 7, furD);

  // caramel face patch (right)
  r(ctx, 25, 11, 11, 10, brn);
  r(ctx, 26, 12, 9, 8, brnL);
  r(ctx, 24, 13, 2, 6, brnD);
  r(ctx, 27, 13, 6, 5, brnL);
  p(ctx, 30, 14, furL);
  p(ctx, 28, 16, brnD);

  // --- eyes ---
  if (happy) {
    // happy squint
    r(ctx, 16, 16, 5, 1, eye);
    r(ctx, 28, 16, 5, 1, eye);
    p(ctx, 16, 17, eye); p(ctx, 20, 17, eye);
    p(ctx, 28, 17, eye); p(ctx, 32, 17, eye);
  } else {
    // big glossy eyes
    r(ctx, 16, 15, 5, 5, eye);
    r(ctx, 28, 15, 5, 5, eye);
    // iris depth
    p(ctx, 17, 17, '#3a2820'); p(ctx, 29, 17, '#3a2820');
    // shine
    p(ctx, 17, 15, white); p(ctx, 18, 16, white);
    p(ctx, 29, 15, white); p(ctx, 30, 16, white);
  }

  // --- snout ---
  r(ctx, 18, 20, 12, 6, furL);
  r(ctx, 19, 21, 10, 4, fur);
  // nose
  r(ctx, 21, 20, 6, 3, nose);
  r(ctx, 22, 20, 4, 1, '#1a0c08');
  p(ctx, 23, 21, '#4a3028');
  // mouth
  if (happy) {
    r(ctx, 20, 25, 8, 1, eye);
    p(ctx, 19, 24, eye); p(ctx, 28, 24, eye);
    r(ctx, 22, 26, 4, 2, pink);
    p(ctx, 23, 27, '#d08090');
  } else {
    r(ctx, 21, 25, 6, 1, '#c8b090');
    p(ctx, 23, 26, '#c8b090');
  }

  // cheek fluff
  r(ctx, 10, 17, 4, 6, furD);
  r(ctx, 34, 17, 4, 6, furD);
  p(ctx, 11, 18, furL); p(ctx, 35, 18, furL);

  // --- body ---
  r(ctx, 12, 27, 24, 14, fur);
  r(ctx, 13, 27, 22, 13, furD);
  r(ctx, 15, 28, 18, 10, fur);
  // chest
  r(ctx, 17, 27, 12, 6, furL);
  r(ctx, 19, 28, 8, 3, white);

  // body caramel patch
  r(ctx, 26, 33, 8, 6, brn);
  r(ctx, 27, 34, 6, 4, brnL);
  r(ctx, 25, 34, 2, 4, brnD);

  // front paws
  r(ctx, 14, 38, 6, 5, furD);
  r(ctx, 28, 38, 6, 5, furD);
  r(ctx, 15, 39, 4, 3, fur);
  r(ctx, 29, 39, 4, 3, fur);
  // pads
  p(ctx, 16, 41, brnX); p(ctx, 18, 41, brnX);
  p(ctx, 30, 41, brnX); p(ctx, 32, 41, brnX);

  // tail curl
  r(ctx, 35, 30, 5, 8, brn);
  r(ctx, 36, 29, 4, 3, brnL);
  r(ctx, 37, 31, 2, 5, brnD);
  p(ctx, 38, 28, brnL);
}
SPR.luck = bake(48, 48, c => drawLuck(c, false), 3);
SPR.luckHappy = bake(48, 48, c => drawLuck(c, true), 3);

/* ===================== RICE ===================== */
SPR.rice = bake(20, 20, ctx => {
  // ceramic bowl
  r(ctx, 2, 11, 16, 6, '#a89878');
  r(ctx, 3, 12, 14, 4, '#c8b898');
  r(ctx, 4, 16, 12, 1, '#8a7858');
  r(ctx, 3, 10, 14, 2, '#d8ccb0');
  r(ctx, 4, 10, 12, 1, '#e8dcc4');
  // rice mound
  r(ctx, 4, 5, 12, 7, '#f5ecd0');
  r(ctx, 5, 3, 10, 3, '#f5ecd0');
  r(ctx, 6, 2, 8, 2, '#fff8e0');
  r(ctx, 6, 5, 8, 5, '#fffaf0');
  // grain detail
  const g = '#e0d4b0';
  p(ctx,7,4,g); p(ctx,10,3,g); p(ctx,12,4,g);
  p(ctx,6,6,g); p(ctx,9,6,g); p(ctx,11,7,g);
  p(ctx,8,8,g); p(ctx,13,6,g); p(ctx,7,9,g);
}, 4);

SPR.riceOk = bake(20, 20, ctx => {
  r(ctx, 2, 10, 16, 7, '#b8a888');
  r(ctx, 3, 11, 14, 5, '#d0c0a0');
  r(ctx, 4, 16, 12, 1, '#908060');
  // fluffy cooked rice
  r(ctx, 3, 4, 14, 8, '#fff8e8');
  r(ctx, 4, 2, 12, 3, '#fff8e8');
  r(ctx, 5, 1, 10, 2, '#fffef5');
  r(ctx, 5, 5, 10, 5, '#fffef8');
  p(ctx,6,4,'#f0e4c8'); p(ctx,10,3,'#f0e4c8'); p(ctx,8,6,'#f0e4c8');
  p(ctx,12,5,'#f0e4c8'); p(ctx,7,8,'#f0e4c8');
  // steam
  p(ctx,6,0,'#ddd'); p(ctx,7,1,'#eee');
  p(ctx,11,0,'#ddd'); p(ctx,12,1,'#eee');
  p(ctx,9,0,'#ccc');
}, 4);

/* ===================== CHICKEN ===================== */
SPR.chicken = bake(20, 20, ctx => {
  // roasted body
  r(ctx, 2, 4, 12, 10, '#d88840');
  r(ctx, 3, 3, 10, 2, '#e89850');
  r(ctx, 3, 5, 10, 8, '#f0a858');
  r(ctx, 4, 6, 8, 5, '#f8c070');
  r(ctx, 5, 7, 5, 3, '#ffd090');
  // roasted dark edge
  r(ctx, 2, 12, 11, 3, '#b86830');
  r(ctx, 3, 14, 9, 1, '#8a4820');
  // skin highlights
  p(ctx, 6, 6, '#ffe0a8'); p(ctx, 7, 8, '#ffe0a8');
  // bone
  r(ctx, 13, 10, 5, 3, '#f0e8d0');
  r(ctx, 15, 7, 3, 9, '#e8e0c8');
  r(ctx, 16, 6, 1, 1, '#e8e0c8');
  r(ctx, 16, 16, 1, 1, '#e8e0c8');
  r(ctx, 14, 11, 3, 1, '#d0c8b0');
}, 4);

SPR.chickenCut = bake(20, 20, ctx => {
  // knife
  r(ctx, 1, 1, 8, 1, '#b8b8b8');
  r(ctx, 2, 2, 6, 1, '#e0e0e0');
  r(ctx, 1, 2, 1, 2, '#777');
  p(ctx, 1, 4, '#6a4a28');
  // strip 1
  r(ctx, 2, 6, 8, 4, '#f0b070');
  r(ctx, 3, 7, 6, 2, '#f8c890');
  r(ctx, 2, 9, 7, 1, '#d88840');
  // strip 2
  r(ctx, 10, 5, 8, 4, '#e89850');
  r(ctx, 11, 6, 6, 2, '#f0b070');
  r(ctx, 10, 8, 7, 1, '#c87838');
  // strip 3
  r(ctx, 5, 12, 10, 4, '#d08040');
  r(ctx, 6, 13, 8, 2, '#e89850');
  // grill marks
  p(ctx, 4, 8, '#c07030'); p(ctx, 12, 7, '#c07030'); p(ctx, 8, 14, '#c07030');
}, 4);

/* ===================== CARROT ===================== */
SPR.veg = bake(20, 20, ctx => {
  // leafy top — layered fronds
  r(ctx, 7, 0, 3, 6, '#2e7a28');
  r(ctx, 10, 0, 3, 6, '#3d9a30');
  r(ctx, 13, 1, 2, 4, '#2e7a28');
  r(ctx, 5, 1, 2, 4, '#3d9a30');
  p(ctx, 8, 0, '#4cb840'); p(ctx, 11, 0, '#4cb840');
  p(ctx, 9, 1, '#5cd050'); p(ctx, 12, 2, '#5cd050');
  // tapered body
  r(ctx, 7, 6, 7, 2, '#f08030');
  r(ctx, 6, 8, 9, 3, '#e87028');
  r(ctx, 6, 11, 8, 3, '#d06020');
  r(ctx, 7, 14, 6, 2, '#b85018');
  r(ctx, 8, 16, 4, 2, '#a04010');
  r(ctx, 9, 18, 2, 1, '#8a3008');
  // highlight ridge
  r(ctx, 8, 7, 1, 9, '#ff9848');
  p(ctx, 8, 10, '#ffb068');
  // surface rings
  p(ctx, 11, 9, '#c85818'); p(ctx, 10, 12, '#c85818'); p(ctx, 11, 15, '#c85818');
}, 4);

SPR.vegCut = bake(20, 20, ctx => {
  // small knife
  r(ctx, 0, 0, 6, 1, '#bbb');
  r(ctx, 1, 1, 4, 1, '#e0e0e0');
  // MAIN coin — unmistakable carrot round
  oval(ctx, 9, 10, 7, 7, '#e06018');
  oval(ctx, 9, 10, 6, 6, '#f07828');
  oval(ctx, 9, 10, 4, 4, '#ff9840');
  oval(ctx, 9, 10, 2, 2, '#ffc878');
  p(ctx, 9, 10, '#ffe8a8');
  // concentric ring marks
  p(ctx, 5, 7, '#c06020'); p(ctx, 13, 7, '#c06020');
  p(ctx,4,10,'#c06020'); p(ctx,14,10,'#c06020');
  p(ctx,5,13,'#c06020'); p(ctx,13,13,'#c06020');
  // second smaller coin
  oval(ctx, 15, 15, 4, 4, '#d06020');
  oval(ctx, 15, 15, 2, 2, '#f08030');
  p(ctx, 15, 15, '#ffe8a8');
}, 4);

/* ===================== EGG ===================== */
SPR.egg = bake(20, 20, ctx => {
  oval(ctx, 10, 11, 7, 8, '#e8e0c8');
  oval(ctx, 10, 11, 6, 7, '#f4ecda');
  oval(ctx, 10, 10, 5, 6, '#fffaf0');
  oval(ctx, 10, 10, 3, 4, '#fffef8');
  // shine
  p(ctx, 7, 6, '#fff'); p(ctx, 8, 7, '#fff'); p(ctx, 7, 8, '#fff');
  // bottom shadow
  r(ctx, 5, 16, 10, 2, '#d8d0b8');
}, 4);

SPR.eggFried = bake(20, 20, ctx => {
  // irregular white
  oval(ctx, 10, 10, 9, 7, '#f0ece0');
  oval(ctx, 10, 10, 8, 6, '#f8f4e8');
  r(ctx, 3, 6, 14, 8, '#f8f4e8');
  r(ctx, 4, 4, 12, 3, '#f8f4e8');
  r(ctx, 4, 14, 12, 3, '#f0ece0');
  // crispy edge
  p(ctx, 2, 8, '#e8dcc0'); p(ctx, 17, 12, '#e8dcc0'); p(ctx, 5, 16, '#e8dcc0');
  // yolk
  oval(ctx, 10, 10, 4, 4, '#e8a818');
  oval(ctx, 10, 10, 3, 3, '#ffd028');
  oval(ctx, 10, 10, 1, 1, '#ffe848');
  p(ctx, 9, 8, '#fff0a0');
}, 4);

/* ===================== MIX / DISH ===================== */
SPR.mix = bake(20, 20, ctx => {
  r(ctx, 1, 11, 18, 6, '#b8a888');
  r(ctx, 2, 12, 16, 4, '#d0c0a0');
  r(ctx, 3, 16, 14, 1, '#908060');
  r(ctx, 2, 4, 16, 9, '#f0b070');
  r(ctx, 3, 3, 14, 2, '#e89850');
  r(ctx, 3, 5, 4, 3, '#f08030');
  r(ctx, 8, 4, 4, 3, '#fff8e0');
  r(ctx, 13, 5, 3, 3, '#48a038');
  r(ctx, 6, 8, 4, 3, '#e89850');
  p(ctx, 12, 8, '#ffd030');
  p(ctx, 5, 7, '#ff9840');
}, 4);

SPR.dish = bake(20, 20, ctx => {
  r(ctx, 1, 9, 18, 3, '#e0d8c0');
  r(ctx, 2, 12, 16, 5, '#d0c8b0');
  r(ctx, 3, 16, 14, 1, '#b0a890');
  r(ctx, 4, 17, 12, 1, '#a09078');
  r(ctx, 1, 9, 18, 1, '#f0e8d0');
  r(ctx, 3, 4, 14, 7, '#f0b070');
  r(ctx, 4, 3, 12, 2, '#e89850');
  r(ctx, 4, 5, 4, 3, '#fff8e0');
  r(ctx, 9, 5, 3, 3, '#f08030');
  r(ctx, 13, 5, 3, 3, '#48a038');
  p(ctx, 8, 7, '#ffd030');
}, 4);

/* ===================== UI / STICKERS ===================== */
SPR.cook = bake(16, 16, c => {
  r(c,2,4,12,6,'#ff8c42'); r(c,3,3,10,1,'#ff8c42');
  r(c,3,5,10,4,'#ffb07a'); r(c,4,6,8,2,'#ffc090');
  r(c,7,10,2,4,'#c0c0c0'); r(c,6,13,4,2,'#888');
}, 4);
SPR.lock = bake(16, 16, c => {
  r(c,5,1,6,6,'#8a8498'); r(c,6,2,4,4,'#a8a2b8'); r(c,7,3,2,3,'#0c0a14');
  r(c,3,7,10,7,'#6a6480'); r(c,4,8,8,5,'#8a8498');
  r(c,7,9,2,2,'#c0c0c0'); r(c,7,11,2,2,'#c0c0c0');
}, 4);
SPR.chest = bake(18, 16, c => {
  r(c,1,2,16,4,'#c49a52'); r(c,2,1,14,1,'#d4aa62');
  r(c,1,6,16,7,'#e0b870'); r(c,2,6,14,6,'#c49a52');
  r(c,7,7,4,5,'#ffd700'); r(c,8,8,2,3,'#ffec80');
  r(c,1,13,16,2,'#8a6030');
}, 4);
SPR.heart = bake(14, 13, c => {
  r(c,1,1,5,4,'#ff6b9d'); r(c,8,1,5,4,'#ff6b9d');
  r(c,0,3,14,5,'#ff6b9d'); r(c,1,3,12,4,'#ff8fb3');
  r(c,1,8,12,2,'#ff6b9d'); r(c,3,10,8,1,'#ff6b9d'); r(c,5,11,4,1,'#ff6b9d');
}, 4);
SPR.star = bake(16, 16, c => {
  r(c,7,0,2,4,'#ffd700'); r(c,6,2,4,2,'#ffd700');
  r(c,0,6,16,3,'#ffd700'); r(c,2,5,12,1,'#ffd700');
  r(c,5,10,6,3,'#ffd700'); r(c,3,11,2,3,'#ffd700'); r(c,11,11,2,3,'#ffd700');
}, 4);
SPR.car = bake(16,16,c=>{r(c,2,6,12,6,'#e84870');r(c,3,4,10,3,'#ff6b9d');r(c,4,5,8,2,'#4a8aba');r(c,2,10,3,3,'#333');r(c,11,10,3,3,'#333');},4);
SPR.sword = bake(16,16,c=>{r(c,7,1,2,10,'#d0d0d8');r(c,6,11,4,2,'#8a7030');r(c,5,4,6,1,'#c0c0c8');},4);
SPR.shield = bake(16,16,c=>{r(c,3,2,10,12,'#d8d0c0');r(c,7,2,2,12,'#c04040');r(c,3,7,10,2,'#c04040');},4);
SPR.fang = bake(16,16,c=>{r(c,4,3,8,8,'#e8d4c4');r(c,5,5,2,2,'#ff2030');r(c,9,5,2,2,'#ff2030');r(c,6,9,1,3,'#fff');r(c,9,9,1,3,'#fff');},4);
SPR.road = bake(16,16,c=>{r(c,2,0,12,16,'#2a2a32');r(c,7,0,2,16,'#e8e8e8');r(c,2,0,1,16,'#f0c030');r(c,13,0,1,16,'#f0c030');},4);
SPR.banner = bake(16,16,c=>{r(c,3,2,10,12,'#c8c8d0');r(c,7,2,2,12,'#c04040');r(c,3,7,10,2,'#c04040');},4);
SPR.moon = bake(16,16,c=>{r(c,4,2,9,12,'#d0d0e8');r(c,7,4,7,10,'#1a1020');},4);
SPR.ring = bake(16,16,c=>{r(c,4,4,8,8,'#ffd700');r(c,6,6,4,4,'#1a1020');r(c,7,2,2,3,'#ffec80');},4);

function applySprites() {
  const set = (id, key) => { const el = document.getElementById(id); if (el && SPR[key]) el.src = SPR[key]; };
  set('spr-heart','heart'); set('spr-finale-heart','heart');
  set('spr-cook','cook'); set('spr-chest','chest'); set('dog','luck');
  set('spr-lock','lock'); set('spr-lock2','lock'); set('spr-lock3','lock'); set('spr-lock4','lock');
  document.querySelectorAll('[data-spr]').forEach(img => {
    if (SPR[img.dataset.spr]) img.src = SPR[img.dataset.spr];
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applySprites);
else applySprites();
