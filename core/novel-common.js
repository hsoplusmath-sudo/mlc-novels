// 絵馬の数を数える
function updateEmaCount(requiredEmaIds) {
    const ids = [...new Set(requiredEmaIds || [])];
    storyCounters.emaCount = ids.filter(id => MLProgress.has(id)).length;
    storyCounters.emaRequired = ids.length;
    storyCounters.emaComplete = storyCounters.emaCount >= ids.length ? 1 : 0;
    console.log("⛩️ [Ema Count]", storyCounters.emaCount, "/", ids.length);
    return storyCounters.emaCount;
}

// IDを発行する
function completeStep(stepId) {
    if (!stepId) return;
    MLProgress.save(stepId);
    updateEmaCount(window.storyFlow?.[currentChapter]?.requiredEma);
}

// ポップアップ内のボタン
document.addEventListener("click", function (e) {
    const btn = e.target.closest(".complete-step-btn");
    if (!btn) return;
    completeStep(btn.dataset.stepId || btn.dataset.completeId);
    closeCustomModal();
});

// 指定したIDを全部持っているか(文字列でも配列でも可)
function hasStepIds(ids) {
    return [].concat(ids).every(id => MLProgress.has(id));
}

// 選択肢の条件。false を返した選択肢は表示しない
//   showIf: 条件 / locked: true なら🔒で表示 / lockedText: 🔒のときの文章
function applyChoiceCondition(btn, ch) {
    if (!ch.showIf || checkStoryCondition(ch.showIf)) return true;
    if (!ch.locked) return false;

    btn.innerHTML = "🔒 " + (ch.lockedText || ch.text);
    btn.disabled = true;
    btn.style.opacity = "0.55";
    btn.style.cursor = "not-allowed";
    return true;
}


// トップ画面のキャラ：data-chara-id のidで CHARACTER_MASTER から引いて表示
document.addEventListener("novel-engine-ready", function () {
    const img = document.getElementById("top-chara-img");
    if (!img) return;

    const id = img.dataset.charaId;
    const chara = (window.CHARACTER_MASTER || []).find(c => c.id === id);
    if (!chara) {
        console.warn(`⚠️ トップ用キャラID "${id}" が CHARACTER_MASTER に見つかりません。`);
        return;
    }

    img.src = chara.src;
    img.alt = chara.alt || "";
    img.style.display = "block";
});


/* ===== 追加: クレジットボタン(novel-common.js の末尾に貼り付け) =====
 * config の各素材に credit を足すと、そのゲームで使う素材だけが並びます。
 *   credit: { text: "素材名 / 作者名", url: "https://..." }
 *   credit: false   … 表記が不要な素材(警告を出さない)
 * config にない素材(CSSの背景など)は、scenario.js に次のように書きます。
 *   window.ML_EXTRA_CREDITS = [{ text: "...", url: "..." }];
 */
(function () {
    "use strict";

    function esc(s) {
        return String(s).replace(/[&<>"']/g, c => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        }[c]));
    }

    // シナリオ全体から、使っている素材IDを集める
    function collectIds() {
        const used = { bg: new Set(), chara: new Set(), bgm: new Set(), popup: new Set() };

        (function walk(node) {
            if (!node || typeof node !== "object") return;
            if (node.bg) used.bg.add(node.bg);
            if (node.bgm && node.bgm !== "fadeout") used.bgm.add(node.bgm);
            if (node.showImgId) used.chara.add(node.showImgId);
            if (node.popupImg) used.popup.add(node.popupImg);
            Object.values(node).forEach(walk);
        })(window.storyFlow);

        const top = document.getElementById("top-chara-img");
        if (top && top.dataset.charaId) used.chara.add(top.dataset.charaId);
        return used;
    }

    function buildHtml() {
        const used = collectIds();
        const groups = [
            ["背景", window.BG_MASTER, used.bg],
            ["キャラクター", window.CHARACTER_MASTER, used.chara],
            ["BGM", window.BGM_MASTER, used.bgm],
            ["画像", window.POPUP_MASTER, used.popup]
        ];
        const missing = [];

        function section(title, credits) {
            const seen = new Set();
            const rows = credits.map(c => {
                const link = /^https?:\/\//.test(c.url || "");
                return link
                    ? `<li><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.text)}</a></li>`
                    : `<li>${esc(c.text)}</li>`;
            }).filter(row => !seen.has(row) && seen.add(row));
            return rows.length ? `<h3>${esc(title)}</h3><ul>${rows.join("")}</ul>` : "";
        }

        let html = groups.map(([title, master, ids]) => {
            const credits = [];
            ids.forEach(id => {
                const item = (master || []).find(m => m.id === id);
                if (item && item.credit) credits.push(item.credit);
                else if (!item || item.credit !== false) missing.push(id);
            });
            return section(title, credits);
        }).join("");

        html += section("その他", window.ML_EXTRA_CREDITS || []);

        if (missing.length) {
            console.warn("⚠️ credit が未設定の素材:", missing);
        }
        const terms =
            "<h3>ご利用にあたって</h3>" +
            "<p>このゲームの音楽・画像などの素材を抽出し、ゲーム以外の用途で使うこと、" +
            "複製・再配布することを禁止します。ゲームを利用する方は、この内容を守ってください。</p>";
        return terms + (html || "<p>クレジットは準備中です。</p>");
    }

    document.addEventListener("novel-engine-ready", function () {
        const selector = document.getElementById("stage-selector");
        if (!selector || selector.querySelector(".top-credit-btn")) return;

        const style = document.createElement("style");
        style.textContent =
            ".top-credit-btn{position:absolute;right:16px;bottom:16px;z-index:5;" +
            "border:1px solid rgba(255,255,255,.7);border-radius:6px;padding:6px 14px;" +
            "background:rgba(0,0,0,.55);color:#fff;font-size:16px;cursor:pointer}" +
            "@media (orientation: portrait){.top-credit-btn{top:70px;bottom:auto;font-size:20px;padding:6px 14px}}";
        document.head.appendChild(style);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "top-credit-btn";
        btn.textContent = "規約・クレジット";
        btn.addEventListener("click", function () {
            window.ML_POPUPS = window.ML_POPUPS || {};
            window.ML_POPUPS.credits = {
                title: "規約・クレジット",
                blocks: [{ type: "html", html: buildHtml() }]
            };
            window.openCustomModal("credits");
        });
        selector.appendChild(btn);
    });
})();