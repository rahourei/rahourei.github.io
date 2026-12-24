// Shows a few random items from each list, on the Quotes and Library pages.
// Add data-pick="3" to a list to show 3 of its items at random on every visit.
// The "Show all" checkbox shows everything; the Shuffle button (if any) picks different ones.
{
  const lists = [...document.querySelectorAll('[data-pick]')].map(el => ({ el, items: [...el.children], shown: [] }));
  const box = document.getElementById('show-all');
  const shuffle = document.getElementById('shuffle');

  const pick = list => {
    const count = Number(list.el.dataset.pick);
    const fresh = list.items.filter(x => !list.shown.includes(x));
    const pool = fresh.length >= count ? fresh : [...list.items];
    list.shown = [];
    while (list.shown.length < count && pool.length)
      list.shown.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  };
  const draw = () => {
    for (const { el, items, shown } of lists) {
      el.classList.toggle('all', box.checked);
      items.forEach(x => { x.hidden = !box.checked && !shown.includes(x); });
    }
    if (shuffle) shuffle.hidden = box.checked;
  };

  box.checked = false;
  box.parentElement.hidden = false;
  box.addEventListener('change', draw);
  if (shuffle) shuffle.addEventListener('click', () => { lists.forEach(pick); draw(); });
  lists.forEach(pick);
  draw();
}
