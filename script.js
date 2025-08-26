// Merdeka 2025 Spin Wheel — Glossy with pointer + glow
const PRIZES = [
  { key: 'rm2',  label: 'RM2'  },
  { key: 'rm4',  label: 'RM4'  },
  { key: 'rm6',  label: 'RM6'  },
  { key: 'rm8',  label: 'RM8'  },
  { key: 'rm16', label: 'RM16' },
  { key: 'rm32', label: 'RM32' },
  { key: 'rm68', label: 'RM68' }
];

const wheel = document.getElementById('wheel');
const ctx = wheel.getContext('2d');
const spinBtn = document.getElementById('spinBtn');
const resultEl = document.getElementById('result');

const D = wheel.width;
const R = D / 2;
const CENTER = { x: R, y: R };
const SLICE = (2*Math.PI) / PRIZES.length;

let currentRotation = 0;

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '', lines = [];
  for (let n=0; n<words.length; n++) {
    const test = line + words[n] + ' ';
    if (ctx.measureText(test).width > maxWidth && n>0) {
      lines.push(line.trim());
      line = words[n] + ' ';
    } else {
      line = test;
    }
  }
  lines.push(line.trim());
  const offset = -((lines.length - 1) * lineHeight) / 2;
  lines.forEach((l,i)=>ctx.fillText(l, x, y + offset + i*lineHeight));
}

function goldGradient() {
  const g = ctx.createLinearGradient(-R, -R, R, R);
  g.addColorStop(0, '#f8e08a');
  g.addColorStop(0.4, '#d4af37');
  g.addColorStop(1, '#8c6a10');
  return g;
}

function glossyPalette(i){
  const sets = [
    {inner:'#ff7b7b', mid:'#d13b3b', outer:'#8f1c1c'},
    {inner:'#7ab8ff', mid:'#2f67c4', outer:'#183a7a'},
    {inner:'#ffe07a', mid:'#e3bd2b', outer:'#7a5a10'},
    {inner:'#9df0b5', mid:'#2ebf6b', outer:'#157a44'}
  ];
  return sets[i % sets.length];
}

function ring(x, y, ro, ri, fillStyle){
  ctx.beginPath();
  ctx.arc(x,y,ro,0,Math.PI*2);
  ctx.arc(x,y,ri,0,Math.PI*2,true);
  ctx.closePath();
  ctx.fillStyle = fillStyle;
  ctx.fill();
}

function angleForPrizeIndex(idx) {
  const sliceDeg = 360 / PRIZES.length;
  const targetFromStart = (idx * sliceDeg) + sliceDeg / 2;
  const rotationDeg = 360 - (targetFromStart - 90);
  return rotationDeg % 360;
}

function degToRad(deg){ return (deg * Math.PI) / 180; }

function drawWinOutline(winIdx){
  ctx.save();
  ctx.translate(CENTER.x, CENTER.y);
  ctx.rotate(currentRotation);
  const start = winIdx * SLICE;
  const end   = (winIdx + 1) * SLICE;
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#ffd100';
  ctx.shadowColor = '#ffd100';
  ctx.shadowBlur = 24;
  ctx.beginPath();
  ctx.arc(0, 0, R - 28, start, end);
  ctx.stroke();
  ctx.restore();
}

