// ==== 分岐テスト用（短縮版）====
// 開始: startSelectedStage('test_start', false, '', 'moon-test')
if (!window.storyFlow) { window.storyFlow = {}; }

window.storyFlow["moon-test"] = {

  // ① 普通の分岐（3つ）
  test_start: [
    {
      name: "うさこ",
      text: "月までの距離、どうやって調べる？",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      bg: "night-sky",
      choices: [
        { text: "直接測る",         nextRoute: "route_direct" },  // IDなし
        { text: "月を見ながら考える", nextRoute: "route_wisdom" }, // ID: test-wisdom
        { text: "だいたいで予想する", nextRoute: "route_guess" }   // ID: test-guess
      ]
    }
  ],

  route_direct: [
    {
      name: "ぶきようくん",
      text: "（直接測るルート）メジャーじゃ届かないよ！",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara",
      nextRoute: "hub"            // IDは発行しない
    }
  ],

  route_wisdom: [
    {
      name: "ヒーロー",
      text: "（角度ルート）2人で月を見て、角度を測ろう！",
      speaker: "hero",
      showImgId: "img-hero-happy",
      posClass: "center-chara",
      completeStepId: "test-wisdom",   // このシーンの「次へ」で保存
      nextRoute: "hub"
    }
  ],

  route_guess: [
    {
      name: "うさこ",
      text: "（予想ルート）んーと、3万キロくらい？",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      completeStepId: "test-guess",    // このシーンの「次へ」で保存
      nextRoute: "hub"
    }
  ],

  // ② 同じ選択肢画面（3つとも条件付き）
  hub: [
    {
      name: "ヒーロー",
      text: "さて、ここからはどうする？",
      speaker: "hero",
      showImgId: "img-hero-happy",
      posClass: "center-chara",
      choices: [
        // 隠す(A)：test-wisdom を持っていないと出ない
        { text: "角度の話をする",
          nextRoute: "end_a",
          showIf: { has: "test-wisdom" } },

        // 🔒(B)＋専用文言：2つとも持っていないと押せない
        { text: "2人で答え合わせをする",
          nextRoute: "end_b",
          showIf: { has: ["test-wisdom", "test-guess"] },
          locked: true,
          lockedText: "？？？（2つの道を通ると…）" },

        // 🔒(B)・文言そのまま：どちらか持っていれば押せる
        { text: "予想か角度、どちらかを経験した人の話",
          nextRoute: "end_c",
          showIf: { any: [ { has: "test-wisdom" }, { has: "test-guess" } ] },
          locked: true }
      ]
    }
  ],

  end_a: [ { name: "ヒーロー", text: "（end_a）角度の話ルートに来たよ", speaker: "hero", showImgId: "img-hero-happy", posClass: "center-chara" } ],
  end_b: [ { name: "ヒーロー", text: "（end_b）答え合わせルートに来たよ", speaker: "hero", showImgId: "img-hero-happy", posClass: "center-chara" } ],
  end_c: [ { name: "ヒーロー", text: "（end_c）どちらか経験した人のルートに来たよ", speaker: "hero", showImgId: "img-hero-happy", posClass: "center-chara" } ]
};