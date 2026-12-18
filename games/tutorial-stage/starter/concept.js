if (!window.storyFlow) { window.storyFlow = {}; }

window.storyFlow["concept"] = {

  concept_start: [
    {
      name: "",
      text: "この物語は「うさこ」が自分に満足する人生を歩む道筋を「横からそっと見守る」ゲームです。",
      speaker: "none",
      showImgId: "none",
      bg: "nohara",
      nextRoute: "concept_satisfaction"
    }
  ],

  concept_satisfaction: [
    {
      name: "",
      text: "満足する人生とは何でしょうか？",
      speaker: "none",
      showImgId: "none",
      bg: "night-sky",
    },
    {
      name: "",
      text: "楽しい、嬉しい、幸せだ、新鮮だ、充実している、豊かだ、いろんな満足があります。",
      speaker: "none",
      showImgId: "none"
    },
    {
      name: "",
      text: "その一つは「今ここにいる自分に感謝して、成長すること」であるかもしれません。",
      speaker: "none",
      showImgId: "none"
    },
    {
      name: "",
      text: "この物語は、あなたが『満足な人生』を歩むための「挑戦」を応援するゲームです！",
      speaker: "none",
      showImgId: "none"
    },
    {
      name: "",
      text: "うさこは、人生のさまざまな悩みや課題に苦しみます。",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "center-chara",
      bg: "school-rouka"
    },
    {
      name: "",
      text: "人との関係に、理不尽に苦しむことも多いです。",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "center-chara"
    },
    {
      name: "",
      text: "勉強や仕事に対して、力不足で葛藤することもあります。",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "center-chara",
      bg: "pc-office"
     },
    {
      name: "",
      text: "一人で誰にも相談できず、絶望するときもあります。",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "center-chara"
    },
    {
      name: "",
      text: "恋愛や趣味などのプライベートで悩むこともあります。",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "center-chara"
    },
    {
      name: "",
      text: "夢と現実の狭間で直感を頼りにして迷子になることもあります。",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "center-chara",
      nextRoute: "concept_encounters"
    },
    {
      name: "",
      text: "でも、人と一緒に悩みを解決したりします。",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "center-chara",
      bg: "sunny-sky",
    },
    {
      name: "",
      text: "偶然、すべて分かってくれるぴったりの「先生」と出会うこともあります。",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "center-chara"
    },
    {
      name: "",
      text: "自然の中で直観が冴え渡り、解決策が思い浮かぶこともあります。",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "center-chara"
    },
    {
      name: "",
      text: "特に、数字や数学、IT（パソコン）のことを学び、大きく成長します。",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "center-chara",
      nextRoute: "concept_life"
    },
    {
      name: "",
      text: "迷いながらも、あなたが日々頑張っているから、人生がガラッと変わることもあります。",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "center-chara"
    },
    {
      name: "",
      text: "運命の足音は、人生が変わったあとに、気づくこともあります。",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "center-chara"
    },
    {
      name: "",
      text: "あなたは、あなた自身が自分で決めた人生を歩みます。",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "center-chara"
    },
    {
      name: "",
      text: "このゲームで「うさこ」を通して、あなたが「あなたらしく」生きられる道を見つけてください。",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "center-chara",
      bg: "living-room",
      completeStepId: "concept",
      nextRoute: "concept_title"
    }
  ],

  concept_title: [
    {
      name: "",
      text: "自分の道に出会う物語",
      speaker: "none",
      showImgId: "none"
    },
    {
      name: "",
      text: "〜今を生きていたら、数学に呼ばれた。〜",
      speaker: "none",
      showImgId: "none"
    }
  ]
};