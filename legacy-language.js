// Preserve bookmarks from the former query-based Chinese edition.
const legacyUrl = new URL(location.href);
if (legacyUrl.searchParams.get('lang') === 'zh') {
  legacyUrl.searchParams.delete('lang');
  legacyUrl.pathname = '/zh' + legacyUrl.pathname;
  location.replace(legacyUrl.href);
}
