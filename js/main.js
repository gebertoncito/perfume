/* Capa de comportamiento: enlaces de WhatsApp, ficha de colonia y enlace directo. */
(() => {
  'use strict';

  /* Configuración del prototipo: cambia aquí el número de WhatsApp (formato internacional, sin + ni espacios). */
  const WHATSAPP_NUMBER = '50687773972';
  const waLink = (text) => 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);

  document.querySelectorAll('a[data-wa]').forEach((link) => {
    link.href = waLink(link.dataset.wa);
  });

  const catalog = window.CATALOGO || {};
  const dialog = document.getElementById('scent-dialog');
  if (!dialog) return;

  const frame = dialog.querySelector('[data-slot="dialog-photo"]');
  const img = document.getElementById('dialog-img');
  const titleEl = document.getElementById('scent-title');
  const priceEl = document.getElementById('dialog-price');
  const profileEl = document.getElementById('dialog-profile');
  const lineEl = document.getElementById('dialog-line');
  const salidaEl = document.getElementById('dialog-salida');
  const corazonEl = document.getElementById('dialog-corazon');
  const fondoEl = document.getElementById('dialog-fondo');
  const waEl = document.getElementById('dialog-wa');
  const closeBtn = dialog.querySelector('.dialog-close');

  function openScent(slug) {
    const s = catalog[slug];
    if (!s) return;
    titleEl.textContent = s.name;
    priceEl.textContent = s.price;
    profileEl.textContent = s.profile;
    lineEl.textContent = s.line;
    salidaEl.textContent = s.notes.salida;
    corazonEl.textContent = s.notes.corazon;
    fondoEl.textContent = s.notes.fondo;
    img.src = s.img;
    img.width = s.w;
    img.height = s.h;
    img.alt = s.alt;
    frame.dataset.alt = s.alt;
    waEl.href = waLink('Hola, me interesa ' + s.name + '. ¿Me contáis más?');
    if (!dialog.open) dialog.showModal();
  }

  document.querySelectorAll('a.scent[data-scent]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openScent(link.dataset.scent);
    });
  });

  closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  /* Enlace directo: index.html?perfume=lebeau abre la ficha de esa colonia. */
  const requested = new URLSearchParams(window.location.search).get('perfume');
  if (requested && catalog[requested]) openScent(requested);
})();
