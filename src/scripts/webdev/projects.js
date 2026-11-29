// Clients stack in normal scrolling: each stays pinned while the next slides over it.
export function initProjects(root, reducedMotion) {
  const stage = document.querySelector('[data-client-stage]');
  if (!stage) return null;
  const panels = [...stage.querySelectorAll('[data-client-panel]')];
  const desktop = matchMedia('(min-width: 1001px) and (min-height: 640px)');
  const compact = matchMedia('(max-width: 1000px)');
  const picker = stage.querySelector('.client-picker');
  const choices = [...picker.querySelectorAll('a')];
  const header = document.querySelector('.nav-inner');
  let enabled = false;
  let selected = -1;
  function headerHeight() { return header.offsetHeight + 1; }
  // Use normal-flow heights: a pinned panel's bounding box has already moved.
  function mobilePosition(index) {
    const start = window.scrollY + stage.getBoundingClientRect().top - headerHeight();
    return panels.slice(0, index).reduce((top, panel) => top + panel.offsetHeight, start);
  }
  function updateChoice() {
    if (!compact.matches) return;
    let index = 0;
    const readingLine = window.scrollY + Math.min(120, window.innerHeight * .15);
    while (index + 1 < panels.length && readingLine >= mobilePosition(index + 1)) index++;
    if (selected === index) return;
    selected = index;
    choices.forEach((choice, i) => {
      if (i === index) choice.setAttribute('aria-current', 'location');
      else choice.removeAttribute('aria-current');
    });
  }
  const sizes = new ResizeObserver(entries => {
    for (const entry of entries) {
      entry.target.style.setProperty('--card-height', entry.target.offsetHeight + 'px');
    }
    updateChoice();
  });
  const offset = () => stage.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - root.clientTop;
  const position = index => offset() + index * panels[0].offsetHeight;
  function setup() {
    enabled = desktop.matches && !reducedMotion.matches;
    stage.classList.toggle('is-enhanced', enabled);
    stage.classList.toggle('is-mobile-stack', compact.matches && !reducedMotion.matches);
    sizes.disconnect();
    if (compact.matches) panels.forEach(panel => sizes.observe(panel));
    updateChoice();
  }
  function scrollToPanel(target) {
    const index = target === stage ? 0 : panels.indexOf(target.closest('[data-client-panel]'));
    if (index < 0) return false;
    if (compact.matches) {
      window.scrollTo({top: mobilePosition(index), behavior: reducedMotion.matches ? 'instant' : 'smooth'});
    } else if (enabled) {
      root.scrollTo({top: position(index), behavior: 'instant'});
    } else return false;
    panels[index].setAttribute('tabindex', '-1');
    panels[index].focus({preventScroll:true});
    return true;
  }
  // A stacked client stays under the next one, so keyboard focus has to bring it back out.
  stage.addEventListener('focusin', event => {
    if (!event.target.matches(':focus-visible')) return;
    const index = panels.indexOf(event.target.closest('[data-client-panel]'));
    if (index < 0 || event.target === panels[index]) return;
    if (compact.matches && index < selected) window.scrollTo({top: mobilePosition(index), behavior: 'instant'});
    if (enabled && root.scrollTop > position(index) + 1) root.scrollTo({top: position(index), behavior: 'smooth'});
  });
  window.addEventListener('scroll', updateChoice, {passive: true});
  compact.addEventListener('change', setup);
  desktop.addEventListener('change', setup);
  reducedMotion.addEventListener('change', setup);
  setup();
  const initial = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (initial) scrollToPanel(initial);
  return {scrollToPanel, stops: () => enabled ? [0, ...panels.map((_, index) => position(index))] : []};
}
