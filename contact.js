// FORGED ATHLETES — contact page interactivity

// ---- Map pins <-> location list: clicking either highlights both ----
(() => {
  const pins = Array.from(document.querySelectorAll('.ct-map-pin'));
  const rows = Array.from(document.querySelectorAll('.ct-location-row'));
  const tag = document.getElementById('ctMapTag');
  if (!pins.length || !rows.length) return;

  function setActive(loc) {
    pins.forEach((pin) => pin.classList.toggle('active', pin.dataset.loc === loc));
    rows.forEach((row) => row.classList.toggle('active', row.dataset.loc === loc));

    const activePin = pins.find((pin) => pin.dataset.loc === loc);
    if (tag && activePin) {
      tag.style.left = activePin.style.left;
      tag.style.top = activePin.style.top;
      tag.innerHTML = `${activePin.getAttribute('aria-label')} <span>&#8226;</span>`;
    }
  }

  pins.forEach((pin) => pin.addEventListener('click', () => setActive(pin.dataset.loc)));
  rows.forEach((row) => row.addEventListener('click', () => setActive(row.dataset.loc)));
})();

// ---- Inquiry form: no backend yet, so just confirm inline and reset ----
(() => {
  const form = document.getElementById('ctForm');
  const note = document.getElementById('ctSubmitNote');
  if (!form || !note) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    // TODO: wire up to a real submission endpoint.
    note.classList.add('visible');
    form.reset();
    window.setTimeout(() => note.classList.remove('visible'), 5000);
  });
})();
