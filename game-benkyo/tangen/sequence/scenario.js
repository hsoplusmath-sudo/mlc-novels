/**
 * 数学的帰納法：3分ミニゲーム
 * 思想：分かっているものから、分からないものを確かめる。
 *       数字だけでは説明しきれないから、文字を使う。
 *
 * 構成：10→11（ウォームアップ）
 *       → 問題提示・つまずきの分岐
 *       → n=100は分かってる → n=101の左辺と右辺が一緒
 *       → 102／99→100を自分で選んで試す（100は特別じゃない）
 *       → 終わらない体験（ループ）→ 並べると数字だけ違う → □ → k
 *       → 10→11に戻る
 *       → n=1 → 自分の言葉で確認 → まとめ
 */

window.POPUP_MASTER = [
  { id: "induction_warm",          src: "./imgs/induction_warm.webp"},          // 1+…+10=55 / 1+…+11=？
  { id: "induction_problem",       src: "./imgs/induction_problem.webp"},       // 問題文：1+2+…+n = n(n+1)/2
  { id: "induction_lineup",        src: "./imgs/induction_lineup.webp"},        // n=100,101,102 の式を並べる（…と続く）
  { id: "induction_100",           src: "./imgs/induction_100.webp"},           // n=100：左辺 1+…+100=5050、右辺 100×101/2=5050 ✓「分かってる」
  { id: "induction_101_q",         src: "./imgs/induction_101_q.webp"},         // n=101：左辺 1+…+101=？ 右辺 101×102/2
  { id: "induction_101_a",         src: "./imgs/induction_101_a.webp"},         // 左辺 =(1+…+100)+101 = 100×101/2 + 101（1+…+100を「分かってる」で囲む）
  { id: "induction_101_b",         src: "./imgs/induction_101_b.webp"},         // =101/2×(100+2) = 101×102/2 ＝ 右辺 ✓
  { id: "induction_102",           src: "./imgs/induction_102.webp"},           // 1+…+102 =(1+…+101)+102 = 101×102/2+102 = 102×103/2 ✓
  { id: "induction_99",            src: "./imgs/induction_99.webp"},            // 1+…+100 =(1+…+99)+100 = 99×100/2+100 = 100×101/2 ✓
  { id: "induction_chain",         src: "./imgs/induction_chain.webp"},         // …→99→100→101→102→103→… 矢印がどこまでも続く
  { id: "induction_compare",       src: "./imgs/induction_compare.webp"},       // 3行並べる：99→100、100→101、101→102 の計算（色なし）
  { id: "induction_compare_color", src: "./imgs/induction_compare_color.webp"}, // 同じ3行で、変わる数字だけ色付き
  { id: "induction_box",           src: "./imgs/induction_box.webp"},           // □×(□+1)/2 + (□+1) = (□+1)×(□+2)/2
  { id: "induction_k_step",        src: "./imgs/induction_k_step.webp"},        // □→k：k(k+1)/2 + (k+1) = (k+1)(k+2)/2
  { id: "induction_k_assume",      src: "./imgs/induction_k_assume.webp"},      // k(k+1)/2 の部分を「kまでの和（分かってる）」で囲む
  { id: "induction_summary",       src: "./imgs/induction_summary.webp"}        // ①n=1で成り立つ ②kで成り立つ→k+1でも成り立つ
];

if (!window.storyFlow) {  window.storyFlow = {}; }

