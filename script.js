// Experience and Projects share one spot on the page. Any link to a section
// (metric tiles, top tabs, buttons, or a shared URL) opens the right one.
(function () {
  const panels = ['work', 'projects'].map((id) => document.getElementById(id));
  const paths = document.querySelectorAll('.path');
  const highlightable = ['sentry', 'baseball', 'education', 'music'];

  function open(panel, chosen) {
    panels.forEach((p) => { p.hidden = p !== panel; });
    paths.forEach((a) => {
      const on = chosen && a.hash === '#' + panel.id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  function show(id) {
    const target = id && document.getElementById(id);
    if (!target) return;
    const panel = panels.find((p) => p.contains(target));
    if (panel) open(panel, true);
    document.querySelectorAll('.highlight').forEach((el) => el.classList.remove('highlight'));
    if (highlightable.includes(id)) target.classList.add('highlight');
  }

  open(panels[0], false);

  // Runs before the browser follows the link, so the section is visible to scroll to.
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (link) show(link.hash.slice(1));
  });

  // Back and forward buttons.
  window.addEventListener('hashchange', () => show(location.hash.slice(1)));

  // Arriving on a link such as index.html#projects.
  if (location.hash) {
    const id = location.hash.slice(1);
    show(id);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView();
  }
})();
