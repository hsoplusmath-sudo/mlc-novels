(function () {
    "use strict";

    const loaderScript = document.currentScript;
    if (!loaderScript || !loaderScript.src) {
        console.error("common-loader.js の場所を取得できません。");
        return;
    }

    const coreUrl = new URL("./", loaderScript.src);
    const siteRoot = new URL("../", coreUrl); // サイトのルートディレクトリ

    // 表示領域が縦長ならモバイル版(3:4)、横長ならPC版(16:9)
    const portraitQuery = window.matchMedia("(orientation: portrait)");

    function checkIsMobile() {
        return portraitQuery.matches;
    }

    const isMobile = checkIsMobile();

    // 共通の基本スタイル(各ゲームのHTMLに書かなくてよい)
    const baseStyle = document.createElement("style");
    baseStyle.textContent = `
        html, body {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background: #000;
        }
        .masulesson-proportion-box {
            margin: 0 !important;
            top: 0 !important;
            left: 0 !important;
        }
    `;
    document.head.appendChild(baseStyle);


    function loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = () => resolve();
            script.onerror = () => reject(new Error("JS読み込み失敗: " + src));
            document.head.appendChild(script);
        });
    }

    function loadCSS(href) {
        return new Promise((resolve, reject) => {
            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = href;
            link.onload = () => resolve();
            link.onerror = () => reject(new Error("CSS読み込み失敗: " + href));
            document.head.appendChild(link);
        });
    }

    async function init() {
        if (!document.getElementById("novel-bgm")) {
            const audio = document.createElement("audio");
            audio.id = "novel-bgm";
            audio.loop = true;
            audio.preload = "auto";
            document.body.appendChild(audio);
        }

        // CSS読み込み
        const cssFile = isMobile ? "novel-style-mobile.css" : "novel-style.css";
        await loadCSS(new URL(cssFile, coreUrl).href );

        // ① 設定ファイル (config/novel-config.js)
        await loadScript(new URL("config/novel-config.js", siteRoot).href);

        // ② ポップアップデータ群 (popup-data/ 配下のファイル)
        await loadScript(new URL("popup-data/jinsei.js", siteRoot).href);
        //  await loadScript(new URL("popup-data/others.js", siteRoot).href);

        // 絵馬の一覧を読み込み、ポップアップでも使えるようにする
        await loadScript(new URL("config/ema-config.js", siteRoot).href);
        window.POPUP_MASTER = (window.POPUP_MASTER || []).concat(window.EMA_MASTER || []);

        // assets/ へのパスを、ルート基準に補正する
        // 例: "../../assets/chara/a.webp" → "https://.../assets/chara/a.webp"
        function fixAssetPath(p) {
            if (typeof p !== "string") return p;
            const m = p.match(/^(?:\.\.?\/)+(assets\/.*)$/);
            return m ? new URL(m[1], siteRoot).href : p;
        }

        [
            window.CHARACTER_MASTER,
            window.BG_MASTER,
            window.BGM_MASTER,
            window.POPUP_MASTER
        ].forEach(list => {
            (list || []).forEach(item => {
                if (item && item.src) item.src = fixAssetPath(item.src);
            });
        });

        // 進行状況の保存・その他Idイベントの読み込み
        await loadScript(new URL("progress-sync.js", coreUrl).href);
        await loadScript(new URL("novel-common.js", coreUrl).href);


        // ③ ゲームエンジン
        const engineFile = isMobile ? "novel-engine-mobile.js" : "novel-engine.js";
        await loadScript(new URL(engineFile, coreUrl).href);

        // 背景・立ち絵・ポップアップ画像を先に読み込んでデコードしておく
        function preloadImages(list) {
            return Promise.all((list || []).map(item => new Promise(resolve => {
                const img = new Image();
                img.onload = () => {
                    // デコード完了まで待つ（対応ブラウザのみ）
                    if (img.decode) {
                        img.decode().then(resolve, resolve);
                    } else {
                        resolve();
                    }
                };
                img.onerror = () => resolve();
                img.src = item.src;
            })));
        }

        await Promise.all([
            preloadImages(window.BG_MASTER),
            preloadImages(window.CHARACTER_MASTER),
            preloadImages(window.POPUP_MASTER)
        ]);


        document.dispatchEvent(new Event("novel-engine-ready"));
    }

    init().catch(error => {
        console.error(error);
        alert("ゲームの共通ファイルを読み込めませんでした。");
    });

    // 向きが変わったとき、ステージ選択画面ならレイアウトを切り替える
    function isSelectorVisible() {
        const el = document.getElementById("stage-selector");
        return !el || getComputedStyle(el).display !== "none";
    }

    function onOrientationChange() {
        if (checkIsMobile() === isMobile) return;
        if (isSelectorVisible()) {
            location.reload();
        }
        // プレイ中はリロードしない（進行を守る）
    }

    if (portraitQuery.addEventListener) {
        portraitQuery.addEventListener("change", onOrientationChange);
    } else {
        portraitQuery.addListener(onOrientationChange); // 古いSafari用
    }

})();


