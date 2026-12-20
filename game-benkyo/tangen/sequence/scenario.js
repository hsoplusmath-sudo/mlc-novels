/**
 * 数学的帰納法：3分ミニゲーム
 * 思想：分かっているもの（前のこと）を使って、分からないものを確かめる。
 *
 * Part1（起）：まとめノートを見せる →「手順②がよく分からない」
 * Part2：n=10は先生が確かめた → n=11の左辺と右辺が一緒
 *        → 9→10 ／ 11→12→13 を自分で選んで試す
 * Part3：もっと調べる［全部1つずつ］［文字を使う］→ □ → k
 *        →「仮定する」の意味を突き詰める
 * Part4：「大事なこと忘れてるよね」→ さかのぼると n=1 → 手順①
 *        → ノートで整理 → 答案をしっかり書く
 */

window.POPUP_MASTER = [
  { id: "note_full",         src: "./imgs/note_full.webp"},         // まとめノート全体（手順①②③＋ドミノ）
  { id: "note_step2",        src: "./imgs/note_step2.webp"},        // ノートの手順②を拡大
  { id: "note_step1",        src: "./imgs/note_step1.webp"},        // ノートの手順①を拡大
  { id: "ind_problem",       src: "./imgs/ind_problem.webp"},       // 1+2+…+n = n(n+1)/2
  { id: "ind_10",            src: "./imgs/ind_10.webp"},            // n=10：左辺 1+…+10=55、右辺 10×11/2=55 ✓（先生が確かめた）
  { id: "ind_11_q",          src: "./imgs/ind_11_q.webp"},          // n=11：左辺 1+…+11=？ 右辺 11×12/2
  { id: "ind_11_a",          src: "./imgs/ind_11_a.webp"},          // 左辺=(1+…+10)+11 = 10×11/2 + 11（1+…+10を「分かってる」で囲む）
  { id: "ind_11_b",          src: "./imgs/ind_11_b.webp"},          // =11/2×(10+2) = 11×12/2 ＝ 右辺 ✓
  { id: "ind_9",             src: "./imgs/ind_9.webp"},             // 1+…+10 =(1+…+9)+10 = 9×10/2+10 = 10×11/2 ✓
  { id: "ind_12_13",         src: "./imgs/ind_12_13.webp"},         // 11×12/2+12 = 12×13/2 ✓ ／ 12×13/2+13 = 13×14/2 ✓
  { id: "ind_chain",         src: "./imgs/ind_chain.webp"},         // …→9→10→11→12→13→… 矢印がどこまでも続く
  { id: "ind_compare",       src: "./imgs/ind_compare.webp"},       // 9→10、10→11、11→12 の計算を3行並べる（変わる数字だけ色付き）
  { id: "ind_box",           src: "./imgs/ind_box.webp"},           // □×(□+1)/2 + (□+1) = (□+1)×(□+2)/2
  { id: "ind_k",             src: "./imgs/ind_k.webp"},             // k(k+1)/2 + (k+1) = (k+1)(k+2)/2（k(k+1)/2 に「kまでの和」）
  { id: "ind_back",          src: "./imgs/ind_back.webp"},          // 10←9←8←…←2←1 さかのぼる矢印、最後の1に「？」
  { id: "ind_answer",        src: "./imgs/ind_answer.webp"}         // 完成答案（[1] n=1、[2] 仮定①→k+1、まとめ）
];

if (!window.storyFlow) {  window.storyFlow = {}; }

