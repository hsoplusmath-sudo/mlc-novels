
if (!window.storyFlow) {
  window.storyFlow = {};
}

// ポップアップ画像
window.POPUP_MASTER = [
  { id: "webcolor_black", src: "./imgs/webcolor-img_black.webp" },
  { id: "webcolor_light-black", src: "./imgs/webcolor-img_light-black.webp" },
  { id: "webcolor_brown", src: "./imgs/webcolor-img_brown.webp" },
  { id: "webcolor_orange", src: "./imgs/webcolor-img_orange.webp" },
  { id: "webcolor_purple", src: "./imgs/webcolor-img_purple.webp" }
];

window.storyFlow["web-color"] = {

  msg_welcome: [
    {
      name: "うさこ",
      text: "ねえ、ぶきようくん！ 今度の文化祭のホームページの画像、一緒に作らない？",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      bg: "class-room",
      bgm: "kaeru"
    },
    {
      name: "ぶきようくん",
      text: "えっ、ぼくも？ でも、デザインとか苦手だよ……。",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "大丈夫！ Canvaでつくろうよ！！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "",
      text: "数分後"
    },
    {
      name: "ぶきようくん",
      text: "テンプレートあるけど、いろいろ変えてたらぐちゃぐちゃになっちゃった",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "うーん……。背景はクリーム色にしたんだね。",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "right-chara"
    },
    {
      name: "ぶきようくん",
      text: "タイトルの色を黒にして、できあがり！",
      speaker: "bukiyou",
      popupImg: "webcolor_black",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "なかなかいい感じだね！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "うさこ",
      text: "でも、黒ってどんな黒にしたの？？",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "right-chara"
    },

    {
      name: "ぶきようくん",
      text: "どんな黒って、「真っ黒」だよ！！",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "真っ黒って「#000000」だよね。それ駄目なんだよ！",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara"
    },
    {
      name: "ぶきようくん",
      text: "なにそれ？",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "ぶきようくん",
      text: "で、なんで真っ黒ブラック駄目なの？！",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "HPの文字とか画像って、真っ黒だと目が疲れるから、少し柔らかい黒がいいんだって！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "ぶきようくん",
      text: "えっ？ 黒にも違いがあるの？",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "そりゃ、そうだよ！白だって、200色あるんだから！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "うさこ",
      text: "この真っ黒（#000000）をちょっと柔らかくして、、",
      speaker: "usako",
      popupImg: "webcolor_black",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "うさこ",
      text: "#333333 にしたよ！ほら、ちょっと印象が違うでしょ？",
      speaker: "usako",
      popupImg: "webcolor_light-black",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },

    {
      name: "ぶきようくん",
      text: "ほんとだ……。でも、どうして色をこんな記号で表しているんだろう？",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },

    // HEXカラーコードの仕組み
    {
      name: "うさこ",
      text: "わたし知ってるんだよ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "うさこ",
      text: "これはHEXカラーコードっていうんだよ。色を数字とアルファベットで表しているんだよ。",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "ぶきようくん",
      text: "例えば、#FF0000 は赤色なの？",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "そう！ 実はこの6桁は、2桁ずつに分かれているんだよ。",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "うさこ",
      text: "最初の2桁が赤、次の2桁が緑、最後の2桁が青。それぞれの色の強さを表しているんだって！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "ぶきようくん",
      text: "うーん……。じゃあ、00は弱くて、FFは強いってこと？",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "そうだよ！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "うさこ",
      text: "0から9, そしてAからFまで色が強くなっていくんだよ。",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "うさこ",
      text: "3つの色の強さを組み合わせて、いろんな色を作れるんだね！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "ぶきようくん",
      text: "へえ……。数字を変えるだけで、色が変わるんだね。",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },

    {
      name: "うさこ",
      text: "ちょっとタイトルを黒色以外に変えてみたくなった！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },

    // 色選びのチャレンジ
    {
      name: "うさこ",
      text: "背景はクリーム色。タイトルはどの色がいいかな？",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      choices: [
        { text: "#49352A", nextRoute: "result_brown" },
        { text: "#D98C10", nextRoute: "result_orange" },
        { text: "#4935A8", nextRoute: "result_purple" }
      ]
    }
  ],

  // A：ブラウン
  result_brown: [
      {
      name: "うさこ",
      text: "このタイトルを深いブラウンの#49352Aに変えてみるね！",
      speaker: "usako",
      popupImg: "webcolor_light-black",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "ぶきようくん",
      text: "おお！ 背景にもなじんで、落ち着いた感じがするよ。",
      speaker: "bukiyou",
      popupImg: "webcolor_brown",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "うん！ 温かみのあるポスターになりそう！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      nextRoute: "finish"
    }
  ],

  // B：オレンジ
  result_orange: [
      {
      name: "うさこ",
      text: "このタイトルをオレンジの#D98C10に変えてみるね！",
      speaker: "usako",
      popupImg: "webcolor_light-black",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },

    {
      name: "ぶきようくん",
      text: "わあ、明るい色だね！ でも、背景と少し近い色だから、文字が読みにくいところもあるかな……。",
      speaker: "bukiyou",
      popupImg: "webcolor_orange",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "ほんとだ！ 明るい色同士だと、文字が目立ちにくくなることもあるんだね。",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      nextRoute: "finish"
    }
  ],

  // C：パープル
  result_purple: [
      {
      name: "うさこ",
      text: "このタイトルを紫の#4935A8に変えてみるね！",
      speaker: "usako",
      popupImg: "webcolor_light-black",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "ぶきようくん",
      text: "おおっ！ 鮮やかな紫だ！ ずいぶん印象が違うね。",
      speaker: "bukiyou",
      popupImg: "webcolor_purple",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "うん！ ちょっと華やかな雰囲気になったね！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      nextRoute: "finish"
    }
  ],

  // エンディング
  finish: [
    {
      name: "うさこ",
      text: "面白いね！ 同じ背景でも、文字の色を変えるだけで雰囲気が変わるんだ！",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "right-chara"
    },
    {
      name: "ぶきようくん",
      text: "うん。色には正解が一つだけあるわけじゃないんだね。",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "そうそう！ どんな雰囲気にしたいか、どれくらい読みやすくしたいか。目的に合わせて選ぶことが大切なんだね！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "ぶきようくん",
      text: "ぼくにも、ちょっとデザインが分かった気がするよ。",
      speaker: "bukiyou",
      showImgId: "img-bukiyokun-hard",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "ふふっ。じゃあ、次はSNS用の画像を作ろうね！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      customAction: "returnToMenuScreen"
    }
  ]

};
