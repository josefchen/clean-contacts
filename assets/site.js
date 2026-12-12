// Clean Contacts website. Small interactions only; every word of content is in the HTML.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  // Parts of a section arrive once, in reading order. Anything already scrolled past is shown too,
  // so a jump down the page never leaves a part hidden.
  let parts = $$('[data-in]');
  const arrive = (el) => el.classList.add('is-in');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      const edge = innerHeight * 0.96;
      parts = parts.filter((el) => {
        if (el.getBoundingClientRect().top > edge) return true;
        arrive(el);
        io.unobserve(el);
        return false;
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0.01 });
    parts.forEach((el) => io.observe(el));
  } else {
    parts.forEach(arrive);
  }

  // Show the retail sample book before and after a confirmed clean.
  const hero = $('.hero');
  if (hero) {
    const controls = $$('.stage__controls button', hero);
    const captures = $$('.shot', hero);
    const caption = $('.stage__about', hero);
    controls.forEach((button, index) => button.addEventListener('click', () => {
      hero.classList.toggle('is-clean', index === 1);
      caption.textContent = button.dataset.caption;
      controls.forEach((item, n) => item.setAttribute('aria-pressed', String(n === index)));
      captures.forEach((item, n) => {
        item.classList.toggle('is-on', n === index);
        item.setAttribute('aria-hidden', String(n !== index));
      });
    }));
  }

  // Sentences with switches.
  for (const sw of $$('.switch')) {
    sw.addEventListener('click', () => {
      const on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(on));
      sw.closest('.say').classList.toggle('is-on', on);
    });
  }

  // Keep the current task in view while its instructions are being read.
  const show = $('.show');
  if (show) {
    const tabs = $$('.tab', show);
    const panes = $$('.pane', show);
    const pics = $$('.lens img', show);
    const choose = (i) => {
      tabs.forEach((t, n) => { t.setAttribute('aria-selected', String(n === i)); t.tabIndex = n === i ? 0 : -1; });
      panes.forEach((p, n) => p.classList.toggle('is-on', n === i));
      pics.forEach((p, n) => {
        p.classList.toggle('is-on', n === i);
        p.setAttribute('aria-hidden', String(n !== i));
      });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => choose(i));
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const n = (i + d + tabs.length) % tabs.length;
        choose(n);
        tabs[n].focus();
      });
    });
  }

  // The accordion of tinted panels: one open at a time.
  const acc = $('.acc');
  if (acc) {
    const panels = $$('.acc__panel', acc);
    const open = (p) => panels.forEach((q) => {
      const on = q === p;
      q.classList.toggle('is-open', on);
      $('button', q).setAttribute('aria-expanded', String(on));
    });
    panels.forEach((p) => $('button', p).addEventListener('click', () => open(p)));
  }

  // The price: two names, one figure.
  const price = $('.price');
  if (price) {
    const plans = $$('.plan', price);
    const offers = $$('.offer', price);
    const pick = (i) => {
      plans.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
      offers.forEach((o, n) => o.classList.toggle('is-on', n === i));
    };
    plans.forEach((b, i) => { b.addEventListener('click', () => pick(i)); b.addEventListener('focus', () => pick(i)); });
  }
})();
