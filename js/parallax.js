(() => {
  const section = document.querySelector('.gold__series');
  if (!section) return;

  const title = section.querySelector('.gold__title');
  const field = section.querySelector('.gold__field');
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const clamp = value => Math.max(0, Math.min(1, value));

  function update() {
    const viewport = window.innerHeight;
    const titleBox = title.getBoundingClientRect();
    const { bottom, height } = field.getBoundingClientRect();
    if (!viewport || !height) return;

    // Семечко проходит через макетную позицию и продолжает движение над заголовком.
    const progress = clamp((viewport - titleBox.top) / Math.min(540, viewport));
    const seed = titleBox.bottom <= 0 ? 0 : 1.6 - 2.25 * progress;
    // Небо отстаёт от прокрутки, подсолнухи обгоняют её на переднем плане.
    // Когда поле видно целиком, все смещения равны нулю.
    const remaining = clamp((bottom - viewport) / height);
    const sky = 1 - (1 - remaining) ** 3;
    title.style.setProperty('--seed-offset', seed);
    field.style.setProperty('--sky-offset', sky);
    field.style.setProperty('--name-offset', remaining);
    field.style.setProperty('--flowers-offset', clamp(remaining / 0.65));
  }

  function configure() {
    if (motion.matches) {
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      window.addEventListener('pageshow', update);
      update();
    } else {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('pageshow', update);
    }
  }

  motion.addEventListener('change', configure);
  configure();
  document.fonts.ready.then(update);
})();
