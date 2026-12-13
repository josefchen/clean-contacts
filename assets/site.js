// Without JavaScript the four sample screens and captions appear in reading order.
(() => {
  const tabs = Array.from(document.querySelectorAll('.tab'));
  const panes = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const choose = index => tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    panes[i].setAttribute('aria-hidden', String(i !== index));
  });
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => choose(i));
    tab.addEventListener('keydown', event => {
      const next = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      choose(next);
      tabs[next].focus();
    });
  });
  choose(0);
  document.documentElement.classList.add('js');

  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    }
  });
  for (const part of document.querySelectorAll('[data-in]')) observer.observe(part);
})();
