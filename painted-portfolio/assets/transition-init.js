// Run before the stylesheet so an arriving page never flashes through its reveal.
(() => {
  const root = document.documentElement;
  try {
    const key = 'shivtej:page-transition';
    const value = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    const arrival = value && JSON.parse(value);
    if (arrival && arrival.path === location.pathname + location.search &&
        Date.now() - arrival.at >= 0 && Date.now() - arrival.at < 15000 &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('page-entering');
      // If the deferred interaction script cannot load, keep the page usable.
      setTimeout(() => root.classList.remove('page-entering', 'page-revealing'), 1600);
    }
  } catch {
    // Storage restrictions must never block normal navigation.
  }
})();
