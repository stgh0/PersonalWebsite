(() => {
  const root = document.documentElement;
  const curtain = document.querySelector('.page-transition');
  const layers = curtain ? [...curtain.children] : [];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const storageKey = 'shivtej:page-transition';
  const ease = 'cubic-bezier(0.76, 0, 0.24, 1)';
  let busy = false;
  let animations = [];
  let recoveryTimer;

  function reset() {
    for (const animation of animations) animation.cancel();
    animations = [];
    busy = false;
    clearTimeout(recoveryTimer);
    root.classList.remove('page-entering', 'page-leaving', 'page-revealing');
    if (curtain) curtain.dataset.phase = 'idle';
  }

  function slide(from, to, duration, reverseStagger = false) {
    animations = layers.map((layer, index) => layer.animate(
      [{ transform: from }, { transform: to }],
      { duration, delay: (reverseStagger ? 2 - index : index) * 45,
        easing: ease, fill: 'both' }
    ));
    return Promise.allSettled(animations.map(animation => animation.finished));
  }

  async function reveal() {
    if (!curtain || reducedMotion.matches || !layers[0]?.animate) {
      reset();
      return;
    }
    busy = true;
    try {
      const artwork = document.querySelector('.page-art img');
      if (artwork && !artwork.complete && artwork.decode) {
        await Promise.race([
          artwork.decode().catch(() => {}),
          new Promise(resolve => setTimeout(resolve, 140))
        ]);
      }
      if (reducedMotion.matches) { reset(); return; }
      root.classList.add('page-revealing');
      curtain.dataset.phase = 'reveal';
      const finished = slide('translateX(0%)', 'translateX(-105%)', 390, true);
      root.classList.remove('page-entering');
      await finished;
    } finally {
      reset();
    }
  }

  if (root.classList.contains('page-entering')) {
    reveal().catch(reset);
  }

  document.addEventListener('click', async event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!anchor || anchor.hasAttribute('download') ||
        (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('data-no-transition')) return;
    const destination = new URL(anchor.href, location.href);
    if (!['http:', 'https:'].includes(destination.protocol) ||
        destination.origin !== location.origin ||
        /\.[a-z0-9]+$/i.test(destination.pathname) ||
        (destination.pathname === location.pathname && destination.search === location.search)) return;
    if (!curtain || reducedMotion.matches || !layers[0]?.animate) return;

    event.preventDefault();
    if (busy) return;
    busy = true;
    document.querySelector('.site-nav')?.setAttribute('data-open', 'false');
    document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
    root.classList.add('page-leaving');
    curtain.dataset.phase = 'cover';
    try {
      await Promise.race([
        slide('translateX(105%)', 'translateX(0%)', 270),
        new Promise(resolve => setTimeout(resolve, 650))
      ]);
      try {
        sessionStorage.setItem(storageKey, JSON.stringify({
          path: destination.pathname + destination.search, at: Date.now()
        }));
      } catch { /* A blocked storage API still permits ordinary navigation. */ }
      location.assign(destination.href);
      // Recover if navigation is cancelled or the next document never arrives.
      recoveryTimer = setTimeout(reset, 2500);
    } catch {
      reset();
      location.assign(destination.href);
    }
  });

  window.addEventListener('pageshow', event => {
    if (event.persisted) reset();
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) for (const animation of animations) animation.cancel();
  });
})();
