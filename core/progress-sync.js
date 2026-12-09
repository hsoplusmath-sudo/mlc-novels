(function () {
  "use strict";
  if (window.MLProgress) return;

  // このJSの配信元(GitHub Pages)
  var GAME_ORIGIN = new URL(document.currentScript.src).origin;
  var embedded = window.parent !== window;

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

  // IDに応じて表示・非表示を切り替える
  function apply() {
    document.querySelectorAll(
      '[data-ml-show],[data-ml-hide],[class*="ml-show-"],[class*="ml-hide-"]'
    ).forEach(function (el) {
      var show = el.dataset.mlShow;
      var hide = el.dataset.mlHide;
      el.classList.forEach(function (c) {
        if (c.indexOf("ml-show-") === 0) show = c.slice(8);
        if (c.indexOf("ml-hide-") === 0) hide = c.slice(8);
      });
      var visible = (!show || has(show)) && !(hide && has(hide));
      el.style.display = visible ? "" : "none";
      el.classList.toggle("ml-on", visible);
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