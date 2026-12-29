(() => {
 // Autodiagnóstico gratis: 12 preguntas (una por área) → datos → resultado.
 const endpoint='https://hook.us1.make.com/m44aiz3yool8375mf4clf1a7fjtjtfj3';
 const ic=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
 // [área, icono, pregunta, qué haríamos, resultado que impulsa]
 const areas=[
  ['Dirección y estrategia',ic('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>'),'¿Tienes metas escritas para este trimestre y las revisas cada semana?','Definir metas, prioridades y un tablero para dirigir.','p'],
  ['Oferta y precios',ic('<path d="M20 12 12 20 4 12V4h8Z"/><circle cx="8.5" cy="8.5" r="1.3"/>'),'¿Sabes cuánta ganancia te deja cada producto o servicio que vendes?','Ordenar lo que vendes y poner precios que dejen ganancia.','i'],
  ['Marca y posicionamiento',ic('<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8Z"/>'),'¿Tu negocio aparece en Google Maps con reseñas recientes y una imagen de marca definida?','Hacer que tu marca sea clara y fácil de encontrar.','m'],
  ['Marketing y contenido',ic('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3Z"/>'),'¿Publicas contenido cada semana siguiendo un plan?','Planear y producir contenido que traiga clientes.','m'],
  ['Publicidad',ic('<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1Z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>'),'¿Inviertes en anuncios y sabes cuánto te cuesta conseguir cada cliente?','Montar y medir tus anuncios en Google y Meta.','i'],
  ['Ventas',ic('<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>'),'¿Anotas a cada interesado y le haces seguimiento hasta que compra?','Organizar el camino de cada cliente hasta la compra.','i'],
  ['Atención al cliente',ic('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>'),'¿Respondes los mensajes en menos de una hora y vuelves a escribirle a quien ya te compró?','Responder rápido y dar seguimiento por WhatsApp.','i'],
  ['Presencia digital',ic('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),'¿Tienes una web, carta o tienda donde el cliente puede pedir o agendar solo?','Construir tu web, carta o tienda en línea.','i'],
  ['Operación y procesos',ic('<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>'),'¿El trabajo del día a día está escrito paso a paso?','Escribir cómo se hace el trabajo para que no dependa de ti.','p'],
  ['Equipo',ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>'),'¿Tu negocio podría funcionar una semana completa sin ti?','Dejar claro quién hace qué y cómo va cada tarea.','p'],
  ['Finanzas y costos',ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),'¿Sabes cuánto entró, cuánto costó y cuánto te quedó el mes pasado?','Mostrarte cuánto entra, cuánto cuesta y qué te queda.','c'],
  ['Tecnología e IA',ic('<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>'),'¿Tienes tareas repetitivas que ya se hacen solas con automatizaciones o IA?','Automatizar lo repetitivo con IA y apps a medida.','c']
 ];
 const groups=[['i','Ingresos'],['p','Productividad'],['c','Control de costos'],['m','Posicionamiento']];
 const labels=['No','A medias','Sí'];
 const levels=[
  [70,'Negocio ordenado, listo para crecer','Tienes buenas bases. Lo que sigue es afinar los puntos débiles y automatizar para crecer sin trabajar más horas.','C · Baja'],
  [40,'Tienes bases, pero hay fugas','Algunas áreas funcionan y otras te están haciendo perder ventas o tiempo. Ordenar las tres primeras cambia el resto.','B · Media'],
  [0,'Tu negocio depende demasiado de ti','Varias áreas aún no tienen base, así que casi todo pasa por tus manos. La buena noticia: se ordena por partes, empezando por tres.','A · Alta urgencia']
 ];

 const root=document.querySelector('[data-quiz]');
 const $=s=>root.querySelector(s);
 const steps=[...root.querySelectorAll('[data-step]')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const answers=new Array(areas.length).fill(null);
 let current=0;
 const show=(name,focus)=>{
  steps.forEach(s=>s.hidden=s.dataset.step!==name);
  scrollTo({top:0,behavior:reduce?'auto':'smooth'});
  if(focus)focus.focus({preventScroll:true});
 };

 // Preguntas.
 const card=$('[data-card]');
 const opts=[...root.querySelectorAll('[data-options] button')];
 const progress=$('.mini-progress');
 const render=()=>{
  const [name,icon,q]=areas[current];
  $('[data-count]').textContent='Pregunta '+(current+1)+' de '+areas.length;
  $('[data-icon]').innerHTML=icon;
  $('[data-area]').textContent=name;
  $('[data-question]').textContent=q;
  opts.forEach(b=>b.setAttribute('aria-pressed',String(answers[current]===Number(b.dataset.v))));
  $('[data-bar]').style.width=(current/areas.length*100)+'%';
  progress.setAttribute('aria-valuenow',String(current));
  $('[data-prev]').hidden=current===0;
  card.classList.remove('swap');void card.offsetWidth;card.classList.add('swap');
 };
 let locked=false;
 opts.forEach(b=>b.addEventListener('click',()=>{
  if(locked)return;
  answers[current]=Number(b.dataset.v);
  opts.forEach(o=>o.setAttribute('aria-pressed',String(o===b)));
  locked=true;
  setTimeout(()=>{
   locked=false;
   if(current<areas.length-1){current++;render();$('[data-question]').focus({preventScroll:true});}
   else{$('[data-bar]').style.width='100%';window.seAnalytics?.emit('quiz_complete',{score:score()});show('gate',$('[data-gate-title]'));}
  },reduce?0:260);
 }));
 $('[data-prev]').addEventListener('click',()=>{if(current>0){current--;render();}});
 $('[data-start]').addEventListener('click',()=>{window.seAnalytics?.emit('quiz_start');render();show('quiz',$('[data-question]'));});

 // Cálculo.
 const score=()=>Math.round(answers.reduce((a,b)=>a+(b||0),0)/(areas.length*2)*100);
 const groupScore=k=>{const idx=areas.map((a,i)=>a[4]===k?i:-1).filter(i=>i>=0);return Math.round(idx.reduce((a,i)=>a+(answers[i]||0),0)/(idx.length*2)*100);};
 const weakest=()=>areas.map((a,i)=>[i,answers[i]||0]).filter(x=>x[1]<2).sort((a,b)=>a[1]-b[1]||a[0]-b[0]).slice(0,3).map(x=>x[0]);

 // Resultado.
 const paint=(name)=>{
  const s=score();
  const lvl=levels.find(l=>s>=l[0]);
  const weak=weakest();
  $('[data-hello]').textContent=name?name.split(' ')[0]+', este es tu resultado':'Este es tu resultado';
  $('[data-level]').textContent=lvl[1];
  $('[data-level-text]').textContent=lvl[2];
  $('[data-groups]').innerHTML=groups.map(g=>{const v=groupScore(g[0]);return '<div><p><span>'+g[1]+'</span><b>'+v+'%</b></p><i><em style="--w:'+v+'%" class="'+(v<40?'low':v<70?'mid':'ok')+'"></em></i></div>';}).join('');
  if(weak.length){
   $('[data-prio-title]').textContent=weak.length===1?'Tu prioridad':'Tus '+weak.length+' prioridades';
   $('[data-prio]').innerHTML=weak.map(i=>'<li><span class="mini-ico">'+areas[i][1]+'</span><div><b>'+areas[i][0]+'</b><small>Respondiste: '+labels[answers[i]||0]+'</small><p>Qué haríamos: '+areas[i][3]+'</p></div></li>').join('');
  }else{
   $('[data-prio-title]').textContent='Sin áreas críticas';
   $('[data-prio]').innerHTML='<li><div><p>Respondiste «Sí» en las 12 áreas. El siguiente paso es comprobarlo con datos y buscar dónde crecer.</p></div></li>';
  }
  const names=weak.map(i=>areas[i][0]).join(', ');
  $('[data-wa]').href='https://wa.me/573003480567?text='+encodeURIComponent('Hola Sergio, soy '+name+'. Hice el autodiagnóstico y saqué '+s+'/100.'+(names?' Mis áreas más débiles: '+names+'.':'')+' ¿Por dónde empiezo?');
  show('result',$('[data-level]'));
  // Animación del puntaje.
  const arc=$('[data-arc]'),num=$('[data-score]'),len=2*Math.PI*52;
  arc.style.strokeDasharray=len;arc.style.strokeDashoffset=len;
  if(reduce){arc.style.strokeDashoffset=len*(1-s/100);num.textContent=s;return;}
  requestAnimationFrame(()=>{arc.style.strokeDashoffset=len*(1-s/100);});
  const t0=performance.now();
  const tick=t=>{const p=Math.min(1,(t-t0)/1100);num.textContent=Math.round(s*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick);};
  requestAnimationFrame(tick);
 };

 // Formulario: registra el lead en Notion (vía Make) sin bloquear el resultado.
 const form=document.querySelector('#mini-form');
 const val=id=>document.getElementById(id).value.trim();
 let sent=false;
 form.addEventListener('submit',e=>{
  e.preventDefault();if(sent||val('m-website'))return;
  for(const id of ['m-name','m-phone','m-email']){const input=document.getElementById(id);input.setCustomValidity(input.value.trim()?'':'Completa este campo.');}
  const ph=document.getElementById('m-phone');
  let digits=ph.value.replace(/\D/g,'');
  if(ph.value.trim()&&digits.length<7)ph.setCustomValidity('Escribe un número de WhatsApp válido.');
  if(!form.reportValidity())return;
  if(digits.length===10&&digits[0]==='3')digits='57'+digits;
  const q=new URLSearchParams(location.search);
  const s=score(),lvl=levels.find(l=>s>=l[0]),weak=weakest();
  const payload={type:'mini-diagnostico',submissionId:crypto.randomUUID(),lead:{name:val('m-name'),company:val('m-company'),email:val('m-email'),whatsapp:val('m-phone')},whatsappDigits:digits,score:s,level:lvl[1],route:lvl[3],firstArea:weak.length?areas[weak[0]][0]:'',weakest:weak.map(i=>areas[i][0]).join(', ')||'Ninguna',groups:groups.map(g=>g[1]+' '+groupScore(g[0])+'%').join(' · '),detail:areas.map((a,i)=>a[0]+': '+labels[answers[i]||0]).join('\n'),source:(q.get('utm_source')||'autodiagnostico-gratis').slice(0,100),campaign:['utm_medium','utm_campaign','utm_content'].map(k=>k+': '+(q.get(k)||'').slice(0,100)).join(' | '),consent:document.querySelector('#m-consent').checked,createdAt:new Date().toISOString(),website:''};
  sent=true;
  fetch(endpoint,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}).catch(()=>{});
  window.seAnalytics?.emit('generate_lead',{method:'mini_diagnostico',score:s});
  paint(payload.lead.name);
 });
 ['m-name','m-phone','m-email'].forEach(id=>document.getElementById(id).addEventListener('input',e=>e.target.setCustomValidity('')));
 root.querySelector('[data-wa]').addEventListener('click',()=>window.seAnalytics?.emit('contact',{method:'whatsapp_mini'}));
})();
