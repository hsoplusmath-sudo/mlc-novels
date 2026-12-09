
if (!window.storyFlow) {
    window.storyFlow = {};
}

window.storyFlow["universe-sine"] = {

    /* =========================================
       INTRO：共通の導入
       ========================================= */
    msg_welcome: [
        {
            name: "うさこ",
            text: "ふぁ〜。もう寝よ。",
            speaker: "usako",
            bg: "night-sky",
            showImgId: "img-usako-normal",
            posClass: "left-chara",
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

            // 4つのLessonをすべて修了していればTrue Endへ
            branch: [
                {
                    if: {
                        has: [
                            "moon-distance",
                            "sine-def",
                            "earth-size",
                            "pyramid-tangent"
                        ]
                    },
                    nextRoute: "true_opening"
                }
            ],
            elseRoute: "first_opening"
        }
    ],


    /* =========================================
       FIRST PLAY：最初の夜
       ========================================= */
    first_opening: [
        {
            name: "うさこ",
            text: "月って、あんなに遠くにあるのに……。",
            speaker: "usako",
            bg: "night-sky",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            speaker: "usako",
            text: "どうして距離が分かるんだろう。",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            speaker: "usako",
            text: "地球の大きさも分かるって、どういうこと？",
            showImgId: "img-usako-sad",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            speaker: "bukiyokun",
            text: "……まだ起きてたの？",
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
            text: "知らないなあ。"
        },
        {
            name: "うさこ",
            speaker: "usako",
            text: "だよね……。"
        },
        {
            name: "ぶきようくん",
            speaker: "bukiyokun",
            text: "でも、そんなこと知ってどうするの？",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "え……。うーん。別に、何かに使うわけじゃないけど。",
            speaker: "usako",
            showImgId: "img-usako-sad",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "でも、気にならない？",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "まあ、ちょっと気になるかも。"
        },
        {
            name: "うさこ",
            text: "でしょ！！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "私、数学ってちょっと苦手なんだけどな。",
            speaker: "usako",
            showImgId: "img-usako-sad",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "でも、こういうことが分かるようになったら、面白そう。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "学校の数学と関係あるのかな？",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "どうなんだろう。",
            speaker: "usako"
        },
        {
            name: "うさこ",
            text: "もし、自分で調べられるようになったら……。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "月を見るのも、今までと違って見えるのかな。",
            speaker: "usako"
        },
        {
            name: "ぶきようくん",
            text: "うさこ、なんだか楽しそうだね。",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "うん！ ちょっと、自分でもやってみたい！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "でも、難しかったらどうする？"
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
            text: "それなら、ぼくもやってみようかな。"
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
            speaker: "usako",
            text: "もうこんな時間！？"
        },
        {
            name: "ぶきようくん",
            text: "結局、眠れなかったね。",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            speaker: "usako",
            text: "うん。でも、明日が楽しみ！",
            showImgId: "img-usako-normal",
            posClass: "left-chara",
            completeStepId: "universe-sine_goal"
        },
        {
            name: "うさこ",
            text: "月までの距離かあ……。どうやって測るんだろう。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "……おやすみなさい。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        }
    ],


    /* =========================================
       TRUE END：4つのLessonを終えたあとの夜
       ========================================= */
    true_opening: [
        {
            name: "うさこ",
            text: "……あのときも、こんな夜だったな。",
            speaker: "usako",
            bg: "night-sky",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            speaker: "usako",
            text: "スマホで宇宙の動画を見て、月のことが気になって……。"
        },
        {
            name: "うさこ",
            speaker: "usako",
            text: "あのときは、どうして月までの距離が分かるのか、全然分からなかった。"
        },
        {
            name: "うさこ",
            text: "でも、今はちょっと違う。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "何が違うの？",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "前は、分からないことがあっても、どう考えたらいいのか分からなかったんだ。",
            speaker: "usako"
        },
        {
            name: "うさこ",
            text: "でも今は、すぐに答えが分からなくても、ちょっと考えてみようって思える。",
            speaker: "usako"
        },
        {
            name: "ぶきようくん",
            text: "それって、すごい変化じゃない？"
        },
        {
            name: "うさこ",
            text: "うん。知っていることが増えたのも嬉しいけど……。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "自分で考えられるようになったことが、もっと嬉しい。",
            speaker: "usako"
        },
        {
            name: "ぶきようくん",
            text: "じゃあ、これからもいろんなことが分かるようになるかもね。"
        },
        {
            name: "うさこ",
            text: "そうだね！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            speaker: "usako",
            text: "宇宙のことも、地球のことも、まだ知らないことがいっぱいある。"
        },
        {
            name: "うさこ",
            text: "それに、宇宙以外にも、気になることがたくさんあるんだ。",
            speaker: "usako",
        },
        {
            name: "ぶきようくん",
            text: "これから、何を知りたい？",
            speaker: "usako",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "うーん……。それは、これから見つけていきたいな。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "知らないことがあるって、ちょっと楽しみだね。",
            speaker: "usako"
        },
        {
            name: "ぶきようくん",
            text: "うさこ、眠そうだよ。"
        },
        {
            name: "うさこ",
            text: "うん……。今日は、いい夢が見られそう。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "明日は、何を見つけようかな……。",
            speaker: "usako"
        },
        {
            name: "うさこ",
            text: "グガー……。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara",
            completeStepId: "universe-sine"
        }
    ]

};
