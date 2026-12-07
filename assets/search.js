(() => {
  const input = document.querySelector('#search');
  const cards = [...document.querySelectorAll('[data-search]')];
  const status = document.querySelector('#status');
  const nav = document.querySelector('#pagination');
  const prev = document.querySelector('#prev-page');
  const next = document.querySelector('#next-page');
  const number = document.querySelector('#page-number');
  if (!input || !nav || !prev || !next || !number || !status) return;
  const size = 12;
  let page = 1;
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function render() {
    const words = norm(input.value.trim()).split(/\s+/).filter(Boolean);
    const matches = cards.filter(c => words.every(w => norm(c.dataset.search).includes(w)));
    const pages = Math.max(1, Math.ceil(matches.length / size));
    page = Math.max(1, Math.min(page, pages));
    const visible = new Set(matches.slice((page - 1) * size, page * size));
    cards.forEach(c => { c.hidden = !visible.has(c); });
    nav.hidden = pages <= 1;
    prev.disabled = page === 1;
    next.disabled = page === pages;
    number.textContent = `Página ${page} de ${pages}`;
    status.textContent = `${matches.length} artículo(s)${words.length ? ' encontrado(s)' : ''}`;
  }
  input.addEventListener('input', () => { page = 1; render(); });
  function move(delta) { page += delta; render(); input.scrollIntoView({block:'center'}); }
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  render();
})();
