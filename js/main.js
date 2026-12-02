/* Interacciones del portafolio. El contenido está en data.js */
(function(){
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Con la página traducida no se animan letras: los efectos reescriben el texto en español.
  const fixedText = reduce || window.SITE_TRANSLATED;

  // En pantallas grandes la página usa CSS zoom: las medidas del navegador vienen en px de pantalla
  // y hay que dividirlas por este factor antes de volver a escribirlas en CSS/SVG.
  const Z = () => { const w=document.body.offsetWidth; return w ? document.body.getBoundingClientRect().width/w : 1; };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  const log = document.getElementById('log');
  function renderLog(f){
    log.innerHTML = BITACORA.filter(e => f==='all' || e.tipo===f).map(e => `
      <li class="entry ${e.estado||''}">
        <div class="when">${esc(e.fecha)}</div>
        <span class="node" aria-hidden="true"></span>
        <article class="post spot">
          <header><span class="type">${esc(e.tipo)}</span>${e.estado==='soon'?'<span class="soon-badge">Próximamente</span>':''}${e.estado==='now'?'<span class="soon-badge" style="color:var(--ok)">En curso</span>':''}</header>
          <h3>${esc(e.titulo)}</h3><p>${esc(e.texto)}</p>
          ${e.cert?`<button class="cert-btn" type="button" data-cert="${e.cert}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="M9 13.5 8 21l4-2 4 2-1-7.5"/></svg>Ver certificación</button>`:''}
          ${e.proyecto?`<a class="cert-btn" href="#proyecto-${e.proyecto}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 21h8"/></svg>Ver caso de estudio</a>`:''}
        </article>
      </li>`).join('');
  }
  function updateLog(){
    // Medidas en px de pantalla; se pasan a px CSS dividiendo por Z() (zoom en pantallas grandes)
    const z=Z(), mark=innerHeight*0.62, r=log.getBoundingClientRect();
    const last=log.querySelector('.entry:last-child .post');
    const end=last ? (last.getBoundingClientRect().bottom-r.top)/z - 10 : 0;   // la línea arranca en top:10px
    log.style.setProperty('--end', Math.max(0,end)+'px');
    log.style.setProperty('--fill', Math.max(0,Math.min(end, (mark-r.top)/z-10))+'px');
    log.querySelectorAll('.entry').forEach(e=>{
      const n=e.querySelector('.node').getBoundingClientRect();
      e.classList.toggle('lit', n.top+5 < mark);
    });
  }
  renderLog('all'); updateLog();
  addEventListener('scroll', updateLog, {passive:true});
  addEventListener('resize', updateLog);
  document.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(x => x.setAttribute('aria-pressed', x===b));
    renderLog(b.dataset.f); updateLog();
  }));

  document.getElementById('projects').innerHTML = PROYECTOS.map(p => `
    <article class="proj spot${p.destacado?' featured':''}" id="proyecto-${p.id}">
      <div class="shot">${(p.imgs||[p.img]).map((s,k)=>`<img src="${s}" alt="Captura ${k+1} de ${esc(p.titulo)}" loading="lazy" class="${k===0?'on':''}">`).join('')}${(p.imgs||[]).length>1?`<div class="dots">${p.imgs.map((_,k)=>`<i class="${k===0?'on':''}"></i>`).join('')}</div>`:''}</div>
      <div class="proj-body">
        ${p.destacado?'<span class="feat-badge">Proyecto destacado</span>':''}<h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p>
        <div class="proj-foot"><div class="stackgrid notranslate" translate="no">${p.stack.map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div>
        <span style="display:flex;gap:16px;flex-wrap:wrap">${p.caso?`<a class="go" href="#caso-${p.id}">Caso de estudio ↓</a>`:''}${p.repo?`<a class="go" href="${p.repo}" target="_blank" rel="noopener">Código ↗</a>`:''}${p.link?`<a class="go" href="${p.link}" target="_blank" rel="noopener">Ver proyecto ↗</a>`:''}</span></div>
      </div>
    </article>`).join('');

  /* ---------- texto rotativo: un haz láser borra la palabra y revela la siguiente ---------- */
  const words = ["sistemas","páginas web","apps para negocios","experiencias"];
  const rotor = document.getElementById('rotor');
  if(!fixedText){
    rotor.classList.add('laser'); rotor.innerHTML='<span class="rw"></span>';
    const rw=rotor.firstChild; rw.textContent=words[0];
    let i=0, timer=null;
    const play=(cls)=>{ rotor.classList.remove('l-out','l-in'); void rotor.offsetWidth; rotor.classList.add(cls); };
    const step=()=>{
      // Con la pestaña oculta no se avanza; se retoma al volver (visibilitychange)
      if(document.hidden){ timer=null; return; }
      play('l-out');
      timer=setTimeout(()=>{
        i=(i+1)%words.length; rw.textContent=words[i]; play('l-in');
        timer=setTimeout(step,2000);
      },190);
    };
    timer=setTimeout(step,2000);
    document.addEventListener('visibilitychange',()=>{ if(!document.hidden && !timer) timer=setTimeout(step,400); });
  }

  /* ---------- credencial colgante: física de resorte + inclinación 3D ---------- */
  const stage=document.getElementById('stage'), hang=document.getElementById('hang'), tilt=document.getElementById('tilt'), flip=document.getElementById('flip');
  const faces=[...flip.querySelectorAll('.face')], clasp=document.getElementById('clasp'), strapLayers=[...document.querySelectorAll('#strap .sp')], strapSheen=document.getElementById('strapSheen'); let sheenOff=0;
  let tx=0,ty=0,cx=0,cy=0,gx=50,gy=20,hover=false,t0=performance.now();
  let hx=0, hy=reduce?0:-140, vx=0, vy=0, rot=0, drag=false, grab={x:0,y:0}, ptr={x:0,y:0}, downAt=null, moved=0;
  const soft=(v,m)=>m*Math.tanh(v/m), clamp=(v,a)=>Math.max(-a,Math.min(a,v));
  function frame(now){
    // posición de la credencial
    if(drag){
      const nx=soft(ptr.x-grab.x,170), ny=Math.max(-90,soft(ptr.y-grab.y,150));
      vx=nx-hx; vy=ny-hy; hx=nx; hy=ny;
    } else if(!reduce){
      vx+=-0.055*hx-0.11*vx; vy+=-0.07*hy-0.13*vy;
      hx+=vx; hy+=vy;
    }
    const swing=reduce?0:Math.sin((now-t0)/1400)*1.2;
    const rt=-Math.atan2(hx,260)*57.3*0.9 - vx*0.9 + (hover||drag?0:swing);
    rot+=(clamp(rt,40)-rot)*0.25;
    hang.style.transform=`translate(${hx.toFixed(2)}px,${hy.toFixed(2)}px) rotate(${rot.toFixed(2)}deg)`;
    clasp.style.setProperty('--shine',(50-rot*6)+'%');

    // inclinación 3D y brillo
    if(drag){ tx=clamp(vx*2.4,28); ty=clamp(-vy*2.4,24); gx=50+clamp(vx*6,45); gy=30; }
    else if(!hover && !reduce){
      const s=(now-t0)/1000; tx=Math.sin(s*.7)*6; ty=Math.cos(s*.5)*-5;
      gx=50+Math.sin(s*.7)*25; gy=25+Math.cos(s*.5)*15;
    }
    cx+=(tx-cx)*.1; cy+=(ty-cy)*.1;
    tilt.style.transform=`rotateY(${cx.toFixed(2)}deg) rotateX(${cy.toFixed(2)}deg)`;
    faces.forEach(f=>{f.style.setProperty('--gx',gx+'%');f.style.setProperty('--gy',gy+'%');f.style.setProperty('--ang',(200+cx*6)+'deg')});

    // cinta: del borde superior al gancho. El gancho está 30px arriba del pivote de la credencial,
    // así que su posición se calcula con hx/hy/rot en vez de medir el DOM en cada cuadro.
    const rr=rot/57.3, ax=geo.ax, ay=-120, px=geo.px+hx+30*Math.sin(rr), py=geo.py+hy-30*Math.cos(rr)+4;
    const mx=(ax+px)/2 - vx*3, my=(ay+py)/2 + 10;
    const d=`M ${ax.toFixed(1)} ${ay} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`;
    strapLayers.forEach(l=>l.setAttribute('d',d));
    if(!reduce){ sheenOff-= 1.6+Math.min(14,Math.hypot(vx,vy)*1.4); strapSheen.setAttribute('stroke-dashoffset',sheenOff.toFixed(1)); }
    raf = (!reduce && running()) ? requestAnimationFrame(frame) : 0;
  }
  // Medidas fijas del escenario (pivote de la credencial sin transformar), en px CSS
  const geo={ax:0,px:0,py:0};
  function measure(){
    const z=Z(), keep=hang.style.transform; hang.style.transform='none';
    const sr=stage.getBoundingClientRect(), hr=hang.getBoundingClientRect();
    hang.style.transform=keep;
    geo.ax=sr.width/2/z; geo.px=(hr.left+hr.width/2-sr.left)/z; geo.py=(hr.top-sr.top)/z;
  }
  measure();
  if('ResizeObserver' in window) new ResizeObserver(()=>{measure(); if(reduce) frame(performance.now());}).observe(stage);
  addEventListener('resize',()=>{measure(); if(reduce) requestAnimationFrame(frame);});

  // La animación sólo corre con la pestaña visible y la credencial en pantalla.
  // Al volver se retoma desde donde quedó, sin saltos acumulados.
  let raf=0, onScreen=true, hiddenAt=0;
  const running=()=>onScreen && !document.hidden;
  function resume(){ if(!reduce && !raf && running()) raf=requestAnimationFrame(frame); }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){ hiddenAt=performance.now(); if(raf){cancelAnimationFrame(raf);raf=0;} drag=false; downAt=null; hang.classList.remove('dragging'); }
    else { if(hiddenAt) t0+=performance.now()-hiddenAt; hiddenAt=0; resume(); }
  });
  if('IntersectionObserver' in window) new IntersectionObserver(([en])=>{
    onScreen=en.isIntersecting; if(onScreen) resume(); else if(raf){cancelAnimationFrame(raf);raf=0;}
  }).observe(stage);

  if(!reduce){ tilt.classList.add('building'); setTimeout(()=>tilt.classList.remove('building'),2100); }
  raf=requestAnimationFrame(frame);

  hang.addEventListener('pointerdown',e=>{
    if(e.button!==undefined && e.button!==0) return;
    drag=!reduce; downAt={x:e.clientX,y:e.clientY}; moved=0;
    const z=Z(); ptr={x:e.clientX/z,y:e.clientY/z}; grab={x:ptr.x-hx,y:ptr.y-hy};
    hang.classList.add('dragging'); try{hang.setPointerCapture(e.pointerId)}catch(_){}
  });
  hang.addEventListener('pointermove',e=>{
    if(!downAt) return;
    const z=Z(); ptr={x:e.clientX/z,y:e.clientY/z};
    moved=Math.max(moved,Math.hypot(e.clientX-downAt.x,e.clientY-downAt.y));
  });
  const release=e=>{
    if(!downAt) return;
    const wasClick=moved<6; drag=false; downAt=null; hang.classList.remove('dragging');
    if(wasClick && e.type==='pointerup') doFlip();
  };
  hang.addEventListener('pointerup',release);
  hang.addEventListener('pointercancel',release);

  stage.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch' || drag) return;
    const r=tilt.getBoundingClientRect();
    const px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
    if(px<-.2||px>1.2||py<-.2||py>1.2){ if(hover){hover=false;t0=performance.now();} return; }
    hover=true; tx=(px-.5)*30; ty=(.5-py)*26; gx=px*100; gy=py*100;
  });
  stage.addEventListener('pointerleave',()=>{hover=false;t0=performance.now();});
  function doFlip(){flip.classList.toggle('is-back'); flip.setAttribute('aria-label', flip.classList.contains('is-back')?'Reverso de la credencial. Tocá para volver al frente.':'Credencial de Nadia Antonella Ruiz. Tocá para ver el reverso.')}
  flip.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();doFlip();}});

  /* ---------- carrusel de capturas: pasa solo con el mouse encima (en celular, solo) ---------- */
  document.querySelectorAll('.proj').forEach(c=>{
    const imgs=c.querySelectorAll('.shot img'), dots=c.querySelectorAll('.dots i');
    if(imgs.length<2) return;
    let k=0, timer=null;
    const go=()=>{imgs[k].classList.remove('on');dots[k]&&dots[k].classList.remove('on');k=(k+1)%imgs.length;imgs[k].classList.add('on');dots[k]&&dots[k].classList.add('on');};
    const start=()=>{if(!timer){go();timer=setInterval(go,1800);}};
    const stop=()=>{clearInterval(timer);timer=null;};
    if(matchMedia('(hover: hover)').matches){c.addEventListener('pointerenter',start);c.addEventListener('pointerleave',stop);}
    else if(!reduce){setInterval(go,3200);}
  });

  /* ---------- tilt suave en proyectos ---------- */
  if(!reduce) document.querySelectorAll('.proj').forEach(c=>{
    c.addEventListener('pointermove',e=>{ if(e.pointerType==='touch')return;
      const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      c.style.transform=`perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg) translateY(-4px)`;});
    c.addEventListener('pointerleave',()=>c.style.transform='');
  });

  /* ---------- foto en la barra ---------- */

  /* ---------- luz que sigue al mouse en tarjetas ---------- */
  document.querySelectorAll('.tile').forEach(t=>t.classList.add('spot'));
  document.addEventListener('pointermove',e=>{
    const el=e.target.closest && e.target.closest('.spot'); if(!el) return;
    const r=el.getBoundingClientRect(), z=Z();
    el.style.setProperty('--mx',(e.clientX-r.left)/z+'px'); el.style.setProperty('--my',(e.clientY-r.top)/z+'px');
  },{passive:true});

  /* ---------- inclinación 3D en tarjetas de "Ahora" y del caso ---------- */
  if(!reduce) document.querySelectorAll('#ahora .tile, .case .tile').forEach(c=>{
    c.style.transition='transform .4s cubic-bezier(.2,.8,.2,1), border-color .3s';
    c.addEventListener('pointermove',e=>{ if(e.pointerType==='touch')return;
      const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      c.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-3px)`;});
    c.addEventListener('pointerleave',()=>c.style.transform='');
  });

  /* ---------- botones magnéticos ---------- */
  if(!reduce && matchMedia('(hover: hover)').matches) document.querySelectorAll('.btn').forEach(b=>{
    b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(), z=Z();
      b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18/z}px,${(e.clientY-r.top-r.height/2)*.28/z}px)`;});
    b.addEventListener('pointerleave',()=>b.style.transform='');
  });

  /* ---------- títulos que aparecen con el barrido láser ---------- */
  if(!fixedText && 'IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(en=>{
      if(!en.isIntersecting) return; io.unobserve(en.target);
      const l=en.target.querySelector('.laser'); l.classList.remove('pre'); l.classList.add('l-in');
    }),{threshold:.6});
    document.querySelectorAll('section h2').forEach(h=>{
      const l=document.createElement('span'); l.className='laser pre';
      const rw=document.createElement('span'); rw.className='rw';
      rw.append(...h.childNodes); l.append(rw); h.append(l);
      io.observe(h);
    });
  }

  /* ---------- modal de certificación 3D ---------- */
  const modal=document.getElementById('certModal'), card=document.getElementById('certCard');
  let lastFocus=null;
  let showPage=null, pageCount=0, pageNow=0;
  // Abre la tarjeta flotante: c = {kicker, titulo, org, estado, imgs, paginas, foto}
  function openCard(c, start=0){
    lastFocus=document.activeElement;
    document.getElementById('certKicker').textContent=c.kicker;
    document.getElementById('certTitle').textContent=c.titulo;
    document.getElementById('certOrg').textContent=c.org;
    document.getElementById('certStatus').textContent=c.estado;
    const imgBox=document.getElementById('certImg'), tabs=document.getElementById('certTabs');
    imgBox.classList.toggle('is-photo', !!c.foto);
    showPage=k=>{
      pageNow=k;
      if(c.foto) document.getElementById('certKicker').textContent=c.kicker+' · '+(c.etiqueta||'Foto')+' '+(k+1)+' de '+c.imgs.length;
      imgBox.innerHTML=`<img src="${c.imgs[k]}" alt="${esc(c.alts?c.alts[k]:c.paginas[k]+' de '+c.titulo)}">`;
      imgBox.classList.remove('swap'); imgBox.offsetWidth; imgBox.classList.add('swap');
      tabs.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
    };
    pageCount=c.imgs.length;
    tabs.innerHTML = pageCount>1 ? c.paginas.map((n,k)=>`<button type="button" aria-pressed="false">${esc(n)}</button>`).join('') : '';
    tabs.querySelectorAll('button').forEach((b,k)=>b.addEventListener('click',()=>showPage(k)));
    showPage(start);
    card.style.animation='none'; card.offsetHeight; card.style.animation='';
    card.style.transform='';
    modal.hidden=false; document.body.style.overflow='hidden';
    document.getElementById('certX').focus();
  }
  function openCert(id){
    const c=CERTS[id]; if(!c) return;
    openCard({kicker:'Certificación · '+c.anio, titulo:c.titulo, org:c.org, estado:'Aprobada', imgs:c.imgs, paginas:c.paginas});
  }
  // Galerías de fotos: cada .gallery dice en data-* qué mostrar en la tarjeta
  function openFoto(a){
    const g=a.closest('.gallery'), fotos=[...g.querySelectorAll('a')], d=g.dataset;
    openCard({kicker:d.kicker, etiqueta:d.etiqueta, titulo:d.titulo, org:d.org, estado:d.estado, foto:true,
      imgs:fotos.map(x=>x.getAttribute('href')), alts:fotos.map(x=>x.querySelector('img').alt),
      paginas:fotos.map((_,i)=>String(i+1))}, fotos.indexOf(a));
  }
  function closeCert(){ modal.hidden=true; document.body.style.overflow=''; lastFocus&&lastFocus.focus&&lastFocus.focus(); }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-cert]'); if(b){openCert(b.dataset.cert);return;}
    const f=e.target.closest('.gallery a'); if(f && !e.ctrlKey && !e.metaKey && !e.shiftKey){e.preventDefault();openFoto(f);return;}
    if(e.target.closest('[data-close]')) closeCert();
  });
  document.addEventListener('keydown',e=>{
    if(modal.hidden) return;
    if(e.key==='Escape') closeCert();
    else if(pageCount>1 && (e.key==='ArrowRight'||e.key==='ArrowLeft')){
      const k=(pageNow+(e.key==='ArrowRight'?1:-1)+pageCount)%pageCount;
      showPage(k);
    }
  });
  card.addEventListener('animationend',()=>{card.style.animation='none';});
  card.addEventListener('pointermove',e=>{
    if(reduce||e.pointerType==='touch') return;
    const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
    card.style.transform=`rotateY(${(x-.5)*14}deg) rotateX(${(.5-y)*12}deg)`;
    card.style.setProperty('--gx',x*100+'%'); card.style.setProperty('--gy',y*100+'%'); card.style.setProperty('--ang',(200+(x-.5)*80)+'deg');
  });
  card.addEventListener('pointerleave',()=>{card.style.transition='transform .6s cubic-bezier(.2,.8,.2,1)';card.style.transform='';setTimeout(()=>card.style.transition='',600);});

  /* ---------- "Ver fotos" de cada caso de estudio: se abren y se vuelven a esconder ---------- */
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-fotos]'); if(!b) return;
    const box=document.getElementById(b.dataset.fotos); if(!box) return;
    const abrir=box.hidden; box.hidden=!abrir;
    const principal=document.querySelector(`.fotos-btn[aria-controls="${box.id}"]`);
    if(principal){ principal.setAttribute('aria-expanded',abrir); principal.querySelector('span').textContent=abrir?'Ocultar fotos':'Ver fotos'; }
    const comportamiento=reduce?'auto':'smooth';
    if(abrir) box.scrollIntoView({behavior:comportamiento,block:'start'});
    else if(b.classList.contains('fotos-cerrar') && principal) principal.closest('.case').scrollIntoView({behavior:comportamiento,block:'start'});
  });

  /* ---------- copiar email ---------- */
  const toast=document.getElementById('toast');
  const show=m=>{toast.textContent=m;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1800)};
  document.getElementById('copy').addEventListener('click',()=>{
    const txt=document.getElementById('mail').textContent;
    navigator.clipboard.writeText(txt).then(()=>show('Email copiado'),()=>{
      const r=document.createRange(); r.selectNodeContents(document.getElementById('mail'));
      const s=getSelection(); s.removeAllRanges(); s.addRange(r); show('Seleccionado: copialo con Ctrl+C');
    });
  });
})();
