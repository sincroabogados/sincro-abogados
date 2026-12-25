/*
 * Píxel de Meta (Facebook e Instagram) de SINCRO Abogados.
 *
 * - Solo se carga si la persona aceptó las cookies de medición y publicidad
 *   (misma preferencia que usa el aviso de consentimiento del sitio).
 * - Se instala únicamente en las páginas informativas de campaña. NO se instala
 *   en la página principal, donde está el formulario de reservas.
 * - Desactiva la "configuración automática" de Meta (coincidencia avanzada
 *   automática y seguimiento automático de botones) para no enviar datos
 *   escritos en formularios.
 *
 * Para cambiar de píxel: reemplaza el ID de PIXEL_ID.
 */
(function initializeMetaPixel() {
  'use strict';

  const PIXEL_ID = '2557409694754904'; // ID del píxel de Meta de SINCRO Abogados
  const STORAGE_KEY = 'sincro_ads_consent_v1';
  let loaded = false;

  function hasConsent() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === 'granted';
    } catch {
      return false;
    }
  }

  function loadPixel() {
    if (loaded || !PIXEL_ID) return;
    loaded = true;

    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    window.fbq('set', 'autoConfig', false, PIXEL_ID);
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  function track(eventName, params) {
    if (!PIXEL_ID || !loaded || !hasConsent() || typeof window.fbq !== 'function') return;
    window.fbq('track', eventName, params || {});
  }

  function applyConsent() {
    if (hasConsent()) {
      loadPixel();
    } else if (loaded && typeof window.fbq === 'function') {
      window.fbq('consent', 'revoke');
    }
  }

  // Cuando la persona acepta o cambia su preferencia en el aviso del sitio.
  window.addEventListener('sincro:consent', applyConsent);

  // Contacto: clic en cualquier botón de WhatsApp marcado con data-track-contact.
  document.addEventListener('click', function (event) {
    const target = event.target instanceof Element
      ? event.target.closest('[data-track-contact]')
      : null;
    if (target) {
      track('Contact', { content_name: target.getAttribute('data-track-contact') });
    }
  });

  applyConsent();
})();
