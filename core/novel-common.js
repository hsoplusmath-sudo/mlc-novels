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