(() => {
  const ID = 'G-BQZ72N3RY6';
  const KEY = 'se-analytics-consent';
  const domains = ['sergioagc26.github.io', 'sistema-empresarial-notion-house.netlify.app', 'sistema-empresarial-notion-house.sergiogarcic26.chatgpt.site', 'pay.hotmart.com'];
  let active = false;
  const cleanUrl = location.origin + location.pathname;
  function emit(name, values = {}) {
    if (active && typeof window.gtag === 'function') window.gtag('event', name, values);
  }
  window.seAnalytics = { emit };
  function start() {
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, {
      send_page_view: false,
      linker: { domains, accept_incoming: true },
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
    document.head.appendChild(script);
    emit('page_view', { page_location: cleanUrl, page_title: document.title });
  }
  function showChoice() {
    const panel = document.createElement('div');
    panel.className = 'analytics-choice';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Preferencias de analítica');
    panel.innerHTML = '<p>¿Nos permites medir visitas y acciones en esta web con Google Analytics? No enviamos tus datos del formulario ni respuestas del diagnóstico. Puedes cambiar tu elección cuando quieras.</p><div><button type="button" data-consent="no">Rechazar</button><button type="button" data-consent="yes">Aceptar analítica</button></div>';
    document.body.appendChild(panel);
    panel.addEventListener('click', event => {
      const value = event.target.closest('[data-consent]')?.dataset.consent;
      if (!value) return;
      localStorage.setItem(KEY, value);
      panel.remove();
      if (value === 'no' && active) {
        location.reload();
        return;
      }
      if (value === 'yes') start();
    });
  }
  const footer = document.querySelector('.site-footer');
  if (footer) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'analytics-settings';
    button.textContent = 'Preferencias de analítica';
    button.addEventListener('click', showChoice);
    footer.appendChild(button);
  }
  if (localStorage.getItem(KEY) === 'yes') start();
  else if (localStorage.getItem(KEY) !== 'no') showChoice();
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    const solutionTab = event.target.closest('#sitios-web [role="tab"]');
    if (solutionTab) {
      const label = solutionTab.textContent.trim().toLowerCase();
      const solution = label.includes('aplicación') ? 'aplicacion_a_medida' : label.includes('interactiva') ? 'web_interactiva' : label.includes('animada') ? 'web_animada' : 'web_profesional';
      emit('select_solution', { solution });
    }
    if (!link) return;
    if (link.matches('[data-cta]')) emit('select_solution', { solution: 'diagnostico_360', placement: link.dataset.cta });
    if (link.matches('[data-interest]')) emit('select_solution', { solution: String(link.dataset.interest || 'web').slice(0, 40) });
    if (link.href?.startsWith('https://wa.me/')) emit('click_whatsapp', { placement: link.id === 'form-whatsapp' ? 'form' : 'landing' });
  });
})();
