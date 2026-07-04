/* =========================================================
   Astro-Shameeha — chat widget logic
   (Uses RULES + FALLBACK from chatbot-rules.js, loaded first)
   ========================================================= */
(function(){
  const fab = document.getElementById('astro-fab');
  const panel = document.getElementById('astro-panel');
  const msgs = document.getElementById('astro-msgs');
  const input = document.getElementById('astro-in');
  const send = document.getElementById('astro-send');
  let greeted = false;

  function add(text, who){
    const d = document.createElement('div');
    d.className = 'a-msg ' + who;
    d.innerHTML = text;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function answer(q){
    const t = ' ' + q.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' ';
    for(const rule of RULES){
      if(rule.k.some(k => t.includes(k))) return rule.r;
    }
    return FALLBACK;
  }
  function ask(q){
    if(!q.trim()) return;
    add(q, 'user');
    input.value = '';
    setTimeout(()=>add(answer(q), 'bot'), 420);
  }
  fab.addEventListener('click', ()=>{
    panel.classList.add('open');
    fab.classList.add('hidden');
    if(!greeted){
      greeted = true;
      setTimeout(()=>add("Hi! I'm <b>Astro-Shameeha</b> 👩‍🚀 — Shameeha's on-site assistant. Ask me about her projects, skills, or research — or grab her CV right here.", 'bot'), 250);
    }
  });
  document.getElementById('astro-close').addEventListener('click', ()=>{
    panel.classList.remove('open');
    fab.classList.remove('hidden');
  });
  send.addEventListener('click', ()=>ask(input.value));
  input.addEventListener('keydown', e=>{ if(e.key==='Enter') ask(input.value); });
  document.querySelectorAll('.astro-chips button').forEach(b=>{
    b.addEventListener('click', ()=>ask(b.dataset.q));
  });
})();
