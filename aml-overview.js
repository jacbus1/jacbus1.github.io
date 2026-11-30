'use strict';

const current = new URL(location.href);
const chinese = current.searchParams.get('lang') === 'zh';

if (chinese) {
  document.documentElement.lang = 'zh-Hant';
  document.title = '法幣及加密資產 AML 總覽 · Jacky Huang';

  for (const element of document.querySelectorAll('[data-zh]')) {
    element.textContent = element.dataset.zh;
  }
  for (const element of document.querySelectorAll('[data-zh-aria]')) {
    element.setAttribute('aria-label', element.dataset.zhAria);
  }

  const language = document.getElementById('aml-language');
  current.searchParams.delete('lang');
  language.href = current.pathname + current.search + current.hash;
  language.textContent = 'English';
  language.lang = 'en';
  language.hreflang = 'en';
  language.setAttribute('aria-label', 'English');

  document.getElementById('aml-back').href = 'index.html?lang=zh#work';
  document.getElementById('aml-demo-link').href = 'index.html?lang=zh#aml-demo';
}
