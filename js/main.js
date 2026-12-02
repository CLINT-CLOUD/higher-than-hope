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

/* ==========================================================
   Contact form
   - If a Formspree ID has been added to the form's action
     (see contact.html), the message is sent through Formspree.
   - Otherwise it falls back to opening the visitor's email app
     with the message pre-filled, so the form always works.
   ========================================================== */
const form = document.querySelector('#contact-form');
if (form) {
  const status = form.querySelector('.form-status');
  const show = (msg, type) => { status.textContent = msg; status.className = 'form-status ' + type; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.website.value) return;                       // honeypot filled = bot, ignore
    const data = new FormData(form);
    const configured = !form.action.includes('YOUR_FORM_ID');

    if (configured) {
      try {
        const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error();
        form.reset();
        show('Thank you! Your message has been sent. We will reply soon.', 'ok');
      } catch {
        show('Sorry, something went wrong. Please email info@higherthanhope.org directly.', 'err');
      }
    } else {
      const body = `Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nOrganisation: ${data.get('organisation')}\n\n${data.get('message')}`;
      location.href = `mailto:info@higherthanhope.org?subject=${encodeURIComponent(data.get('topic') + ' - ' + data.get('name'))}&body=${encodeURIComponent(body)}`;
      show('Your email app should now open with your message ready to send.', 'ok');
    }
  });
}
