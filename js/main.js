/* ================= routing ================= */
const pages = ['home','about','skills','projects','research','contact'];
const links = document.querySelectorAll('.nav-links a');
const navBox = document.getElementById('nav-links');

function route(){
  let p = (location.hash.replace('#/','') || 'home');
  if(!pages.includes(p)) p = 'home';
  document.querySelectorAll('.page').forEach(s=>s.classList.remove('on'));
  const el = document.getElementById(p);
  // force reflow so the entry animation replays on every navigation
  void el.offsetWidth;
  el.classList.add('on');
  links.forEach(a=>a.classList.toggle('active', a.dataset.page===p));
  navBox.classList.remove('open');
  window.scrollTo(0,0);
}
/* ============ nebula page transition (particle burst) ============
   Hundreds of glowing particles erupt from cluster cores, swirl
   outward with additive blending, and dissolve — a nebula forming. */
const nebCv = document.getElementById('nebula-cv');
const nctx = nebCv.getContext('2d');
function sizeNebula(){
  nebCv.width = innerWidth * devicePixelRatio;
  nebCv.height = innerHeight * devicePixelRatio;
  nebCv.style.width = innerWidth + 'px';
  nebCv.style.height = innerHeight + 'px';
}
sizeNebula();
addEventListener('resize', sizeNebula);

// Pre-rendered soft glow sprites (fast to draw — no live blur)
function makeSprite(r, g, b){
  const s = document.createElement('canvas');
  s.width = s.height = 128;
  const g2 = s.getContext('2d');
  const grad = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0,   `rgba(${r},${g},${b},1)`);
  grad.addColorStop(0.25,`rgba(${r},${g},${b},.55)`);
  grad.addColorStop(1,   `rgba(${r},${g},${b},0)`);
  g2.fillStyle = grad;
  g2.fillRect(0, 0, 128, 128);
  return s;
}
const SPRITES = [
  {img: makeSprite(139,124,246), w: .38},  // nebula violet
  {img: makeSprite(243,200,120), w: .30},  // star gold
  {img: makeSprite(126,212,198), w: .24},  // sea teal
  {img: makeSprite(234,237,251), w: .08},  // hot white sparks
];
function pickSprite(){
  let x = Math.random();
  for(const s of SPRITES){ if((x -= s.w) <= 0) return s.img; }
  return SPRITES[0].img;
}

const NEB_DUR = 1000;
let nebParts = [], nebStart = 0, nebRunning = false, routeSwapped = false;

function igniteNebula(){
  const dpr = devicePixelRatio, w = nebCv.width, h = nebCv.height;
  const unit = Math.min(w, h) / 800;          // scale physics to screen
  nebParts = [];
  const nCores = 3 + (Math.random() < .5 ? 1 : 0);
  for(let c = 0; c < nCores; c++){
    const core = {
      x: w * (.22 + .56 * (c / (nCores - 1)) + (Math.random() - .5) * .08),
      y: h * (.32 + Math.random() * .36),
      spin: Math.random() < .5 ? 1 : -1
    };
    for(let i = 0; i < 60; i++){
      const a  = Math.random() * Math.PI * 2;
      const sp = (0.4 + Math.pow(Math.random(), 1.6) * 3.4) * unit;
      const sw = sp * .55 * core.spin;         // tangential swirl
      const big = Math.random() < .7;
      nebParts.push({
        x: core.x + (Math.random() - .5) * 30 * unit,
        y: core.y + (Math.random() - .5) * 30 * unit,
        vx: Math.cos(a) * sp - Math.sin(a) * sw,
        vy: Math.sin(a) * sp + Math.cos(a) * sw,
        r: (big ? 22 + Math.random() * 46 : 4 + Math.random() * 9) * unit,
        grow: 1.004 + Math.random() * .004,
        base: big ? .45 + Math.random() * .3 : .85,
        img: pickSprite()
      });
    }
  }
  nebStart = performance.now();
  routeSwapped = false;
  if(!nebRunning){ nebRunning = true; requestAnimationFrame(nebFrame); }
}

