// Comun pentru toate paginile: antetul și subsolul, linkurile de descărcare din config.js,
// locurile pentru capturile de ecran care nu au fost încă puse.
(function () {
  const C = window.VISTIERIA || {};
  const pagina = document.body.dataset.pagina || '';

  const CRUCE =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">' +
    '<path d="M12 2v20M7 6h10M5 11h14M8.5 17.5l7-2.5"/></svg>';

  // ---------- antet ----------
  const antet = document.getElementById('antet');
  if (antet) {
    const leg = (href, text, cheie) =>
      `<a href="${href}"${pagina === cheie ? ' class="activ" aria-current="page"' : ''}>${text}</a>`;
    antet.className = 'antet';
    antet.innerHTML =
      '<div class="container">' +
      `<a class="sigla" href="index.html">${CRUCE}<span>VISTIERIA</span></a>` +
      '<nav class="meniu" aria-label="Meniu">' +
      leg('index.html', 'Prezentare', 'acasa') +
      leg('manual.html', 'Manual', 'manual') +
      leg('descarcare.html', 'Descărcare', 'descarcare') +
      '</nav></div>';
  }

  // ---------- subsol ----------
  const subsol = document.getElementById('subsol');
  if (subsol) {
    const k = C.contact || {};
    const contact = [
      k.nume,
      k.telefon ? `Telefon: <a href="tel:${k.telefon.replace(/\s/g, '')}">${k.telefon}</a>` : '',
      k.email ? `E-mail: <a href="mailto:${k.email}">${k.email}</a>` : '',
    ].filter(Boolean).join('<br>');
    subsol.className = 'subsol';
    subsol.innerHTML =
      '<div class="container">' +
      `<div><a class="sigla" href="index.html">${CRUCE}<span>VISTIERIA</span></a>` +
      '<p class="mic" style="color:#d8c3a5;margin:8px 0 0">Contabilitate în partidă simplă pentru parohii și mănăstiri.<br>' +
      'Funcționează fără internet, pe calculator și pe telefon.</p></div>' +
      `<div>${contact || ''}<p style="margin:8px 0 0">Versiunea ${C.versiune || ''} · ${C.dataVersiune || ''}</p></div>` +
      '</div>';
  }

  // ---------- descărcări ----------
  const baza = `https://github.com/${C.utilizator}/${C.depozit}/releases`;
  document.querySelectorAll('[data-descarca]').forEach((a) => {
    const f = (C.fisiere || {})[a.dataset.descarca];
    if (f) a.href = `${baza}/latest/download/${f}`;
  });
  document.querySelectorAll('[data-toate-versiunile]').forEach((a) => (a.href = baza));
  document.querySelectorAll('[data-versiune]').forEach((e) => (e.textContent = C.versiune || ''));
  document.querySelectorAll('[data-data-versiune]').forEach((e) => (e.textContent = C.dataVersiune || ''));

  const nout = document.getElementById('noutati');
  if (nout && C.noutati) {
    nout.innerHTML = C.noutati
      .map((n) => `<div class="noutate"><h3>Versiunea ${n.versiune} <span class="mic">· ${n.data}</span></h3>` +
        `<ul>${n.lista.map((x) => `<li>${x}</li>`).join('')}</ul></div>`)
      .join('');
  }

  const k = C.contact || {};
  document.querySelectorAll('[data-contact]').forEach((e) => {
    const parti = [k.telefon ? `telefon <a href="tel:${k.telefon.replace(/\s/g, '')}">${k.telefon}</a>` : '',
      k.email ? `e-mail <a href="mailto:${k.email}">${k.email}</a>` : ''].filter(Boolean);
    e.innerHTML = parti.length ? parti.join(' sau ') : 'persoana care v-a recomandat programul';
  });

  // ---------- capturi de ecran: până se pun imaginile în img/, se arată un loc rezervat ----------
  document.querySelectorAll('figure.captura img').forEach((img) => {
    const loc = () => {
      const d = document.createElement('div');
      d.className = 'loc-captura' + (img.dataset.telefon !== undefined ? ' telefon' : '');
      d.innerHTML = `<div><b>${img.alt || 'Captură de ecran'}</b>se pune aici: img/${img.getAttribute('src').split('/').pop()}</div>`;
      img.replaceWith(d);
    };
    if (img.complete && img.naturalWidth === 0) loc();
    else img.addEventListener('error', loc, { once: true });
  });

  // ---------- manual: cuprinsul urmărește capitolul citit; căutare în manual ----------
  const cuprins = document.querySelectorAll('.cuprins a[href^="#"]');
  if (cuprins.length) {
    const capitole = [...document.querySelectorAll('.capitol')];
    const obs = new IntersectionObserver((intr) => {
      intr.forEach((e) => {
        if (!e.isIntersecting) return;
        cuprins.forEach((a) => a.classList.toggle('activ', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-90px 0px -70% 0px' });
    capitole.forEach((c) => obs.observe(c));

    const cauta = document.getElementById('cauta');
    const fara = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    cauta?.addEventListener('input', () => {
      const q = fara(cauta.value.trim());
      capitole.forEach((c) => {
        const ok = !q || fara(c.textContent).includes(q);
        c.classList.toggle('ascuns', !ok);
        document.querySelector(`.cuprins a[href="#${c.id}"]`)?.parentElement.classList.toggle('ascuns', !ok);
      });
      document.getElementById('nimic')?.classList.toggle('ascuns', capitole.some((c) => !c.classList.contains('ascuns')));
    });
  }
})();
