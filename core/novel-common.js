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