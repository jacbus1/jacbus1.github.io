'use strict';

const chinese = document.documentElement.lang==='zh-Hant';
const views = [...document.querySelectorAll('[data-view]')];


if (chinese) {
  document.documentElement.lang = 'zh-Hant';
  document.title = 'AML 調查及 STR 申報系統 · Jacky Huang';

  for (const element of document.querySelectorAll('[data-zh]')) {
    element.textContent = element.dataset.zh;
  }
  for (const element of document.querySelectorAll('[data-zh-aria]')) {
    element.setAttribute('aria-label', element.dataset.zhAria);
  }
  for (const image of document.querySelectorAll('[data-zh-alt]')) {
    image.alt = image.dataset.zhAlt;
  }







}

function showView() {
  const requested = location.hash.slice(1);
  if (requested === 'dashboard') {
    location.replace('aml-dashboard.html' + location.search);
    return;
  }
  const active = views.some(button => button.dataset.view === requested) ? requested : 'system';
  for (const button of views) {
    const shown = button.dataset.view === active;
    document.getElementById(button.dataset.view).hidden = !shown;
    button.setAttribute('aria-pressed', String(shown));
  }

  const destination = new URL(location.href);
  if (chinese) destination.searchParams.delete('lang');
  else destination.searchParams.set('lang', 'zh');

}

for (const button of views) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    history.replaceState(null, '', '#' + button.dataset.view);
    showView();
  });
}
window.addEventListener('hashchange', showView);
showView();
document.querySelector('.aml-views').hidden = false;
