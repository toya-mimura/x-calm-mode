// ホーム（タイムライン）を開いたら、拡張機能内の静かなページへ差し替える。
// X はページ遷移なしで URL を書き換える（SPA）ため、URL の変化を監視する。
(() => {
  const BLOCKED_PATHS = new Set(["/", "/home"]);
  const CALM_URL = chrome.runtime.getURL("calm.html");

  const check = () => {
    if (BLOCKED_PATHS.has(location.pathname)) {
      location.replace(CALM_URL);
    }
  };

  check();

  let lastPath = location.pathname;
  setInterval(() => {
    if (location.pathname !== lastPath) {
      lastPath = location.pathname;
      check();
    }
  }, 300);

  window.addEventListener("popstate", check);
})();
