(() => {
 // Encabezado y menú móvil.
 const top=document.querySelector('[data-top]');
 const menu=document.querySelector('.menu');
 const nav=document.querySelector('#nav');
 const onScroll=()=>top.classList.toggle('scrolled',scrollY>20);
 addEventListener('scroll',onScroll,{passive:true});onScroll();
 const setMenu=open=>{nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');};
 menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
 nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false);});
 addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);});

 // Aparición al hacer scroll (sin ocultar nada si no hay soporte).
 const targets=document.querySelectorAll('.head,.result,.case,.own-card,.reel,.tool-group,.member,.plan,.pstep,.diag-copy,.diag-form,.lead-form');
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('on');io.unobserve(en.target);}}),{threshold:.15});
  targets.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%3)*80+'ms';io.observe(el);});
 }else targets.forEach(el=>el.classList.add('on'));

 // Filtros del portafolio.
 const filters=[...document.querySelectorAll('[data-filter]')];
 filters.forEach(btn=>btn.addEventListener('click',()=>{
  const f=btn.dataset.filter;
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  document.querySelectorAll('.case').forEach(c=>c.hidden=f!=='all'&&!c.dataset.cat.split(' ').includes(f));
 }));

 const endpoint='https://hook.us1.make.com/m44aiz3yool8375mf4clf1a7fjtjtfj3';

 // Áreas de la empresa que revisamos y mejoramos.
 const ic=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
 const areas=[
  ['Dirección y estrategia',ic('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>'),'Tus metas, prioridades y cómo tomas decisiones.',['Plan por trimestre','Indicadores clave','Tablero de dirección']],
  ['Oferta y precios',ic('<path d="M20 12 12 20 4 12V4h8Z"/><circle cx="8.5" cy="8.5" r="1.3"/>'),'Qué vendes, a quién y si el precio te deja ganancia.',['Portafolio claro','Paquetes y combos','Precios con margen']],
  ['Marca y posicionamiento',ic('<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8Z"/>'),'Cómo te ven tus clientes frente a la competencia.',['Identidad de marca','Mensaje claro','Google Maps y reseñas']],
  ['Marketing y contenido',ic('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3Z"/>'),'Qué publicas, con qué frecuencia y si eso trae clientes.',['Plan de contenido','Reels y video','Calendario de redes']],
  ['Publicidad',ic('<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1Z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>'),'Cuánto inviertes en anuncios y qué te devuelven.',['Google Ads','Meta Ads','Medición de campañas']],
  ['Ventas',ic('<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>'),'Cómo llega un interesado y cuántos terminan comprando.',['Embudo de ventas','Seguimiento','Propuestas y cierres']],
  ['Atención al cliente',ic('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>'),'Qué tan rápido respondes y cómo queda el cliente.',['WhatsApp Business','Chatbots','Postventa y recompra']],
  ['Presencia digital',ic('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),'Tu web, tu carta o tienda y cómo apareces en Google.',['Web profesional','Carta virtual','Tienda en línea']],
  ['Operación y procesos',ic('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>'),'Cómo se hace el trabajo y dónde se repite o se frena.',['Procesos escritos','Manuales','Control de calidad']],
  ['Equipo',ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>'),'Quién hace qué y cuánto depende todo de ti.',['Roles claros','Tareas y responsables','Capacitación']],
  ['Finanzas y costos',ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),'Cuánto entra, cuánto cuesta cada venta y qué te queda.',['Costos por producto','Flujo de caja','Presupuesto']],
  ['Tecnología e IA',ic('<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>'),'Qué herramientas usas y qué podría hacerse solo.',['Automatizaciones','Agentes de IA','Apps a medida','Dashboard']]
 ];
 const doing=['Definimos metas, prioridades y un tablero para dirigir.','Ordenamos lo que vendes y ponemos precios que dejan ganancia.','Hacemos que tu marca sea clara y fácil de encontrar.','Planeamos y producimos contenido que trae clientes.','Montamos y medimos tus anuncios en Google y Meta.','Organizamos el camino de cada cliente hasta la compra.','Respondemos rápido y damos seguimiento por WhatsApp.','Construimos tu web, carta o tienda en línea.','Escribimos cómo se hace el trabajo para que no dependa de ti.','Dejamos claro quién hace qué y cómo va cada tarea.','Te mostramos cuánto entra, cuánto cuesta y qué te queda.','Automatizamos lo repetitivo con IA y apps a medida.'];
 const bar=(l,w)=>'<div class="v-row"><span>'+l+'</span><i><em style="--w:'+w+'%"></em></i></div>';
 const viz=[
  '<div class="v-kpis"><div><small>Meta del trimestre</small><b>3 prioridades</b></div><div><small>Avance</small><b>68%</b></div><div><small>Próxima revisión</small><b>Lunes</b></div></div>'+bar('Ventas',72)+bar('Operación',54)+bar('Marca',83),
  '<div class="v-cards"><div><small>Básico</small><b>$</b><i></i><i></i></div><div class="on"><small>Recomendado</small><b>$$</b><i></i><i></i><i></i></div><div><small>Premium</small><b>$$$</b><i></i><i></i><i></i><i></i></div></div>',
  '<div class="v-brand"><div class="v-stars">★★★★★<small>Reseñas en Google</small></div><div class="v-pin"><b>Tu negocio</b><small>Primero en el mapa</small></div></div>'+bar('Te reconocen',88),
  '<div class="v-cal">'+['L','M','M','J','V','S','D'].map((d,i)=>'<div class="'+(i%2?'':'on')+'"><small>'+d+'</small><i></i></div>').join('')+'</div>'+bar('Reels publicados',75),
  '<svg class="v-line" viewBox="0 0 300 110"><path class="a" d="M0 96 50 84 100 88 150 58 200 44 250 30 300 10V110H0Z"/><path class="l" d="M0 96 50 84 100 88 150 58 200 44 250 30 300 10"/></svg><div class="v-tags"><span>Google Ads</span><span>Meta Ads</span><span>Costo por cliente ↓</span></div>',
  '<div class="v-funnel"><i style="--w:100%">Interesados</i><i style="--w:76%">Conversaciones</i><i style="--w:52%">Propuestas</i><i style="--w:34%" class="on">Ventas</i></div>',
  '<div class="v-chat"><p>Hola, ¿tienen servicio hoy?</p><p class="me">¡Hola! Sí, te agendo ahora mismo 🙌</p><p>Perfecto, gracias</p><p class="me">Listo. Te llega la confirmación.</p></div>',
  '<div class="v-web"><div class="v-web-bar"><i></i><i></i><i></i></div><div class="v-web-body"><b>Tu web</b><small>Clara, rápida y lista para pedir</small><span>Pedir por WhatsApp</span></div></div>',
  '<div class="v-steps"><div class="done">Recibir pedido</div><div class="done">Preparar</div><div class="now">Entregar</div><div>Cobrar y registrar</div></div>',
  '<div class="v-team">'+[['A','Ventas',80],['M','Contenido',62],['J','Operación',45]].map(t=>'<div><b>'+t[0]+'</b><span>'+t[1]+'</span><i><em style="--w:'+t[2]+'%"></em></i></div>').join('')+'</div>',
  '<div class="v-money"><div><small>Entra</small><i style="--h:90%"></i></div><div><small>Cuesta</small><i class="c" style="--h:55%"></i></div><div><small>Te queda</small><i class="on" style="--h:35%"></i></div></div>',
  '<div class="v-flow"><span>Pedido</span><b>→</b><span class="on">IA</span><b>→</b><span>Notion</span><b>→</b><span>WhatsApp</span></div>'+bar('Horas ahorradas',70)
 ];
 const drives=['Más productividad','Más ingresos','Posicionamiento','Posicionamiento','Más ingresos','Más ingresos','Más ingresos','Más ingresos','Más productividad','Más productividad','Menos costos','Menos costos'];
 const mac=document.querySelector('[data-mac]');
 const progress=mac.querySelector('.mac-progress');
 const side=mac.querySelector('.mac-side');
 const panel=mac.querySelector('.mac-main');
 side.innerHTML=areas.map((a,i)=>'<button type="button" role="tab" data-i="'+i+'" aria-selected="'+(i===0)+'">'+a[1]+'<span>'+a[0]+'</span></button>').join('');
 const tabs=[...side.querySelectorAll('button')];
 let current=0,auto=null;
 const setArea=(i,scroll=true)=>{
  current=(i+areas.length)%areas.length;
  const [k,,,c]=areas[current];
  tabs.forEach((b,n)=>{b.setAttribute('aria-selected',String(n===current));b.tabIndex=n===current?0:-1;});
  if(scroll){const t=tabs[current];side.scrollTo({left:t.offsetLeft-side.clientWidth/2+t.clientWidth/2,top:t.offsetTop-side.clientHeight/2+t.clientHeight/2,behavior:'smooth'});}
  panel.querySelector('[data-k]').textContent='ÁREA '+String(current+1).padStart(2,'0')+' DE 12';
  panel.querySelector('[data-t]').textContent=k;
  panel.querySelector('[data-d]').textContent=doing[current];
  panel.querySelector('[data-v]').innerHTML=viz[current];
  panel.querySelector('[data-c]').innerHTML=c.map(x=>'<li>'+x+'</li>').join('');
  panel.querySelector('[data-r]').textContent=drives[current];
  progress.classList.remove('run');void progress.offsetWidth;if(auto)progress.classList.add('run');
  panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap');
 };
 const stop=()=>{clearInterval(auto);auto=null;progress.classList.remove('run');};
 setArea(0,false);
 tabs.forEach((b,i)=>{b.addEventListener('click',()=>{stop();setArea(i);});
  b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();stop();setArea(current+d);tabs[current].focus();});});
 mac.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>{stop();setArea(current+Number(b.dataset.step));}));
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){auto=setInterval(()=>{if(!document.hidden)setArea(current+1);},4200);progress.classList.add('run');}

 // Videos con pestañas (tipos de web y proceso): cada botón salta a su escena.
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('[data-reel]').forEach(reel=>{
  const video=reel.querySelector('video');
  const len=Number(reel.dataset.len);
  const host=reel.querySelector('.reel-tabs')||reel.nextElementSibling;
  const btns=[...host.querySelectorAll('button[data-t]')];
  if(reduce){video.removeAttribute('autoplay');video.controls=true;video.pause();}
  btns.forEach(b=>b.addEventListener('click',()=>{video.currentTime=Number(b.dataset.t);video.play().catch(()=>{});if(host!==reel.querySelector('.reel-tabs')&&innerWidth<=980)reel.scrollIntoView({block:'center',behavior:'smooth'});}));
  video.addEventListener('timeupdate',()=>{const n=Math.min(btns.length-1,Math.floor(video.currentTime/len));btns.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));});
 });

 // Formulario de contacto (Sistema, web u orientación): registra el lead en Notion vía Make.
 const lead=document.querySelector('#lead-form');
 const cStatus=document.querySelector('#c-status');
 const cSend=document.querySelector('#c-send');
 const cWa=document.querySelector('#c-wa');
 const cv=id=>document.getElementById(id).value.trim();
 document.querySelectorAll('[data-interest]').forEach(a=>a.addEventListener('click',()=>{const r=lead.querySelector('input[name=interest][value="'+a.dataset.interest+'"]');if(r)r.checked=true;}));
 let cBusy=false,cDone=false;
 lead.addEventListener('submit',async e=>{
  e.preventDefault();if(cBusy||cDone||cv('c-website'))return;
  for(const id of ['c-name','c-phone','c-email']){const input=document.getElementById(id);input.setCustomValidity(input.value.trim()?'':'Completa este campo.');}
  const ph=document.getElementById('c-phone');
  if(ph.value.trim()&&ph.value.replace(/\D/g,'').length<7)ph.setCustomValidity('Escribe un número de WhatsApp válido.');
  if(!lead.reportValidity())return;
  const q=new URLSearchParams(location.search);
  const interest=lead.querySelector('input[name=interest]:checked').value;
  const payload={type:'web-consultation',submissionId:crypto.randomUUID(),lead:{name:cv('c-name'),company:cv('c-company'),email:cv('c-email'),whatsapp:cv('c-phone')},goalKey:'claridad',goal:interest,need:interest,message:cv('c-company'),priorDiagnosis:'No indicado',source:(q.get('utm_source')||'web-sistema-empresarial').slice(0,100),campaign:['utm_medium','utm_campaign','utm_content'].map(k=>k+': '+(q.get(k)||'').slice(0,100)).join(' | '),consent:document.querySelector('#c-consent').checked,createdAt:new Date().toISOString(),website:''};
  cWa.href='https://wa.me/573003480567?text='+encodeURIComponent('Hola Sergio, soy '+payload.lead.name+'. Me interesa: '+interest+'.'+(payload.lead.company?' Mi negocio: '+payload.lead.company+'.':''));
  cBusy=true;cSend.disabled=true;cStatus.textContent='Enviando…';cStatus.dataset.state='pending';
  try{
   const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)});
   if(!r.ok)throw new Error('http');
   cDone=true;window.seAnalytics?.emit('generate_lead',{method:'contact_form',interest});
   cStatus.textContent='¡Listo! Recibimos tus datos y te escribiremos por WhatsApp.';cStatus.dataset.state='success';cSend.textContent='Enviado ✓';cWa.hidden=false;
  }catch{
   cStatus.textContent='No pudimos confirmar el envío. Escríbenos por WhatsApp y te atendemos de inmediato.';cStatus.dataset.state='error';cWa.hidden=false;cSend.disabled=false;
  }finally{cBusy=false;}
 });
 ['c-name','c-phone','c-email'].forEach(id=>document.getElementById(id).addEventListener('input',e=>e.target.setCustomValidity('')));

 // Diagnóstico 360°: registra la reserva en Notion (vía Make) y lleva al pago en Hotmart.
 const checkout='https://pay.hotmart.com/T107314937M?checkoutMode=10';
 const offer={price:'COP 555.000',value:555000};
 const form=document.querySelector('#contact-form');
 const status=document.querySelector('#form-status');
 const button=document.querySelector('#send-lead');
 const fallback=document.querySelector('#form-checkout');
 const query=new URLSearchParams(location.search);
 const value=id=>document.getElementById(id).value.trim();
 let busy=false;
 const checkoutUrl=()=>{const u=new URL(checkout);u.searchParams.set('sck',(query.get('utm_source')||'web-sistema-empresarial').slice(0,60));return u.toString();};
 fallback.href=checkoutUrl();
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(busy||value('website'))return;
  for(const id of ['lead-name','lead-phone','lead-email']){const input=document.getElementById(id);input.setCustomValidity(input.value.trim()?'':'Completa este campo.');}
  const phone=document.getElementById('lead-phone');
  if(phone.value.trim()&&phone.value.replace(/\D/g,'').length<7)phone.setCustomValidity('Escribe un número de WhatsApp válido.');
  if(!form.reportValidity())return;
  const url=checkoutUrl();
  const payload={type:'diagnostico-360',submissionId:crypto.randomUUID(),lead:{name:value('lead-name'),company:'',email:value('lead-email'),whatsapp:value('lead-phone')},eventCode:'',eventApplied:false,promoStage:-1,bonus:false,priceLabel:offer.price,priceCOP:offer.value,checkoutUrl:url,source:(query.get('utm_source')||'web-sistema-empresarial').slice(0,100),campaign:['utm_medium','utm_campaign','utm_content'].map(k=>k+': '+(query.get(k)||'').slice(0,100)).join(' | '),consent:document.querySelector('#lead-consent').checked,createdAt:new Date().toISOString(),website:''};
  busy=true;button.disabled=true;status.textContent='Guardando tu reserva…';status.dataset.state='pending';
  // Registrar no debe bloquear la compra: si Make tarda o falla, seguimos al pago igual.
  try{await fetch(endpoint,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(6000)});}catch{}
  window.seAnalytics?.emit('generate_lead',{method:'web_form'});
  window.seAnalytics?.emit('begin_checkout',{currency:'COP',value:offer.value});
  status.textContent='Listo. Te llevamos al pago seguro en Hotmart…';status.dataset.state='success';
  fallback.hidden=false;button.textContent='Abriendo Hotmart…';
  location.assign(url);
  setTimeout(()=>{busy=false;button.disabled=false;button.innerHTML='Continuar al pago <span aria-hidden="true">→</span>';},4000);
 });
 ['lead-name','lead-phone','lead-email'].forEach(id=>document.getElementById(id).addEventListener('input',e=>e.target.setCustomValidity('')));
})();