function nebFrame(now){
  const k = (now - nebStart) / NEB_DUR;        // 0 → 1
  if(k >= 1){
    nctx.clearRect(0, 0, nebCv.width, nebCv.height);
    nebRunning = false;
    return;
  }
  if(!routeSwapped && k >= .3){ routeSwapped = true; route(); }
  nctx.clearRect(0, 0, nebCv.width, nebCv.height);
  nctx.globalCompositeOperation = 'lighter';   // overlapping particles GLOW
  const fade = Math.sin(Math.PI * k);          // smooth bloom in → dissolve out
  for(const p of nebParts){
    p.x += p.vx; p.y += p.vy;
    p.vx *= .985; p.vy *= .985;                // gentle drag
    p.r *= p.grow;                             // gas expands
    nctx.globalAlpha = p.base * fade;
    nctx.drawImage(p.img, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
  }
  nctx.globalAlpha = 1;
  nctx.globalCompositeOperation = 'source-over';
  requestAnimationFrame(nebFrame);
}

/* Nebula transition: built, evaluated, and disabled by choice —
   repeated 1s transitions tax users who navigate quickly.
   Flip ENABLE_NEBULA to true to bring it back. */
const ENABLE_NEBULA = false;
function navTransition(){
  if(!ENABLE_NEBULA || matchMedia('(prefers-reduced-motion: reduce)').matches){ route(); return; }
  igniteNebula();
}
window.addEventListener('hashchange', navTransition);
route();                              // initial load: no nebula

document.getElementById('menu-btn').addEventListener('click', ()=>navBox.classList.toggle('open'));

/* ================= typewriter ================= */
const roles = [
  'Software Engineer — Full Stack & AI/ML',
  'Team leader × 3 · SMARTLIB, intern squad, FYP team',
  'Published researcher · ICPIES 2025',
  'Trilingual builder · EN / සිං / தமிழ்',
  'Clean Architecture · EF Core · CI/CD · shipped',
  'Stargazer at heart · engineer by craft'
];
const typer = document.getElementById('typer');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let ri=0, ci=0, del=false;
function typeLoop(){
  const word = roles[ri];
  if(!del){
    ci++;
    if(ci===word.length){ del=true; setTimeout(typeLoop,2100); typer.textContent=word; return; }
  }else{
    ci--;
    if(ci===0){ del=false; ri=(ri+1)%roles.length; }
  }
  typer.textContent = word.slice(0,ci);
  setTimeout(typeLoop, del?26:52);
}
if(reduced){ typer.textContent = roles[0]; } else { typeLoop(); }

/* ================= starfield ================= */
const cv = document.getElementById('sky');
const ctx = cv.getContext('2d');
let W,H,stars=[],shoots=[],mx=0,my=0;

function resize(){
  W = cv.width = innerWidth * devicePixelRatio;
  H = cv.height = innerHeight * devicePixelRatio;
  cv.style.width = innerWidth+'px';
  cv.style.height = innerHeight+'px';
  buildStars();
}
function buildStars(){
  const n = Math.min(260, Math.floor(innerWidth*innerHeight/6500));
  stars = Array.from({length:n},()=>({
    x:Math.random()*W, y:Math.random()*H,
    r:(Math.random()*1.3+.35)*devicePixelRatio,
    tw:Math.random()*Math.PI*2,
    ts:.008+Math.random()*.02,
    depth:.3+Math.random()*.7,
    hue:Math.random()<.12 ? 'teal' : (Math.random()<.2 ? 'gold' : 'white')
  }));
}
addEventListener('resize', resize);
addEventListener('mousemove', e=>{
  mx = (e.clientX/innerWidth - .5);
  my = (e.clientY/innerHeight - .5);
});

function spawnShoot(){
  if(document.hidden) return;
  shoots.push({
    x: Math.random()*W*.8 + W*.1,
    y: Math.random()*H*.3,
    vx: (6+Math.random()*5)*devicePixelRatio,
    vy: (2.5+Math.random()*2.5)*devicePixelRatio,
    life: 1
  });
}
if(!reduced) setInterval(()=>{ if(Math.random()<.5) spawnShoot(); }, 4200);

function frame(){
  ctx.clearRect(0,0,W,H);
  // stars
  for(const s of stars){
    s.tw += s.ts;
    const a = .35 + Math.sin(s.tw)*.3 + .3;
    const ox = mx * 26 * s.depth * devicePixelRatio;
    const oy = my * 26 * s.depth * devicePixelRatio;
    ctx.beginPath();
    ctx.arc(s.x+ox, s.y+oy, s.r, 0, 7);
    ctx.fillStyle =
      s.hue==='gold' ? `rgba(243,200,120,${a})` :
      s.hue==='teal' ? `rgba(126,212,198,${a*.9})` :
                       `rgba(226,232,255,${a})`;
    ctx.fill();
  }
  // shooting stars
  for(let i=shoots.length-1;i>=0;i--){
    const t = shoots[i];
    t.x += t.vx; t.y += t.vy; t.life -= .018;
    if(t.life<=0 || t.x>W || t.y>H){ shoots.splice(i,1); continue; }
    const grad = ctx.createLinearGradient(t.x,t.y,t.x-t.vx*9,t.y-t.vy*9);
    grad.addColorStop(0,`rgba(243,200,120,${t.life})`);
    grad.addColorStop(1,'rgba(243,200,120,0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.6*devicePixelRatio;
    ctx.beginPath();
    ctx.moveTo(t.x,t.y);
    ctx.lineTo(t.x-t.vx*9, t.y-t.vy*9);
    ctx.stroke();
  }
  if(!reduced) requestAnimationFrame(frame);
}
resize();
if(reduced){ frame(); } else { requestAnimationFrame(frame); }