window.storyFlow["math-induction"] = {

  // ========================================
  // 1. 導入：ウォームアップ（前の計算を使う）
  // ========================================
  msg_welcome: [
    {
      name: "うさこ",
      text: "先生〜、数学的帰納法ってなに？",
      speaker: "usako",
      bg: "classroom",
      showImgId: "img-usako-normal",
      posClass: "center-chara",
      bgm: "kaeru"
    },
    {
      name: "先生",
      text: "説明より、体験したほうが早いよ。まずはウォームアップ！",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara"
    },
    {
      name: "先生",
      text: "1＋2＋…＋10 を計算すると 55 になるんだけど、じゃあ 1＋2＋…＋11 は？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      popupImg: "induction_warm",
      choices: [
        { text: "66になるね", nextRoute: "warm_ok" },
        { text: "計算するからちょっと待って", nextRoute: "warm_slow" }
      ]
    }
  ],

  warm_slow: [
    {
      name: "うさこ",
      text: "1＋2＝3、＋3＝6、＋4＝10……",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "最初から計算してもいいけど、10までの答えはもう分かっているよね。そこを使えないかな？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_warm"
    },
    {
      name: "うさこ",
      text: "あっ、55に11を足せばいいんだ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      choices: [
        { text: "66！", nextRoute: "warm_ok" }
      ]
    }
  ],

  warm_ok: [
    {
      name: "うさこ",
      text: "55に11を足すだけだもん。66！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "そう！10までの答えが分かっていれば、11までの答えもすぐ分かる。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara"
    },
    {
      name: "先生",
      text: "「分かってるものを使って、次を確かめる」。これが今日の主役だよ。",
      speaker: "usagi",
      showImgId: "img-usagi-epiphany",
      posClass: "left-chara",
      choices: [
        { text: "本題へ！", nextRoute: "main_problem" }
      ]
    }
  ],


  // ========================================
  // 2. 問題提示・つまずきの分岐
  // ========================================
  main_problem: [
    {
      name: "先生",
      text: "今日の問題はこれ。この式が、どんな自然数 n でも成り立つことを証明したいんだ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_problem"
    },
    {
      name: "うさこ",
      text: "うっ……",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "right-chara",
      popupImg: "induction_problem"
    },
    {
      name: "先生",
      text: "どこが分からない？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      popupImg: "induction_problem",
      choices: [
        { text: "そもそも何を証明してるの？", nextRoute: "route_meaning" },
        { text: "kとk＋1が出てくると分からない", nextRoute: "route_step" }
      ]
    }
  ],

  // ① 問題の意味が分からない
  route_meaning: [
    {
      name: "先生",
      text: "nに数を入れてみよう。n＝100、101、102だと、こうなるね。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_lineup"
    },
    {
      name: "先生",
      text: "これを「全部」証明するんだよ。103も、1000も、1億も。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_lineup"
    },
    {
      name: "うさこ",
      text: "えっ、自然数ってずっと続くよね。無限にあるじゃん！ムリ！",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "1個ずつはムリだね。だから、さっきの「55→66」みたいに、次へ次へとつなげられるかを考えるんだ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      choices: [
        { text: "n＝100から確かめてみる", nextRoute: "route_step" }
      ]
    }
  ],


  // ========================================
  // 3. n=100は分かってる → n=101を確かめる
  // ========================================
  route_step: [
    {
      name: "先生",
      text: "まず n＝100 のとき。左辺は、先生が地道に足しておいたよ。5050！",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_100"
    },
    {
      name: "うさこ",
      text: "右辺は 100×101÷2 ＝ 5050。左辺と右辺が一緒。成り立ってる！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      popupImg: "induction_100"
    },
    {
      name: "先生",
      text: "これで、1＋2＋…＋100 ＝ 100×101÷2 は「分かってる」ことになったね。",
      speaker: "usagi",
      showImgId: "img-usagi-epiphany",
      posClass: "left-chara",
      popupImg: "induction_100"
    },
    {
      name: "先生",
      text: "じゃあ、まだ分からない n＝101 を確かめよう。左辺の 1＋2＋…＋101 はどう計算する？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      popupImg: "induction_101_q",
      choices: [
        { text: "和の公式で計算する", nextRoute: "ng_formula" },
        { text: "与えられた式に n＝101 を代入する", nextRoute: "ng_substitute" },
        { text: "1＋…＋100 に注目する", nextRoute: "step_ok" }
      ]
    }
  ],

  step_retry: [
    {
      name: "先生",
      text: "もう一回。分かってるものは何だったかな？ 1＋2＋…＋101 はどう計算する？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      popupImg: "induction_101_q",
      choices: [
        { text: "和の公式で計算する", nextRoute: "ng_formula" },
        { text: "与えられた式に n＝101 を代入する", nextRoute: "ng_substitute" },
        { text: "1＋…＋100 に注目する", nextRoute: "step_ok" }
      ]
    }
  ],

  ng_formula: [
    {
      name: "うさこ",
      text: "和の公式は n(n＋1)/2 だから……",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "今回は、この公式そのものを帰納法で証明する練習だよ。証明したい式を、最初から根拠にはできないね。",
      speaker: "usagi",
      showImgId: "img-usagi-epiphany",
      posClass: "left-chara",
      popupImg: "induction_problem"
    },
    {
      name: "うさこ",
      text: "前に習った公式でも使えないの？",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "前に、ほかの方法で証明したかもしれないね。でも今日は帰納法で示す問題だから、使ったらダメ！",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "なるほど。証明したい式を、証明の根拠にしちゃダメなんだね！",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara",
      choices: [
        { text: "もう一回えらぶ", nextRoute: "step_retry" }
      ]
    }
  ],

  ng_substitute: [
    {
      name: "うさこ",
      text: "101×102÷2 ＝ 5151！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "右辺の値は出せたね。でも、左辺の 1＋2＋…＋101 も同じ値になることは、まだ示せていないよ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_101_q"
    },
    {
      name: "先生",
      text: "ほかの方法で「成り立つ」って知ってても、今日は使ったらダメ！左辺から計算して、右辺にたどり着こう。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "そっか、答えを先に書いちゃってた……",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "right-chara",
      choices: [
        { text: "もう一回えらぶ", nextRoute: "step_retry" }
      ]
    }
  ],

  step_ok: [
    {
      name: "うさこ",
      text: "1＋…＋100 は、さっき分かったよね！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "そう、ショートカットするんだ。左辺を「分かってる部分」と「最後の101」に分けると……",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_101_a"
    },
    {
      name: "",
      text: "100×101/2 ＋ 101",
      speaker: "none",
      popupImg: "induction_101_a"
    },
    {
      name: "先生",
      text: "あとは 101/2 でくくるよ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_101_b"
    },
    {
      name: "",
      text: "＝ 101/2 ×（100＋2）＝ 101×102/2",
      speaker: "none",
      popupImg: "induction_101_b"
    },
    {
      name: "うさこ",
      text: "n＝101 の右辺そのままだ！左辺と右辺が一緒になった！",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara",
      popupImg: "induction_101_b"
    },
    {
      name: "うさこ",
      text: "公式は使ってないのに……100が分かってたから、101も確かめられたんだ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "「55→66」と同じことをしたんだよ。ほかの数でも試してみる？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      choices: [
        { text: "102のときも分かるよね", nextRoute: "try_102" },
        { text: "もしかして99→100もできるの？", nextRoute: "try_99" }
      ]
    }
  ],


  // ========================================
  // 4. 自分で試す：102 ／ 99→100
  // ========================================
  try_102: [
    {
      name: "うさこ",
      text: "101までは、いま分かった。だから、そこに102を足せば……",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      popupImg: "induction_102"
    },
    {
      name: "",
      text: "101×102/2 ＋ 102 ＝ 102/2 ×（101＋2）＝ 102×103/2",
      speaker: "none",
      popupImg: "induction_102"
    },
    {
      name: "うさこ",
      text: "n＝102 の右辺と一緒！やっぱり分かった！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "induction_102"
    },
    {
      name: "先生",
      text: "101が分かったから、102も分かったね。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      choices: [
        { text: "もしかして99→100もできるの？", nextRoute: "try_99" },
        { text: "これ、どこまでも続けられそう……", nextRoute: "keep_going" }
      ]
    }
  ],

  try_99: [
    {
      name: "先生",
      text: "やってみよう。もし 1＋…＋99 が分かっていたら、100までの和はどうなる？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_99"
    },
    {
      name: "",
      text: "99×100/2 ＋ 100 ＝ 100/2 ×（99＋2）＝ 100×101/2",
      speaker: "none",
      popupImg: "induction_99"
    },
    {
      name: "うさこ",
      text: "n＝100 の右辺と一緒！100は地道に足さなくても、99から分かるんだ！",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara",
      popupImg: "induction_99"
    },
    {
      name: "うさこ",
      text: "100が特別なんじゃないんだ。前でも後でも、隣どうしなら同じことができる！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      choices: [
        { text: "102のときも分かるよね", nextRoute: "try_102" },
        { text: "これ、どこまでも続けられそう……", nextRoute: "keep_going" }
      ]
    }
  ],


  // ========================================
  // 5. 終わらない体験（ループ）
  // ========================================
  keep_going: [
    {
      name: "うさこ",
      text: "102が分かれば103、103が分かれば104……",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      popupImg: "induction_chain"
    },
    {
      name: "先生",
      text: "じゃあ、103もやってみる？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      choices: [
        { text: "103もやる！", nextRoute: "loop_more" },
        { text: "待って、毎回同じことしてない？", nextRoute: "discover_pattern" }
      ]
    }
  ],

  loop_more: [
    {
      name: "",
      text: "（足して、くくって……できた！）",
      speaker: "none",
      popupImg: "induction_chain"
    },
    {
      name: "先生",
      text: "成り立ったね！じゃあ、次の数もいってみよう。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "えっと、次も、足して、くくって……",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "right-chara",
      choices: [
        { text: "まだやる！", nextRoute: "loop_more" },
        { text: "……これ、終わらない！", nextRoute: "discover_pattern" }
      ]
    }
  ],


  // ========================================
  // 6. 発見：数字だけが変わる → □ → k
  // ========================================
  discover_pattern: [
    {
      name: "うさこ",
      text: "数はどこまでも続くから、一つずつじゃ終わらないよ！",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "じゃあ、いままでの計算を並べてみよう。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_compare"
    },
    {
      name: "先生",
      text: "この3つ、違うところはどこかな？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      popupImg: "induction_compare",
      choices: [
        { text: "数字だけ違う", nextRoute: "pattern_ok" },
        { text: "全部ちがう計算に見える", nextRoute: "pattern_ng" }
      ]
    }
  ],

  pattern_ng: [
    {
      name: "先生",
      text: "変わっているところに色をつけてみたよ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_compare_color"
    },
    {
      name: "うさこ",
      text: "あれ？ 足して、くくって……やり方は全部同じだ。色がついてるのは数字だけ！",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara",
      popupImg: "induction_compare_color",
      choices: [
        { text: "数字だけ違う！", nextRoute: "pattern_ok" }
      ]
    }
  ],

  pattern_ok: [
    {
      name: "うさこ",
      text: "計算の形はずっと同じで、変わってるのは数字だけなんだ。",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "induction_compare_color"
    },
    {
      name: "先生",
      text: "じゃあ、変わる数字のところを □ にしてみよう。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_box"
    },
    {
      name: "",
      text: "□×(□＋1)/2 ＋ (□＋1) ＝ (□＋1)×(□＋2)/2",
      speaker: "none",
      popupImg: "induction_box"
    },
    {
      name: "うさこ",
      text: "□に99を入れても、100を入れても、1億を入れても成り立つ……",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      popupImg: "induction_box"
    },
    {
      name: "うさこ",
      text: "これを1回書けば、全部の数をいっぺんに確かめたことになる！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "induction_box"
    },
    {
      name: "先生",
      text: "そう！ □だと書きにくいから、名前をつけよう。ふつうは「k」って書くんだ。",
      speaker: "usagi",
      showImgId: "img-usagi-epiphany",
      posClass: "left-chara",
      popupImg: "induction_k_step"
    },
    {
      name: "うさこ",
      text: "文字って、「どの数でもいいよ」っていう目印だったんだ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "induction_k_step"
    },
    {
      name: "先生",
      text: "じゃあ確認。この式の k(k＋1)/2 のところは、何だったかな？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      popupImg: "induction_k_assume",
      choices: [
        { text: "kまでの和（分かってる部分）", nextRoute: "k_role_ok" },
        { text: "証明したい公式", nextRoute: "k_role_ng" }
      ]
    }
  ],

  k_role_ng: [
    {
      name: "先生",
      text: "形は同じだけど、役目がちがうよ。101のときの 100×101/2 を思い出して。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_101_a"
    },
    {
      name: "うさこ",
      text: "あれは公式を使ったんじゃなくて、ひとつ前で「分かってた」部分だ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      choices: [
        { text: "kまでの和（分かってる部分）", nextRoute: "k_role_ok" }
      ]
    }
  ],

  k_role_ok: [
    {
      name: "先生",
      text: "そう。だから「n＝kのとき成り立つと仮定する」は、「kまでは分かってる」って意味なんだ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_k_assume"
    },
    {
      name: "うさこ",
      text: "kで分かってれば、k＋1でも分かる。どの数でも、次へ進めるってことだね！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      choices: [
        { text: "最初の計算を思い出す", nextRoute: "return_to_10" }
      ]
    }
  ],


  // ========================================
  // 7. 最初の10→11に戻る
  // ========================================
  return_to_10: [
    {
      name: "先生",
      text: "最初の計算、覚えてる？ 10までの和が55と分かっていたから、11までの和を求められたよね。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_warm"
    },
    {
      name: "うさこ",
      text: "うん！55に11を足したんだった！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      popupImg: "induction_warm"
    },
    {
      name: "先生",
      text: "あれは、k＝10 のときの「k→k＋1」だったんだよ。最初の計算を、どんな数でもできるようにしたんだね。",
      speaker: "usagi",
      showImgId: "img-usagi-epiphany",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "ただの足し算だと思ってたのに、ずっと使える考え方につながってたんだ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },


  // ========================================
  // 8. 最初の一つを確かめる
  // ========================================
    {
      name: "先生",
      text: "でも、もう一つ必要なことがあるよ。k から k＋1 へ進めるとしても、最初はどこから始めればいい？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      choices: [
        { text: "最初の自然数 n＝1 を確かめる", nextRoute: "base_case_ok" },
        { text: "n＝100 を確かめる", nextRoute: "base_case_retry" }
      ]
    }
  ],

  base_case_retry: [
    {
      name: "先生",
      text: "100は途中の数だね。そこから先へは進めても、1から99までが正しいとは言えない。自然数の一番最初から始めよう。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_chain"
    },
    {
      name: "うさこ",
      text: "一番最初……n＝1 だ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      choices: [
        { text: "n＝1 を確かめる", nextRoute: "base_case_ok" }
      ]
    }
  ],

  base_case_ok: [
    {
      name: "うさこ",
      text: "n＝1 なら、左辺は1。右辺も 1×(1＋1)÷2＝1。ちゃんと成り立つね！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "最初の1つが正しい。そして、どの数でも、正しければ次の数も正しい。だから……",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_chain",
      bgm: "fraita"
    },
    {
      name: "うさこ",
      text: "1がOKなら2もOK、2がOKなら3もOK……全部の自然数で成り立つんだ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "induction_chain"
    },


  // ========================================
  // 9. 自分の言葉で確認
  // ========================================
    {
      name: "先生",
      text: "最後に確認！数学的帰納法で証明するのに必要なのは、どの2つだったかな？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      choices: [
        { text: "最初の一つが正しい／kならk＋1も正しい", nextRoute: "check_ok" },
        { text: "100と101で正しい", nextRoute: "check_retry" },
        { text: "いくつかの数で正しい", nextRoute: "check_retry" }
      ]
    }
  ],

  check_retry: [
    {
      name: "先生",
      text: "具体的な数をいくつか確かめるだけでは、無限に続く全部の数については言えないね。「最初の一つ」と「次へつなぐ仕組み」を思い出そう。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "induction_chain",
      choices: [
        { text: "もう一回えらぶ", nextRoute: "check_again" }
      ]
    }
  ],

  check_again: [
    {
      name: "先生",
      text: "数学的帰納法で証明するのに必要なのは、どの2つ？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      choices: [
        { text: "最初の一つが正しい／kならk＋1も正しい", nextRoute: "check_ok" },
        { text: "100と101で正しい", nextRoute: "check_retry" },
        { text: "いくつかの数で正しい", nextRoute: "check_retry" }
      ]
    }
  ],

  check_ok: [
    {
      name: "うさこ",
      text: "最初の一つが正しいこと。そして、ある数で正しければ、その次でも正しいこと！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "induction_summary"
    },
    {
      name: "先生",
      text: "その2つを示せば、すべての自然数で成り立つと分かる。これが数学的帰納法だよ。",
      speaker: "usagi",
      showImgId: "img-usagi-epiphany",
      posClass: "left-chara",
      popupImg: "induction_summary"
    },


  // ========================================
  // 10. まとめ
  // ========================================
    {
      name: "うさこ",
      text: "最初は10から11を計算しただけだったのに、無限に続く数を証明する考え方につながったんだね。",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "分かってるものを使って、次を確かめる。数を一つずつ調べる代わりに、文字で「どんな数でも」を表したんだ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "3分で分かりやす！ヤバッ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "center-chara",
      completeStepId: "math-induction_normal"
    },
    {
      name: "うさこ",
      text: "他にもやってみよ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "center-chara",
      customAction: "returnToMenuScreen"
    }
  ]

};