window.storyFlow["math-induction"] = {

  // ========================================
  // Part1（起）：まとめノートを見せる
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
      text: "数学的帰納法は、こんなん。まとめノートを見てみて！",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "note_full"
    },
    {
      name: "うさこ",
      text: "手順①、②、③……。①の「P(1)が真」と、③の「だから全部」は、なんとなく分かる。",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      popupImg: "note_full"
    },
    {
      name: "うさこ",
      text: "でも、②が呪文みたい……",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "right-chara",
      popupImg: "note_step2"
    },
    {
      name: "先生",
      text: "手順②がよく分からないよね。説明より、体験したほうが早いよ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      choices: [
        { text: "体験してみる！", nextRoute: "part2" }
      ]
    }
  ],


  // ========================================
  // Part2：10までの和 → 11までの和
  // ========================================
  part2: [
    {
      name: "先生",
      text: "この式で考えるよ。どんな自然数 n でも成り立つ、っていう式なんだ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_problem"
    },
    {
      name: "先生",
      text: "n＝10 のときは、僕が確かめておいたよ。1＋2＋…＋10 を地道に足すと 55。右辺も 10×11÷2＝55。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_10"
    },
    {
      name: "うさこ",
      text: "左辺と右辺が一緒。n＝10 は成り立つって「分かってる」んだね。",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      popupImg: "ind_10"
    },
    {
      name: "先生",
      text: "じゃあ、まだ分からない n＝11 を確かめよう。左辺の 1＋2＋…＋11 はどう計算する？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      popupImg: "ind_11_q",
      choices: [
        { text: "和の公式で計算する", nextRoute: "ng_formula" },
        { text: "与えられた式に n＝11 を代入する", nextRoute: "ng_substitute" },
        { text: "1＋…＋10 に注目する", nextRoute: "step_11" }
      ]
    }
  ],

  step_retry: [
    {
      name: "先生",
      text: "もう一回。分かってるものは何だったかな？ 1＋2＋…＋11 はどう計算する？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      popupImg: "ind_11_q",
      choices: [
        { text: "和の公式で計算する", nextRoute: "ng_formula" },
        { text: "与えられた式に n＝11 を代入する", nextRoute: "ng_substitute" },
        { text: "1＋…＋10 に注目する", nextRoute: "step_11" }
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
      text: "ストップ！その公式、いま証明しようとしてる式そのものだよ。",
      speaker: "usagi",
      showImgId: "img-usagi-epiphany",
      posClass: "left-chara",
      popupImg: "ind_problem"
    },
    {
      name: "うさこ",
      text: "でも、この公式は前に習ったよ？",
      speaker: "usako",
      showImgId: "img-usako-sad",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "前に、ほかの方法で証明したかもしれないね。でも今日は帰納法で示すから、使ったらダメ！",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      choices: [
        { text: "もう一回えらぶ", nextRoute: "step_retry" }
      ]
    }
  ],

  ng_substitute: [
    {
      name: "うさこ",
      text: "11×12÷2 ＝ 66！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "右辺の値は出せたね。でも、左辺の 1＋2＋…＋11 も66になることは、まだ示せていないよ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_11_q"
    },
    {
      name: "先生",
      text: "ほかの方法で知ってても、今日は使ったらダメ！左辺から計算して、右辺にたどり着こう。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      choices: [
        { text: "もう一回えらぶ", nextRoute: "step_retry" }
      ]
    }
  ],

  step_11: [
    {
      name: "うさこ",
      text: "1＋…＋10 は、先生が確かめてくれたよね！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "そう、前のことを使うんだ。左辺を「分かってる部分」と「最後の11」に分けると……",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_11_a"
    },
    {
      name: "",
      text: "10×11/2 ＋ 11 ＝ 11/2 ×（10＋2）＝ 11×12/2",
      speaker: "none",
      popupImg: "ind_11_b"
    },
    {
      name: "うさこ",
      text: "n＝11 の右辺そのままだ！左辺と右辺が一緒になった！",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara",
      popupImg: "ind_11_b"
    },
    {
      name: "うさこ",
      text: "公式は使ってないのに……10が分かってたから、11も確かめられたんだ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "ほかの数でも試してみる？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      choices: [
        { text: "もしかして9→10もできる？", nextRoute: "try_9" },
        { text: "11→12→13もいけそう！", nextRoute: "try_12" }
      ]
    }
  ],

  try_9: [
    {
      name: "先生",
      text: "やってみよう。もし 1＋…＋9 が分かっていたら、10までの和はどうなる？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_9"
    },
    {
      name: "",
      text: "9×10/2 ＋ 10 ＝ 10/2 ×（9＋2）＝ 10×11/2",
      speaker: "none",
      popupImg: "ind_9"
    },
    {
      name: "うさこ",
      text: "n＝10 の右辺と一緒！先生が確かめた10も、9から分かるんだ！",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara",
      popupImg: "ind_9"
    },
    {
      name: "先生",
      text: "10が特別なんじゃないね。前でも後でも、隣どうしなら同じことができる。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      choices: [
        { text: "11→12→13もいけそう！", nextRoute: "try_12" },
        { text: "もっと調べたい！", nextRoute: "part3" }
      ]
    }
  ],

  try_12: [
    {
      name: "うさこ",
      text: "11までは、いま分かった。だから、そこに12を足して……さらに13を足して……",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      popupImg: "ind_12_13"
    },
    {
      name: "",
      text: "11×12/2 ＋ 12 ＝ 12×13/2 ／ 12×13/2 ＋ 13 ＝ 13×14/2",
      speaker: "none",
      popupImg: "ind_12_13"
    },
    {
      name: "うさこ",
      text: "12も13も、右辺と一緒！前のことを使えば、次々分かる！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "ind_12_13"
    },
    {
      name: "先生",
      text: "11が分かれば12、12が分かれば13。ちゃんとつながったね。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      choices: [
        { text: "もしかして9→10もできる？", nextRoute: "try_9" },
        { text: "もっと調べたい！", nextRoute: "part3" }
      ]
    }
  ],


  // ========================================
  // Part3：もっと調べる［全部1つずつ］［文字を使う］
  // ========================================
  part3: [
    {
      name: "先生",
      text: "じゃあ、ほかの数も全部確かめたいね。どうやって調べる？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      popupImg: "ind_chain",
      choices: [
        { text: "全部1つずつ調べる", nextRoute: "loop_more" },
        { text: "文字を使う", nextRoute: "discover_pattern" }
      ]
    }
  ],

  loop_more: [
    {
      name: "",
      text: "（前の答えに足して、くくって……できた！）",
      speaker: "none",
      popupImg: "ind_chain"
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
      text: "じゃあ、いままでの計算を並べてみよう。違うところはどこかな？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_compare"
    },
    {
      name: "うさこ",
      text: "足して、くくって……やり方は全部同じ。変わってるのは数字だけだ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "ind_compare"
    },
    {
      name: "先生",
      text: "じゃあ、変わる数字のところを □ にしてみよう。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_box"
    },
    {
      name: "",
      text: "□×(□＋1)/2 ＋ (□＋1) ＝ (□＋1)×(□＋2)/2",
      speaker: "none",
      popupImg: "ind_box"
    },
    {
      name: "うさこ",
      text: "□に10を入れても、100を入れても、1億を入れても成り立つ。1回書けば全部だ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "ind_box"
    },
    {
      name: "先生",
      text: "□だと書きにくいから、名前をつけよう。ふつうは「k」って書くんだ。",
      speaker: "usagi",
      showImgId: "img-usagi-epiphany",
      posClass: "left-chara",
      popupImg: "ind_k"
    },
    {
      name: "うさこ",
      text: "文字って、「どの数でもいいよ」っていう目印なんだね！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "ind_k"
    },
    {
      name: "先生",
      text: "ここでノートの手順②をもう一回見てみよう。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "note_step2"
    },
    {
      name: "先生",
      text: "「P(k)が真と仮定する」って書いてあるね。この「仮定する」の意味、分かる？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      popupImg: "note_step2",
      choices: [
        { text: "kのときは正しいって決めつけること", nextRoute: "assume_decide" },
        { text: "証明したい式を使うこと", nextRoute: "assume_formula" },
        { text: "もし、kまでが分かってたら、ってこと", nextRoute: "assume_ok" }
      ]
    }
  ],


  // ========================================
  // Part3続き：「仮定する」を突き詰める
  // ========================================
  assume_decide: [
    {
      name: "先生",
      text: "決めつけちゃうと、ズルっぽいよね。11を確かめたときを思い出して。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_11_a"
    },
    {
      name: "先生",
      text: "「10までが分かってたら、11も分かる」って計算したよね。10が正しいって、決めつけたかな？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_11_a"
    },
    {
      name: "うさこ",
      text: "決めつけてはいない……。「もし10が分かってたら」って、使っただけ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      choices: [
        { text: "「もし」ってことか！", nextRoute: "assume_ok" }
      ]
    }
  ],

  assume_formula: [
    {
      name: "先生",
      text: "それは、さっき「使ったらダメ」って言ったやつだね。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara"
    },
    {
      name: "先生",
      text: "k(k＋1)/2 のところは、公式じゃなくて「kまでの和」。11のときの 10×11/2 と同じ役目だよ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_k"
    },
    {
      name: "うさこ",
      text: "あ、あれは「10までが分かってたら」っていう前提で使った部分だ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      choices: [
        { text: "「もし」ってことか！", nextRoute: "assume_ok" }
      ]
    }
  ],

  assume_ok: [
    {
      name: "先生",
      text: "そう！「仮定する」は「もし〜だったら」。kが正しいと言ってるんじゃなくて、「もしkまでが分かってたら、k＋1も分かる」っていう、つながりを確かめてるんだ。",
      speaker: "usagi",
      showImgId: "img-usagi-epiphany",
      posClass: "left-chara",
      popupImg: "ind_k"
    },
    {
      name: "うさこ",
      text: "ドミノでいうと、「1枚倒れたら、次も倒れる」並べ方になってるか、ってこと？",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      popupImg: "note_full"
    },
    {
      name: "先生",
      text: "その通り！手順②は、ドミノの「並べ方」のチェックなんだ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara"
    },
    {
      name: "うさこ",
      text: "じゃあ……kが本当に正しいかは、まだ確かめてないってこと？",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara",
      choices: [
        { text: "……あれ？", nextRoute: "part4" }
      ]
    }
  ],


  // ========================================
  // Part4：大事なこと忘れてるよね → 手順①
  // ========================================
  part4: [
    {
      name: "先生",
      text: "鋭い！大事なこと、忘れてるよね。",
      speaker: "usagi",
      showImgId: "img-usagi-epiphany",
      posClass: "left-chara"
    },
    {
      name: "先生",
      text: "並べ方が完璧でも、誰かが一番初めの計算を確かめないといけないよね。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara"
    },
    {
      name: "先生",
      text: "さっきは、僕が n＝10 のときを地道に確かめたけど……",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_10"
    },
    {
      name: "うさこ",
      text: "でも、10は9から分かったよね。9は8から、8は7から……",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara",
      popupImg: "ind_back"
    },
    {
      name: "先生",
      text: "じゃあ、どこまでさかのぼればいい？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "center-chara",
      popupImg: "ind_back",
      choices: [
        { text: "n＝1 まで", nextRoute: "base_ok" },
        { text: "n＝10 で十分", nextRoute: "base_ng_10" },
        { text: "どこまでも終わらない", nextRoute: "base_ng_endless" }
      ]
    }
  ],

  base_ng_10: [
    {
      name: "先生",
      text: "10から先は、つながりで分かるね。でも、1から9は？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_back"
    },
    {
      name: "うさこ",
      text: "あ、1から9が抜けちゃう！もっと前からだ。",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara",
      choices: [
        { text: "n＝1 まで！", nextRoute: "base_ok" }
      ]
    }
  ],

  base_ng_endless: [
    {
      name: "先生",
      text: "後ろはどこまでも続くけど、前はどうかな？自然数っていくつから始まる？",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_back"
    },
    {
      name: "うさこ",
      text: "1からだ！前には、ちゃんと終わりがある！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      choices: [
        { text: "n＝1 まで！", nextRoute: "base_ok" }
      ]
    }
  ],

  base_ok: [
    {
      name: "うさこ",
      text: "もしかして……これを繰り返せば、n＝1 のときを確かめるだけでいいんじゃない？",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "ind_back"
    },
    {
      name: "うさこ",
      text: "n＝1 なら、左辺は1。右辺も 1×2÷2＝1。成り立つ！",
      speaker: "usako",
      showImgId: "img-usako-normal",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "そう、それが手順①なんだ！",
      speaker: "usagi",
      showImgId: "img-usagi-epiphany",
      posClass: "left-chara",
      popupImg: "note_step1",
      bgm: "fraita"
    },
    {
      name: "うさこ",
      text: "じゃあ、先生が10まで地道に足したのって……",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara"
    },
    {
      name: "先生",
      text: "……実は、いらなかったね（笑）",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      choices: [
        { text: "ノートで整理する", nextRoute: "summary" }
      ]
    }
  ],


  // ========================================
  // Part4続き：整理 → しっかり書く
  // ========================================
  summary: [
    {
      name: "先生",
      text: "もう一回、ノートを見てみよう。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "note_full"
    },
    {
      name: "うさこ",
      text: "手順①は、1枚目が倒れること（n＝1で成り立つ）。",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "note_full"
    },
    {
      name: "うさこ",
      text: "手順②は、「もしkまでが分かってたら、k＋1も分かる」っていうつながり。",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "note_full"
    },
    {
      name: "うさこ",
      text: "だから手順③、全部倒れる！最初は呪文だったのに、ちゃんと読める……！",
      speaker: "usako",
      showImgId: "img-usako-shocked",
      posClass: "right-chara",
      popupImg: "note_full"
    },
    {
      name: "先生",
      text: "最後に、答案をしっかり書くとこうなるよ。体験した順番に書くだけ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_answer"
    },
    {
      name: "先生",
      text: "[1] で n＝1 を確かめて、[2] で「n＝kのとき成り立つと仮定すると」と書いて、11のときと同じ計算をkでやるんだ。",
      speaker: "usagi",
      showImgId: "img-usagi-happy",
      posClass: "left-chara",
      popupImg: "ind_answer"
    },
    {
      name: "うさこ",
      text: "答案って、さっきの体験をそのまま書いただけなんだ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "right-chara",
      popupImg: "ind_answer"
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
      text: "ノートのほかの例も、やってみよ！",
      speaker: "usako",
      showImgId: "img-usako-epiphany",
      posClass: "center-chara",
      customAction: "returnToMenuScreen"
    }
  ]

};