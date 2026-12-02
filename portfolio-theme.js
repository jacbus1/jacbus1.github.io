(() => {
  const root = document.documentElement;
  const key = 'portfolio-palette';
  function apply(slate) {
    root.dataset.palette = slate ? 'slate' : 'black';
    document.querySelector('meta[name="theme-color"]').content = slate ? '#304052' : '#090a0c';
    document.getElementById('palette-toggle')?.setAttribute('aria-pressed', String(slate));
  }
  let slate = false;
  try { slate = localStorage.getItem(key) === 'slate'; } catch {}
  apply(slate);
  document.addEventListener('DOMContentLoaded', () => {
    apply(slate);
    document.getElementById('palette-toggle').addEventListener('click', () => {
      slate = !slate;
      apply(slate);
      try { localStorage.setItem(key, root.dataset.palette); } catch {}
    });
  });
})();