function drawWheel(rotation = 0) {
  ctx.clearRect(0, 0, D, D);

  ctx.save();
  ctx.translate(CENTER.x, CENTER.y);
  ctx.rotate(rotation);

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.35)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 10;
  ctx.beginPath();
  ctx.arc(0,0,R-2,0,Math.PI*2);
  ctx.fillStyle = '#0b1524';
  ctx.fill();
  ctx.restore();

  ring(0,0,R-2,R-18, goldGradient());
  ring(0,0,R-24,R-28, goldGradient());

  for (let i=0;i<PRIZES.length;i++) {
    const start = i*SLICE;
    const end = (i+1)*SLICE;

    const g = ctx.createRadialGradient(0,0,0, 0,0,R-40);
    const pal = glossyPalette(i);
    g.addColorStop(0, pal.inner);
    g.addColorStop(0.6, pal.mid);
    g.addColorStop(1, pal.outer);

    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.arc(0,0,R-32,start,end);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();

    if (PRIZES[i].key === 'rm68') {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.arc(0,0,R-32,start,end);
      ctx.closePath();
      ctx.clip();
      const glowGrad = ctx.createRadialGradient(0,0,0,0,0,R-32);
      glowGrad.addColorStop(0,'#fff8b5');
      glowGrad.addColorStop(0.5,'#ffd100');
      glowGrad.addColorStop(1,'#d97706');
      ctx.fillStyle = glowGrad;
      ctx.globalAlpha = 0.9;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.shadowColor = '#ffd100';
      ctx.shadowBlur = 24;
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.arc(0,0,R-32,start,end);
      ctx.closePath();
      ctx.strokeStyle = '#ffd100';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
    }

    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255,255,255,.25)';
    ctx.beginPath();
    ctx.arc(0,0,R-32,start,end);
    ctx.stroke();

    ctx.save();
    ctx.rotate(start + SLICE/2);
    ctx.translate(R*0.62, 0);
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 18px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    wrapText(ctx, PRIZES[i].label, 0, 0, 120, 20);
    ctx.restore();
  }

  ring(0,0,64,36, goldGradient());
  ctx.beginPath();
  ctx.arc(0,0,34,0,Math.PI*2);
  const hubGrad = ctx.createLinearGradient(-20,-20,20,20);
  hubGrad.addColorStop(0,'#18263d');
  hubGrad.addColorStop(1,'#0e1a2c');
  ctx.fillStyle = hubGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(-10,-10,18,0,Math.PI*2);
  const hi = ctx.createRadialGradient(-12,-12,2,-12,-12,18);
  hi.addColorStop(0,'rgba(255,255,255,.7)');
  hi.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle = hi;
  ctx.fill();

  ctx.fillStyle = '#ffd100';
  ctx.font = '800 14px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SPIN', 0, 0);

  ctx.restore();
}

drawWheel(currentRotation);

async function spin() {
  try {
    spinBtn.disabled = true;
    resultEl.textContent = 'Spinning…';

    const url = new URL(window.location.href);
    const o = url.searchParams.get('o');
    const t = url.searchParams.get('t');
    const n = url.searchParams.get('n');
    const s = url.searchParams.get('s');

    const params = new URLSearchParams();
    if (o) params.set('o', o);
    if (t) params.set('t', t);
    if (n) params.set('n', n);
    if (s) params.set('s', s);
    const endpoint = params.toString() ? `/api/spin?${params.toString()}` : '/api/spin';

    const res = await fetch(endpoint, { method: 'GET', headers: { 'Accept': 'application/json' } });
    const data = await res.json();

    if (data && data.error === 'token_used') {
      resultEl.textContent = 'This promo link was already used. Please request a new link.';
      spinBtn.disabled = false;
      return;
    }

    const prizeKey = data.outcome;
    const idx = Math.max(0, PRIZES.findIndex(p => p.key === prizeKey));
    const targetDeg = angleForPrizeIndex(idx);

    const extraSpins = 6 * 360;
    the_final_deg = (currentRotation * (180/Math.PI)) + extraSpins + targetDeg;
    const finalRad = degToRad(the_final_deg);

    const duration = 4800;
    const start = performance.now();
    const startRotation = currentRotation;

    function animate(ts) {
      const p = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const angle = startRotation + (finalRad - startRotation) * eased;
      currentRotation = angle;
      drawWheel(currentRotation);
      if (p < 1) requestAnimationFrame(animate); else done();
    }
    function done() {
      const label = PRIZES[idx].label;
      resultEl.textContent = `You got: ${label}`;

      const p = document.querySelector('.pointer');
      if (p){ p.classList.add('ping'); setTimeout(()=>p.classList.remove('ping'), 600); }
      drawWinOutline(idx);

      spinBtn.disabled = false;
    }
    requestAnimationFrame(animate);
  } catch (err) {
    console.error(err);
    resultEl.textContent = 'Something went wrong. Please refresh and try again.';
    spinBtn.disabled = false;
  }
}

function degToRad(deg){ return (deg * Math.PI) / 180; }

wheel.addEventListener('click', (e) => {
  const rect = wheel.getBoundingClientRect();
  const x = e.clientX - rect.left - R;
  const y = e.clientY - rect.top - R;
  if (Math.sqrt(x*x + y*y) <= 34) spinBtn.click();
});

spinBtn.addEventListener('click', spin);
