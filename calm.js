// 保存済みのハンドル名から「リスト」「プロフィール」ボタンを組み立てる。
// まだ読み取れていない場合は、ボタンを隠して案内を出す。
chrome.storage.local.get("handle", ({ handle }) => {
  const lists = document.getElementById("lists-link");
  const profile = document.getElementById("profile-link");
  const hint = document.getElementById("handle-hint");

  if (handle) {
    lists.href = `https://x.com/${handle}/lists`;
    profile.href = `https://x.com/${handle}`;
    lists.hidden = false;
    profile.hidden = false;
  } else {
    hint.hidden = false;
  }
});
