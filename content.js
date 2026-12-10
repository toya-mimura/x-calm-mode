// 1) ホーム（タイムライン）を開いたら、拡張機能内の静かなページへ差し替える。
//    X はページ遷移なしで URL を書き換える（SPA）ため、URL の変化を監視する。
// 2) 左パネルのプロフィールリンクから、ログイン中のハンドル名を読み取って保存する。
//    静かなページの「リスト」「プロフィール」ボタンで使う。
(() => {
  const BLOCKED_PATHS = new Set(["/", "/home"]);
  const CALM_URL = chrome.runtime.getURL("calm.html");

  const checkPath = () => {
    if (BLOCKED_PATHS.has(location.pathname)) {
      location.replace(CALM_URL);
    }
  };

  checkPath();

  let lastPath = location.pathname;
  setInterval(() => {
    if (location.pathname !== lastPath) {
      lastPath = location.pathname;
      checkPath();
    }
  }, 300);

  window.addEventListener("popstate", checkPath);

  // --- ハンドル名の読み取り ---
  let savedHandle = null;

  const findHandle = () => {
    const link = document.querySelector('a[data-testid="AppTabBar_Profile_Link"]');
    if (!link) return null;
    const path = new URL(link.href).pathname; // 例: "/toya4tech"
    const handle = path.split("/")[1];
    return /^[A-Za-z0-9_]{1,15}$/.test(handle) ? handle : null;
  };

  const saveHandle = () => {
    const handle = findHandle();
    if (handle && handle !== savedHandle) {
      savedHandle = handle;
      chrome.storage.local.set({ handle });
    }
  };

  const observer = new MutationObserver(saveHandle);
  const start = () => {
    saveHandle();
    observer.observe(document.body, { childList: true, subtree: true });
  };

  if (document.body) {
    start();
  } else {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  }
})();
