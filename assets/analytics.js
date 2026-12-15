(() => {
  if (!['https://sblt.ai', 'https://www.sblt.ai'].includes(location.origin)) return;

  const measurementId = 'G-MEBW760W96';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.appendChild(tag);

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    if (link.protocol === 'mailto:' || link.protocol === 'tel:') {
      window.gtag('event', 'contact_click', {
        contact_method: link.protocol === 'mailto:' ? 'email' : 'phone'
      });
      return;
    }
    if (link.origin !== location.origin || !link.closest('.main-nav')) return;
    const sectionName = link.textContent.trim();
    window.gtag('event', 'section_navigation', {
      section_id: link.pathname.split('/').pop().replace(/\.html$/, ''),
      section_name: sectionName,
      link_text: sectionName,
      navigation_source: 'button_click'
    });
  });
})();
