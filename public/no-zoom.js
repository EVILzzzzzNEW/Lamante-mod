(() => {
  const prevent = (event) => {
    event.preventDefault();
  };

  document.addEventListener('gesturestart', prevent, { passive: false });
  document.addEventListener('gesturechange', prevent, { passive: false });
  document.addEventListener('gestureend', prevent, { passive: false });
  document.addEventListener('dblclick', prevent, { passive: false });

  document.addEventListener(
    'touchmove',
    (event) => {
      if (typeof event.scale === 'number' && event.scale !== 1) {
        event.preventDefault();
      }
    },
    { passive: false },
  );

  let lastTouchEnd = 0;
  document.addEventListener(
    'touchend',
    (event) => {
      const now = Date.now();
      const target = event.target;
      const isInteractive =
        target instanceof Element &&
        Boolean(target.closest('button, a, input, select, textarea, label'));

      if (!isInteractive && event.touches.length === 0 && now - lastTouchEnd <= 350) {
        event.preventDefault();
      }
      lastTouchEnd = now;
    },
    { passive: false },
  );
})();
