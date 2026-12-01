(() => {
  const headings = [...document.querySelectorAll('.legal-content h2[id]')];
  const links = [...document.querySelectorAll('.legal-contents a')];
  const mobileContents = document.querySelector('.legal-mobile-contents');
  if (!headings.length) return;

  headings.forEach(heading => { heading.tabIndex = -1; });
  mobileContents?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      document.getElementById(decodeURIComponent(link.hash.slice(1)))?.focus({ preventScroll: true });
      mobileContents.open = false;
    });
  });

  let frame = 0;
  let currentLink;
  function update() {
    frame = 0;
    let current = headings[0];
    for (const heading of headings) {
      if (heading.getBoundingClientRect().top <= 48) current = heading;
      else break;
    }
    if (scrollY > 0 && Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight) {
      current = headings.at(-1);
    }
    const nextLink = links.find(link => decodeURIComponent(link.hash.slice(1)) === current.id);
    if (nextLink === currentLink) return;
    currentLink?.removeAttribute('aria-current');
    nextLink?.setAttribute('aria-current', 'location');
    currentLink = nextLink;
  }
  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  update();
})();
