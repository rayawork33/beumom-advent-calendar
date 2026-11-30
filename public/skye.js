(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const scenes = [...document.querySelectorAll('.story-sticky, .chapter')].map(section => {
    const snow = document.createElement('div');
    snow.className = 'skye-snow';
    snow.setAttribute('aria-hidden', 'true');
    snow.innerHTML = '<span class="skye-cloud"></span><span class="skye-cloud"></span>';

    const flakes = Array.from({length: 16}, (_, index) => {
      const flake = document.createElement('i');
      flake.className = 'skye-flake';
      flake.style.left = (7 + index * 23 % 88) + '%';
      flake.style.top = (9 + index * 17 % 77) + '%';
      flake.style.width = flake.style.height = (2 + index % 4) + 'px';
      snow.append(flake);
      return flake;
    });
    section.append(snow);
    return {section, snow, clouds: [...snow.querySelectorAll('.skye-cloud')], flakes};
  });

  let frame;
  function draw() {
    frame = undefined;
    const viewport = innerHeight;
    for (const {section, snow, clouds, flakes} of scenes) {
      const {top} = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (viewport * .92 - top) / (viewport * .75)));
      snow.style.visibility = progress === 1 ? 'hidden' : 'visible';
      if (progress === 1 || top > viewport) continue;

      const drift = progress * progress * (3 - 2 * progress);
      clouds.forEach((cloud, index) => {
        cloud.style.transform = `translate(${(index ? 1 : -1) * drift * 115}%, ${-drift * 28}%)`;
        cloud.style.opacity = 1 - drift * drift;
      });
      flakes.forEach((flake, index) => {
        flake.style.transform = `translate(${(index % 2 ? 1 : -1) * drift * (30 + index * 12)}px, ${-drift * (20 + index * 4)}px)`;
        flake.style.opacity = 1 - drift;
      });
    }
  }
  function scheduleDraw() {
    if (frame === undefined) frame = requestAnimationFrame(draw);
  }
  addEventListener('scroll', scheduleDraw, {passive: true});
  addEventListener('resize', scheduleDraw);
  draw();
})();
