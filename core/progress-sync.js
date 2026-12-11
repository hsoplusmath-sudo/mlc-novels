(function () {
  "use strict";
  if (window.MLProgress) return;

  // このJSの配信元(GitHub Pages)
  var GAME_ORIGIN = new URL(document.currentScript.src).origin;
  var embedded = window.parent !== window;

  // ロック中の見た目と操作無効
  var style = document.createElement("style");
  style.textContent =
    ".ml-locked{filter:grayscale(1);opacity:.45;user-select:none;-webkit-user-select:none}" +
    ".ml-locked,.ml-locked *{pointer-events:none!important}";
  (document.head || document.documentElement).appendChild(style);

  function has(id) {
    try { return localStorage.getItem(id) === "completed"; }
    catch (e) { return false; }
  }

  function store(id) {
    try { localStorage.setItem(id, "completed"); }
    catch (e) { console.warn("進捗を保存できません:", id, e); }
    apply();
  }

  // 埋め込み元(WordPress)へ通知
  function send(id) {
    if (embedded) window.parent.postMessage({ type: "ml-progress", id: id }, "*");
  }

  function save(id) {
    if (!id) return;
    store(id);
    send(id);
    console.log("🏁 [Progress] 保存:", id);
  }

  // 保存済みのIDをまとめて通知
  function sendAll() {
    try { Object.keys(localStorage).filter(has).forEach(send); }
    catch (e) {}
  }

  // IDに応じて表示・非表示・ロックを切り替える
  function apply() {
    document.querySelectorAll(
      '[data-ml-show],[data-ml-hide],[data-ml-lock],[class*="ml-show-"],[class*="ml-hide-"],[class*="ml-lock-"]'
    ).forEach(function (el) {
      var show = el.dataset.mlShow;
      var hide = el.dataset.mlHide;
      var lock = el.dataset.mlLock;
      el.classList.forEach(function (c) {
        if (c.indexOf("ml-show-") === 0) show = c.slice(8);
        if (c.indexOf("ml-hide-") === 0) hide = c.slice(8);
        if (c.indexOf("ml-lock-") === 0) lock = c.slice(8);
      });
      var visible = (!show || has(show)) && !(hide && has(hide));
      var locked = !!lock && !has(lock);

      // 表示指定がある要素だけ display を変更する
      if (show || hide) el.style.display = visible ? "" : "none";

      // ロック: グレー表示にして、クリック・キー操作を無効化
      el.classList.toggle("ml-locked", locked);
      if (lock) el.toggleAttribute("inert", locked);

      el.classList.toggle("ml-on", visible && !locked);
    });
  }

  window.addEventListener("message", function (e) {
    var d = e.data;
    if (!d) return;
    // WordPress側: ゲームからの通知だけ受け取る
    if (d.type === "ml-progress" && e.origin === GAME_ORIGIN && typeof d.id === "string") {
      store(d.id);
    }
    // ゲーム側: 埋め込み元からの要求に答える
    if (d.type === "ml-request" && embedded && e.source === window.parent) {
      sendAll();
    }
  });

  function start() {
    apply();
    sendAll();
    // すでに読み込まれているゲームに、進捗を要求する
    document.querySelectorAll("iframe").forEach(function (f) {
      if (f.contentWindow) f.contentWindow.postMessage({ type: "ml-request" }, "*");
    });
  }

  window.MLProgress = { save: save, has: has, apply: apply };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
  window.addEventListener("storage", apply);
  window.addEventListener("pageshow", apply);
})();
