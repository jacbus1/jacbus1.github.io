'use strict';

const chinese = new URLSearchParams(location.search).get('lang') === 'zh';
const views = [...document.querySelectorAll('[data-view]')];
const language = document.getElementById('aml-language');

if (chinese) {
  document.documentElement.lang = 'zh-Hant';
  document.title = 'L2 AML 調查系統 · Jacky Huang';

  for (const element of document.querySelectorAll('[data-zh]')) {
    element.textContent = element.dataset.zh;
  }
  for (const element of document.querySelectorAll('[data-zh-aria]')) {
    element.setAttribute('aria-label', element.dataset.zhAria);
  }

  language.textContent = 'English';
  language.lang = 'en';
  language.hreflang = 'en';
  language.setAttribute('aria-label', 'English');

  document.getElementById('aml-back').href = 'index.html?lang=zh#work';
}

function showView() {
  const requested = location.hash.slice(1);
  const active = views.some(button => button.dataset.view === requested) ? requested : 'system';
  for (const button of views) {
    const shown = button.dataset.view === active;
    document.getElementById(button.dataset.view).hidden = !shown;
    button.setAttribute('aria-pressed', String(shown));
  }

  const destination = new URL(location.href);
  if (chinese) destination.searchParams.delete('lang');
  else destination.searchParams.set('lang', 'zh');
  language.href = destination.pathname + destination.search + destination.hash;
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

const caseRows = [...document.querySelectorAll('#dashboard tbody tr')];
const caseFilters = [...document.querySelectorAll('[data-filter]')];
const caseCount = document.getElementById('aml-case-count');

function showCases(filter) {
  let visible = 0;
  for (const row of caseRows) {
    row.hidden = filter !== 'all' && row.dataset.status !== filter;
    if (!row.hidden) visible++;
  }
  for (const button of caseFilters) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  caseCount.textContent = chinese ? `顯示 ${visible} 宗案件` : `${visible} ${visible === 1 ? 'case' : 'cases'} shown`;
}

for (const count of document.querySelectorAll('[data-count]')) {
  const status = count.dataset.count;
  count.textContent = caseRows.filter(row => status === 'all' || row.dataset.status === status).length;
}
for (const button of caseFilters) {
  button.addEventListener('click', () => showCases(button.dataset.filter));
}
showCases('all');
document.querySelector('.aml-dashboard-toolbar').hidden = false;
