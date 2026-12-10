(() => {
  const cards = [...document.querySelectorAll('.lab')];
  const btns = [...document.querySelectorAll('.filter')];
  const q = document.querySelector('.search');
  const empty = document.querySelector('.empty');
  let cat = '';
  const apply = () => {
    const t = (q.value || '').trim().toLowerCase();
    let shown = 0;
    cards.forEach(c => {
      const ok = (!cat || c.dataset.cats.split('|').includes(cat)) && (!t || c.dataset.text.includes(t));
      c.hidden = !ok; if (ok) shown++;
    });
    empty.hidden = shown > 0;
  };
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.classList.toggle('on', x === b));
    cat = b.dataset.cat; apply();
  }));
  q.addEventListener('input', apply);
})();
