if (!window.storyFlow) { window.storyFlow = {}; }

window.ML_POPUPS = window.ML_POPUPS || {};

window.ML_POPUPS["usakonote-popup"] = {
  title: "ちょっとしたヒント",
  blocks: [
    { type: "html",
      html: `
        [custom_content_widget post_id="59907"]

        <div style="padding: 12px 8px; text-align: center; line-height: 1.9;">
        <p style="font-size:1.1em; font-weight:bold;">
            困ったときは、ここをのぞいてみよう！
          </p>
          <p>
            レッスンの途中には、
            説明やヒントを見るためのボタンが
            出てくることがあるよ。
          </p>
          <p>
            分からないときは、無理に進まず、
            ゆっくり考えてみてね。
          </p>
          <p style="margin-top:18px;">
            <strong>自分のペースで楽しもう！</strong>
          </p>
        </div>
      `}
  ]
};



/* 通常ステージ */
window.storyFlow["universe-sine"] = {
    msg_welcome: [
        {
            name: "うさこ",
            text: "ふぁ〜。もう寝よ。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara",
            bg: "night-sky",
            bgm: "shizukana-tikurin"
        },
        {
            name: "うさこ",
            text: "……あと5分だけ。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "あ、宇宙の動画だ。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "動画のナレーション",
            text: "月までの距離って、どうやって測ったと思いますか？"
        },
        {
            name: "うさこ",
            text: "えっ？ 月までの距離？",
            speaker: "usako",
            showImgId: "img-usako-shocked",
            posClass: "left-chara"
        },
        {
            name: "動画のナレーション",
            text: "実は、地球の大きさも、ある方法で測ることができるんです。"
        },
        {
            name: "うさこ",
            text: "ええっ！？ ちょっと待って。どういうこと？",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara",
            nextRoute: "first_opening"
        }
    ],
    first_opening: [
        {
            name: "うさこ",
            text: "月って、あんなに遠くにあるのに……。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara",
            bg: "night-sky"
        },
        {
            name: "うさこ",
            text: "どうして距離が分かるんだろう。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "地球の大きさも分かるって、どういうこと？",
            speaker: "usako",
            showImgId: "img-usako-sad",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "……まだ起きてたの？",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "ねえ、月までの距離って知ってる？",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "知らないなあ。",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "ぶきようくん",
            text: "でも、そんなこと知ってどうするの？",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara",
            choices: [
                {
                    text: "でも、気になる！",
                    nextRoute: "first_normal"
                },
                {
                    text: "……そうだよね。",
                    nextRoute: "first_bad"
                }
            ]
        }
    ],
    first_normal: [
        {
            name: "うさこ",
            text: "別に、何かに使うわけじゃないけど……。でも、気にならない？",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "まあ、ちょっと気になるかも。",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "でしょ！！ 数学はちょっと苦手だけど、自分で調べられたら面白そう。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "難しかったらどうする？",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "そのときは、一緒に考えたらいいじゃん。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "それなら、ぼくもやってみようかな。",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "よし。なんだか楽しみになってきた！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "……あ。",
            speaker: "usako",
            showImgId: "img-usako-shocked",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "もうこんな時間！？",
            speaker: "usako",
            showImgId: "img-usako-shocked",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "結局、眠れなかったね。",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "うん。でも、明日が楽しみ！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara",
            completeStepId: "universe-sine_goal",
            partnerAction: { id: "img-bukiyokun-hard", class: "hidden-chara" }
        },
        {
            name: "",
            text: "……。",
            speaker: "",
            showImgId: "",
            posClass: ""
        },
        {
            name: "ミネルフ",
            text: "眠ったみたいだな。どれどれ、うさこの頭の中は？",
            speaker: "mineruf",
            showImgId: "img-mineruf-normal",
            posClass: "right-chara",
            popupLink: "#usakonote-popup",
            popupBtnText: "うさこのノートを見てね(改善する)"
        },
          {
            name: "ミネルフ",
            text: "ふむふむ、「宇宙のこと」が分かるように導いてあげよう。",
            speaker: "mineruf",
            showImgId: "img-mineruf-normal",
            posClass: "right-chara"
        },
        {
            name: "ミネルフ",
            text: "もし分からなくなったら、月を見ればいい。",
            speaker: "mineruf",
            showImgId: "img-mineruf-normal",
            posClass: "center-chara"
        }
    ],
    
    first_bad: [
        {
            name: "うさこ",
            text: "……そうだよね。あと1本だけ、ショート見て寝よ。",
            speaker: "usako",
            showImgId: "img-usako-sad",
            posClass: "left-chara",
            bg: "night-sky",
            partnerAction: { id: "img-bukiyokun-hard", class: "hidden-chara" }
        },
        {
            name: "うさこ",
            text: "あはは！ この猫、かわいい〜！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "1本だけじゃなかったの？",
            speaker: "mineruf",
            showImgId: "img-mineruf-normal",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "あと1本！ 次で本当に最後！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "早く寝た方がいいよ！！",
            speaker: "mineruf",
            showImgId: "img-mineruf-angry",
            posClass: "right-chara",
            partnerAction: { id: "img-mineruf-angry", class: "hidden-chara" }
        },
        {
            name: "うさこ",
            text: "……ん？ もう朝？",
            speaker: "usako",
            showImgId: "img-usako-sad",
            posClass: "left-chara",
            bg: "living-room"
        },
        {
            name: "ぶきようくん",
            text: "うさこ！ もう8時だよ！",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "寝坊したー！！",
            speaker: "usako",
            showImgId: "img-usako-shocked",
            posClass: "left-chara",
            completeStepId: "universe-sine_bad"
        }
    ]
};


