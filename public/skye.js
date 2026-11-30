(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const sections = [...document.querySelectorAll('.scroll-story, .chapter')];
  const snow = document.createElement('div');
  snow.className = 'skye-snow';
  snow.setAttribute('aria-hidden', 'true');
  snow.innerHTML = '<span class="skye-cloud"></span><span class="skye-cloud"></span>';
  const clouds = [...snow.children];

  const flakes = Array.from({length: 22}, (_, index) => {
    const flake = document.createElement('i');
    flake.className = 'skye-flake';
    flake.style.left = (5 + index * 23 % 90) + '%';
    flake.style.top = (5 + index * 17 % 90) + '%';
    flake.style.width = flake.style.height = (2 + index % 4) + 'px';
    snow.append(flake);
    return flake;
  });
  document.body.append(snow);

  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => value * value * (3 - 2 * value);
  let frame;
  function draw() {
    frame = undefined;
    // Use the next visible section to drive one viewport-wide reveal.
    const position = sections.map(section => section.getBoundingClientRect().top / innerHeight)
      .find(top => top > .12 && top < 1.15);
    snow.hidden = position === undefined;
    if (snow.hidden) return;

    const rise = ease(clamp((1.15 - position) / .25));
    const entryOffset = (1 - rise) * 100;
    const drift = ease(clamp((.9 - position) / .78));
    clouds.forEach((cloud, index) => {
      const direction = index ? 1 : -1;
      cloud.style.transform = `translate(${direction * drift * 105}%, calc(${entryOffset}vh - ${drift * 32}%))`;
      cloud.style.opacity = 1 - drift * drift;
    });
    flakes.forEach((flake, index) => {
      const direction = index % 2 ? 1 : -1;
      flake.style.transform = `translate(${direction * drift * (35 + index * 11)}px, calc(${entryOffset}vh - ${drift * (20 + index * 4)}px))`;
      flake.style.opacity = 1 - drift;
    });
  }
  function scheduleDraw() {
    if (frame === undefined) frame = requestAnimationFrame(draw);
  }
  addEventListener('scroll', scheduleDraw, {passive: true});
  addEventListener('resize', scheduleDraw);
  draw();
})();
