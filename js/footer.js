/* Mobile footer accordion; keep every section visible on larger screens. */
(() => {
  const footer = document.querySelector('.footer');
  if (!footer) return;

  const mobile = window.matchMedia('(max-width: 768px)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sections = Array.from(footer.querySelectorAll('.footer-top > div:not(.footer-brand)'))
    .map((column, index) => {
      const heading = column.querySelector('.footer-column-title');
      if (!heading) return null;

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'footer-toggle';

      const icon = document.createElement('span');
      icon.className = 'footer-toggle-icon';
      icon.setAttribute('aria-hidden', 'true');
      button.append(heading.textContent.trim(), icon);

      const panel = document.createElement('div');
      panel.className = 'footer-panel';
      panel.id = `footer-panel-${index + 1}`;
      button.setAttribute('aria-controls', panel.id);

      const content = document.createElement('div');
      content.className = 'footer-panel-content';
      while (heading.nextSibling) content.append(heading.nextSibling);
      panel.append(content);
      heading.replaceChildren(button);
      column.classList.add('footer-column');
      column.append(panel);

      return { button, panel };
    })
    .filter(Boolean);

  const setExpanded = (section, expanded, animate = false) => {
    const { button, panel } = section;
    const wasExpanded = button.getAttribute('aria-expanded') === 'true';
    if (animate && wasExpanded === expanded) return;

    const startHeight = panel.hidden ? 0 : panel.getBoundingClientRect().height;
    const startOpacity = panel.hidden ? 0 : Number(getComputedStyle(panel).opacity);
    section.animation?.cancel();
    section.animation = null;

    button.setAttribute('aria-expanded', String(expanded));
    panel.setAttribute('aria-hidden', String(!expanded));
    panel.inert = !expanded;

    if (!animate || reduceMotion.matches || typeof panel.animate !== 'function') {
      panel.hidden = !expanded;
      return;
    }

    panel.hidden = false;
    const animation = panel.animate([
      { height: `${startHeight}px`, opacity: startOpacity },
      { height: `${expanded ? panel.scrollHeight : 0}px`, opacity: expanded ? 1 : 0 }
    ], {
      duration: 420,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards'
    });

    section.animation = animation;
    animation.onfinish = () => {
      panel.hidden = !expanded;
      section.animation = null;
      animation.cancel();
    };
  };

  const syncLayout = () => {
    sections.forEach(section => {
      section.button.disabled = !mobile.matches;
      setExpanded(section, !mobile.matches);
    });
  };

  sections.forEach(section => {
    section.button.addEventListener('click', () => {
      if (!mobile.matches) return;

      const expand = section.button.getAttribute('aria-expanded') !== 'true';
      sections.forEach(other => setExpanded(other, other === section && expand, true));
    });
  });

  mobile.addEventListener('change', syncLayout);
  syncLayout();
  footer.classList.add('footer-accordion-ready');
})();