/* トゥルーエンド（パスワード用ステージ） */
window.storyFlow["universe-sine-true"] = {
    msg_welcome: [
        { name: "うさこ", text: "……あの日も、こんな夜だったな。", speaker: "usako", showImgId: "img-usako-normal", posClass: "left-chara", bg: "night-sky" },
        { name: "ミネルフ", text: "よくぞ、ここまで来た。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara" },
        { name: "うさこ", text: "その声は……ミネルフさん！", speaker: "usako", showImgId: "img-usako-shocked", posClass: "left-chara" },
        { name: "ミネルフ", text: "月を気にして、サインに出会い、学校の公式の正体まで見抜いた。大したものだ。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara" },
        { name: "ミネルフ", text: "途中で投げ出さなかった。それが何より立派だ。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara" },
        { name: "うさこ", text: "えへへ……。", speaker: "usako", showImgId: "img-usako-normal", posClass: "left-chara" },
        { name: "ミネルフ", text: "では、仕上げに3問だ。お前の力を見せてみろ。", speaker: "mineruf", showImgId: "img-mineruf-angry", posClass: "right-chara", nextRoute: "q1" }
    ],

    q1: [
        { name: "ミネルフ", text: "第1問。直径1の円で、sin30°とは何の長さだ。", speaker: "mineruf", showImgId: "img-mineruf-angry", posClass: "right-chara",
          choices: [
              { text: "円の直径の長さ", nextRoute: "q1_miss" },
              { text: "30°の向かい側にある弦の長さ", nextRoute: "q1_ok" },
              { text: "30°をはさむ辺の長さ", nextRoute: "q1_miss" }
          ] }
    ],
    q1_miss: [
        { name: "ミネルフ", text: "惜しい。角の「向かい側」を見てみろ。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara", nextRoute: "q1" }
    ],
    q1_ok: [
        { name: "ミネルフ", text: "正解だ。名前の意味が分かっておるな。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara", nextRoute: "q2" }
    ],

    q2: [
        { name: "ミネルフ", text: "第2問。手の届かぬ月までの距離は、どう測る。", speaker: "mineruf", showImgId: "img-mineruf-angry", posClass: "right-chara",
          choices: [
              { text: "離れた2か所の距離と角度から、三角形で計算する", nextRoute: "q2_ok" },
              { text: "長いメジャーを月まで伸ばす", nextRoute: "q2_miss" },
              { text: "月の見た目の大きさで、勘で決める", nextRoute: "q2_miss" }
          ] }
    ],
    q2_miss: [
        { name: "ミネルフ", text: "それでは届かん。分かるところから出発するのだ。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara", nextRoute: "q2" }
    ],
    q2_ok: [
        { name: "ミネルフ", text: "正解だ。行けずとも、考えれば届く。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara", nextRoute: "q3" }
    ],

 
    q3: [
        { name: "ミネルフ", text: "……見ろ。月の向こうに、小さな星がある。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara" },
        { name: "うさこ", text: "あの星までの距離も、知りたいな。", speaker: "usako", showImgId: "img-usako-normal", posClass: "left-chara" },
        { name: "ミネルフ", text: "だが遠すぎる。地球の端と端に離れて見ても、向きがほとんど同じだ。さて、どうする。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara",
          choices: [
              { text: "遠すぎるから、あきらめる", nextRoute: "q3_miss" },
              { text: "半年待って、もう一度見る", nextRoute: "q3_ok" },
              { text: "同じ場所で、何度もじっと見る", nextRoute: "q3_miss" }
          ] }
    ],
    q3_miss: [
        { name: "ミネルフ", text: "月のとき、2人はまず何をした？ ……地球も、じっとしてはおらんぞ。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara", nextRoute: "q3" }
    ],
    q3_ok: [
        { name: "うさこ", text: "半年たてば、地球は太陽の反対側！ 私ひとりでも、すごく離れた2か所から見られるんだ！", speaker: "usako", showImgId: "img-usako-epiphany", posClass: "left-chara" },
        { name: "ミネルフ", text: "そうだ。待つことも、測ることになる。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara" },

        { name: "ミネルフ", text: "「月とサイン」のコース、修了だ！ このミネルフが認める。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara" },
        { name: "うさこ", text: "私、ちゃんとできるようになってたんだ……！", speaker: "usako", showImgId: "img-usako-epiphany", posClass: "left-chara", completeStepId: "universe-sine" },
        { name: "ミネルフ", text: "では、このコースの「合格絵馬」を授ける。", speaker: "mineruf", showImgId: "img-mineruf-normal", posClass: "right-chara", popupImg: "ema_universe-sine" },
        { name: "うさこ", text: "わぁぁぁ。うれしい!!!!", speaker: "usako", showImgId: "img-usako-shocked", posClass: "left-chara" },
        { name: "ミネルフ", text: "ふっ。今夜はもう寝ろ。", speaker: "mineruf", showImgId: "img-mineruf-angry", posClass: "right-chara" },
        { name: "うさこ", text: "うん……。ありがとう！今日は、いい夢が見られそう。", speaker: "usako", showImgId: "img-usako-epiphany", posClass: "left-chara" },
        { name: "うさこ", text: "グガー……。", speaker: "usako", showImgId: "img-usako-normal", posClass: "gorogoro-chara", partnerAction: { id: "img-mineruf-angry", class: "hidden-chara" } }
    ]
};