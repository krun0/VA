(function(){
  const drawer = document.querySelector('[data-drawer]');
  const openBtn = document.querySelector('[data-drawer-open]');
  const closeBtn = document.querySelector('[data-drawer-close]');
  if(drawer && openBtn && closeBtn){
    const open = ()=>{ drawer.classList.add('open'); drawer.setAttribute('aria-hidden','false'); }
    const close = ()=>{ drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); }
    openBtn.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    drawer.addEventListener('click', (e)=>{ if(e.target === drawer) close(); });
    document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') close(); });
  }
})();