/* ===== 追加: システムボタン(共通): オート送り / BGM / 全画面 ===== */
(function () {
  "use strict";

  // ボタンを増やすときは、この一覧に1つ追加して、下に setup 関数を書くだけ
  var SYSTEM_BUTTONS = [
    { id: "auto-advance-btn",      icon: "▶",  title: "オート送り",    setup: setupAuto },
    { id: "typewriter-btn",        icon: "あ", title: "1文字ずつ表示 オン/オフ", setup: setupTypewriter },
    { id: "bgm-toggle-btn",        icon: "🔊", title: "BGM オン/オフ", setup: setupBgm },
    { id: "fullscreen-toggle-btn", icon: "⛶",  title: "全画面表示",   setup: setupFullscreen }
  ];

    // ---------- オート送り ----------
  function setupAuto(btn) {
    var textEl = document.getElementById("dialogue-text");
    if (!textEl) {
      btn.style.display = "none";
      return;
    }

    // 速さの設定(ミリ秒): 待ち時間 = base + 文字数 × per、ただし max まで
    var SPEEDS = [
      null,                                          // 0: OFF
      { base: 1000, per: 40,  max: 5000,  icon: "⏩", title: "オート送り: 速い" },     // 1: 速い
      { base: 2500, per: 140, max: 20000, icon: "🐢", title: "オート送り: ゆっくり" }  // 2: ゆっくり
    ];

    var mode = 0;
    var timer = null;

    function isVisible(el) {
      return !!el && el.getClientRects().length > 0 &&
             getComputedStyle(el).display !== "none" &&
             getComputedStyle(el).visibility !== "hidden";
    }

    // 自動で進んでよい状態か
    function canAdvance() {
      var next = document.getElementById("next-scene-btn");
      // 選択肢の表示中は、エンジンがコントロールバーごと隠すので、ここで止まる
      if (!isVisible(next) || next.disabled) return false;
      if (isVisible(document.getElementById("choice-container"))) return false;
      // 解説ポップアップが開いている間は止める
      if (isVisible(document.getElementById("custom-modal-overlay"))) return false;
      // ポップアップを開くボタンがある場面は止める(止めたくなければ、この2行を消す)
      var trigger = document.getElementById("game-popup-trigger-container");
      if (trigger && trigger.style.display !== "none" && trigger.innerHTML.trim() !== "") return false;
      return true;
    }

    // 最後のシーン(行き先がない)かどうか
    function isLastScene() {
      try {
        if (typeof currentChapter === "undefined" || !window.storyFlow) return false;
        var chapter = window.storyFlow[currentChapter];
        var route = chapter && chapter[currentRoute];
        if (!route || novelIndex < route.length - 1) return false;
        var d = route[novelIndex];
        return !(d && (d.nextRoute || d.branch));
      } catch (e) {
        return false;
      }
    }

    // セリフの長さに応じた待ち時間(ミリ秒)
    function readingDelay() {
      var s = SPEEDS[mode];
      if (!s) return 0;
      var len = (textEl.textContent || "").length;
      return Math.min(s.base + len * s.per, s.max);
    }

    function render() {
      var s = SPEEDS[mode];
      btn.textContent = s ? s.icon : "▶";
      btn.classList.toggle("is-on", mode !== 0);
      btn.title = s ? s.title + "(押すと切り替え)" : "オート送り";
      btn.setAttribute("aria-pressed", mode !== 0 ? "true" : "false");
    }

    function setMode(m) {
      mode = m;
      render();
      if (mode === 0) clearTimeout(timer);
    }

    function schedule(delay) {
      clearTimeout(timer);
      if (mode === 0) return;
      timer = setTimeout(function () {
        if (mode === 0) return;

        // 選択肢・ポップアップなどで止まっている間は、状態を見守る
        if (!canAdvance()) {
          schedule(800);
          return;
        }

        var next = document.getElementById("next-scene-btn");

        // すでに「終了する」なら、押さずにオートをOFF(勝手にリロードしない)
        if (/終了する/.test(next.textContent)) {
          setMode(0);
          return;
        }

        next.click();

        // 今のクリックで「終了する」に変わったら、すぐOFF
        if (/終了する/.test(next.textContent)) {
          setMode(0);
          return;
        }

        // セリフが変わらないシーンでも止まらないよう、念のため次を予約する
        schedule(readingDelay());
      }, delay);
    }

    // セリフが変わるたびに、待ち時間を数え直す
    new MutationObserver(function () {
      schedule(readingDelay());
    }).observe(textEl, { childList: true, characterData: true, subtree: true });

    // OFF → 速い → ゆっくり → OFF
    btn.addEventListener("click", function () {
      setMode((mode + 1) % SPEEDS.length);
      if (mode !== 0) schedule(readingDelay());
    });

    render();
  }

  // ---------- 1文字ずつ表示（タイプライター） ----------
  function setupTypewriter(btn) {
    var textEl = document.getElementById("dialogue-text");
    if (!textEl) {
      btn.style.display = "none";
      return;
    }

    var STORAGE_KEY = "masulesson-typewriter-on";
    var OBS_OPTS = { childList: true, characterData: true, subtree: true };

    // 文末の ▼ マーク（表示が終わったときだけ出る）
    var st = document.createElement("style");
    st.textContent =
      "@keyframes twArrow{0%,100%{transform:translateY(0);opacity:1}50%{transform:translateY(5px);opacity:.45}}" +
      "#dialogue-text.tw-done::after{content:'▼';display:inline-block;margin-left:.4em;" +
      "font-size:.65em;color:#ff9e42;text-shadow:none;animation:twArrow 1s ease-in-out infinite;}";
    document.head.appendChild(st);

    function loadOn() {
      try { return localStorage.getItem(STORAGE_KEY) === "1"; } catch (e) { return false; }
    }
    function saveOn(v) {
      try { localStorage.setItem(STORAGE_KEY, v ? "1" : "0"); } catch (e) {}
    }

    var on = loadOn();
    var timer = null;
    var typing = false;
    var nodes = [];
    var chars = [];
    var ni = 0, ci = 0;

    // 自分でテキストを書き換えるときは、監視を止めて無限ループを防ぐ
    var obs = new MutationObserver(function () {
      if (on) start();
    });
    function quiet(fn) {
      obs.disconnect();
      try { fn(); } finally { obs.observe(textEl, OBS_OPTS); }
    }

    function collect() {
      var out = [];
      var w = document.createTreeWalker(textEl, NodeFilter.SHOW_TEXT, null);
      var n;
      while ((n = w.nextNode())) out.push(n);
      return out;
    }

    function start() {
      clearTimeout(timer);
      typing = false;
      textEl.classList.remove("tw-done");

      nodes = collect();
      chars = nodes.map(function (n) { return Array.from(n.nodeValue); });
      var total = chars.reduce(function (s, a) { return s + a.length; }, 0);
      if (!total) return;

      quiet(function () {
        nodes.forEach(function (n) { n.nodeValue = ""; });
      });
      ni = 0; ci = 0;
      typing = true;
      tick();
    }

    function tick() {
      while (ni < nodes.length && ci >= chars[ni].length) { ni++; ci = 0; }
      if (ni >= nodes.length) {
        typing = false;
        textEl.classList.add("tw-done");
        return;
      }
      var ch = chars[ni][ci];
      ci++;
      var shown = chars[ni].slice(0, ci).join("");
      var node = nodes[ni];
      quiet(function () { node.nodeValue = shown; });

      // 句読点では少し間を置く
      var delay = /[。！？!?…]/.test(ch) ? 260 :
                  /[、，,]/.test(ch)     ? 130 :
                  /\s/.test(ch)          ? 0   : 45;
      timer = setTimeout(tick, delay);
    }

    // 途中なら、残りを一気に表示する
    function finish() {
      if (!typing) return;
      clearTimeout(timer);
      typing = false;
      quiet(function () {
        nodes.forEach(function (n, i) { n.nodeValue = chars[i].join(""); });
      });
      textEl.classList.add("tw-done");
    }

    function render() {
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.title = on ? "1文字ずつ表示: オン(押すとオフ)" : "1文字ずつ表示: オフ";
    }

    btn.addEventListener("click", function () {
      on = !on;
      saveOn(on);
      render();
      if (on) {
        if ((textEl.textContent || "").trim()) textEl.classList.add("tw-done");
      } else {
        finish();
        clearTimeout(timer);
        typing = false;
        textEl.classList.remove("tw-done");
      }
    });

    // 表示の途中で「次へ」を押したら、進まずに全文を表示する
    document.addEventListener("click", function (e) {
      if (!typing) return;
      var t = e.target;
      if (t && t.closest && t.closest("#next-scene-btn")) {
        e.preventDefault();
        e.stopImmediatePropagation();
        finish();
      }
    }, true);

    // メッセージウィンドウをタップしても、全文を表示する
    var win = document.getElementById("game-message-window");
    if (win) win.addEventListener("click", finish);

    obs.observe(textEl, OBS_OPTS);
    render();
  }

  // ---------- BGM ----------
  function setupBgm(btn) {
    var bgm = document.getElementById("novel-bgm");
    var STORAGE_KEY = "masulesson-bgm-muted";

    if (!bgm) {
      btn.style.display = "none";
      return;
    }

    function loadMuted() {
      try { return localStorage.getItem(STORAGE_KEY) === "1"; } catch (e) { return false; }
    }
    function saveMuted(v) {
      try { localStorage.setItem(STORAGE_KEY, v ? "1" : "0"); } catch (e) {}
    }
    function render() {
      btn.textContent = bgm.muted ? "🔇" : "🔊";
      btn.setAttribute("aria-pressed", bgm.muted ? "true" : "false");
    }

    bgm.muted = loadMuted();
    render();

    btn.addEventListener("click", function () {
      bgm.muted = !bgm.muted;
      saveMuted(bgm.muted);
      render();
    });
    // 曲が切り替わっても、ミュート設定を維持する
    bgm.addEventListener("loadstart", function () {
      bgm.muted = loadMuted();
      render();
    });
  }

  // ---------- 全画面 ----------
  function setupFullscreen(btn) {
    var root = document.documentElement;

    // iPhoneのSafariなど、非対応の環境ではボタンを隠す
    if (!(root.requestFullscreen || root.webkitRequestFullscreen)) {
      btn.style.display = "none";
      return;
    }

    function isFullscreen() {
      return !!(document.fullscreenElement || document.webkitFullscreenElement);
    }
    function render() {
      btn.textContent = isFullscreen() ? "✕" : "⛶";
      btn.title = isFullscreen() ? "全画面を終了" : "全画面表示";
    }

    btn.addEventListener("click", function () {
      if (isFullscreen()) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else {
        var req = root.requestFullscreen || root.webkitRequestFullscreen;
        var p = req.call(root);
        if (p && p.catch) p.catch(function () {});
      }
    });
    document.addEventListener("fullscreenchange", render);
    document.addEventListener("webkitfullscreenchange", render);
    render();
  }

  // ---------- ボタンの作成 ----------
  function init() {
    if (document.getElementById("sys-btn-bar")) return; // 二重に作らない

    var style = document.createElement("style");
    style.textContent =
      ".sys-btn-bar{position:fixed;top:8px;right:60px;z-index:99999;display:flex;gap:6px;}" +
      ".sys-btn{width:36px;height:36px;border:none;border-radius:50%;background:rgba(0,0,0,0.45);" +
      "color:#fff;font-size:18px;line-height:36px;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;}" +
      ".sys-btn:hover{background:rgba(0,0,0,0.65);}" +
      ".sys-btn:active{transform:scale(0.94);}" +
      ".sys-btn.is-on{background:rgba(230,120,0,0.85);}"+
      "@media (orientation: portrait){" +
      ".sys-btn-bar{top:8px;right:60px;gap:8px;}" +
      ".sys-btn{width:44px;height:44px;font-size:22px;line-height:44px;background:rgba(0,0,0,0.55);}" +
      "}";
    document.head.appendChild(style);

    var bar = document.createElement("div");
    bar.id = "sys-btn-bar";
    bar.className = "sys-btn-bar";

    SYSTEM_BUTTONS.forEach(function (def) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = def.id;
      btn.className = "sys-btn";
      btn.title = def.title;
      btn.setAttribute("aria-label", def.title);
      btn.textContent = def.icon;
      bar.appendChild(btn);
      def.setup(btn);
    });

    document.body.appendChild(bar);
  }

  if (document.readyState === "complete" || document.readyState === "interactive") {
    init();
  } else {
    window.addEventListener("DOMContentLoaded", init);
  }
})();