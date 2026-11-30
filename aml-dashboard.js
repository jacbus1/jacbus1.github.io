'use strict';

const chinese = new URLSearchParams(location.search).get('lang') === 'zh';
const language = document.getElementById('aml-language');

if (chinese) {
  document.documentElement.lang = 'zh-Hant';
  document.title = '案件儀表板 · Jacky Huang';

  for (const element of document.querySelectorAll('[data-zh]')) {
    element.textContent = element.dataset.zh;
  }
  for (const element of document.querySelectorAll('[data-zh-aria]')) {
    element.setAttribute('aria-label', element.dataset.zhAria);
  }

  language.href = 'aml-dashboard.html';
  language.textContent = 'English';
  language.lang = 'en';
  language.hreflang = 'en';
  language.setAttribute('aria-label', 'English');

  document.getElementById('aml-back').href = './?lang=zh#work';
}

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
document.querySelector('.aml-dashboard-metrics').hidden = false;
