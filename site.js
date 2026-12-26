// Shared script for every page.
// 1) Rule: every link to another website opens in a new tab.
for (const a of document.querySelectorAll('a[href^="http"]'))
  if (a.host !== location.host) { a.target = '_blank'; a.rel = 'noopener'; }

// 2) Gentle fade-in as things scroll into view (off when the visitor prefers less motion).
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const els = document.querySelectorAll('main > h2, main > .item, .about p, .tile, .quotes blockquote, .book, .reads li, .posts li, .hobbies li');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -40px 0px' });
  els.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = (i % 6) * 50 + 'ms'; io.observe(el); });
}
