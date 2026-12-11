/* HtH – mobile menu toggle (only script on the site) */
const btn = document.querySelector('.menu-btn');
const menu = document.querySelector('.nav ul');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});

/* Header shadow after scrolling */
const header = document.querySelector('.site-header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 10), {passive:true});

/* Reveal cards, photos and headings as they scroll into view */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), {threshold:.15});
if (!calm) document.querySelectorAll('.card,.photo,.people>div,section h2').forEach(el => {
  if (!el.closest('.hero')) { el.classList.add('reveal'); io.observe(el); }
});

/* Count-up for the impact numbers */
document.querySelectorAll('.stats strong').forEach(el => {
  const target = parseInt(el.textContent, 10);
  if (calm || isNaN(target)) return;
  const co = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    co.disconnect();
    let n = 0; const step = Math.max(1, Math.ceil(target / 40));
    const t = setInterval(() => { n = Math.min(target, n + step); el.textContent = n; if (n === target) clearInterval(t); }, 35);
  });
  el.textContent = 0; co.observe(el);
});
