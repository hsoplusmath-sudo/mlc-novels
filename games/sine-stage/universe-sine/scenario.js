if (!window.storyFlow) {
    window.storyFlow = {};
}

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
            completeStepId: "universe-sine_goal"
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
            text: "分からなくなったら、月を見ればいい。",
            speaker: "mineruf",
            showImgId: "img-mineruf-normal",
            posClass: "right-chara"
        }
    ],
    first_bad: [
        {
            name: "うさこ",
            text: "……そうだよね。あと1本だけ、ショート見て寝よ。",
            speaker: "usako",
            showImgId: "img-usako-sad",
            posClass: "left-chara",
            bg: "night-sky"
        },
        {
            name: "うさこ",
            text: "あはは！ この猫、かわいい〜！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "1本だけじゃなかったの？",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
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
            name: "ぶきようくん",
            text: "……ぼく、先に寝るね。",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "……ん？ もう朝？",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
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
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "「あと1本」を、何回言った！",
            speaker: "mineruf",
            showImgId: "img-mineruf-angry",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "ひゃっ！？ 狼さん！？",
            speaker: "usako",
            showImgId: "img-usako-shocked",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "時間も「知りたい」も、流れていくぞ。",
            speaker: "mineruf",
            showImgId: "img-mineruf-angry",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "ごめんなさーい！",
            speaker: "usako",
            showImgId: "img-usako-sad",
            posClass: "left-chara",
            completeStepId: "universe-sine_bad"
        }
    ]
};

/* トゥルーエンド（パスワード用ステージ） */
window.storyFlow["universe-sine-true"] = {
    msg_welcome: [
        {
            name: "うさこ",
            text: "……あのときも、こんな夜だったな。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara",
            bg: "night-sky"
        },
        {
            name: "うさこ",
            text: "スマホで宇宙の動画を見て、月のことが気になって……。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "あのときは、どうして月までの距離が分かるのか、全然分からなかった。",
            speaker: "usako",
            showImgId: "img-usako-sad",
            posClass: "left-chara"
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
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "前は、分からないことがあっても、どう考えたらいいのか分からなかったんだ。",
            speaker: "usako",
            showImgId: "img-usako-sad",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "でも今は、すぐに答えが分からなくても、ちょっと考えてみようって思える。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "それって、すごい変化じゃない？",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "うん。知っていることが増えたのも嬉しいけど……。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "自分で考えられるようになったことが、もっと嬉しい。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "じゃあ、これからもいろんなことが分かるようになるかもね。",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "そうだね！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "いい顔になったな。だが、答えを覚えただけなら認めん。",
            speaker: "mineruf",
            showImgId: "img-mineruf-angry",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "その声は……あのときの！",
            speaker: "usako",
            showImgId: "img-usako-shocked",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "わしはミネルフ。お前の頑張りを試させてもらう。",
            speaker: "mineruf",
            showImgId: "img-mineruf-normal",
            posClass: "right-chara"
        },
        {
            name: "ミネルフ",
            text: "第1問。サインとは何だ。",
            speaker: "mineruf",
            showImgId: "img-mineruf-angry",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "直角三角形の「向かいの辺÷斜辺」。角度が決まれば、大きさが違っても同じ値！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "第2問。手の届かぬ月までの距離は、どう測る。",
            speaker: "mineruf",
            showImgId: "img-mineruf-angry",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "離れた2か所から月を見ると、向きが少しずれる。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "そのずれの角度と2か所の距離で三角形を作れば、計算できる！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "第3問。地球の大きさはどうだ。",
            speaker: "mineruf",
            showImgId: "img-mineruf-angry",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "えっと……影の長さを2倍して……あれ？",
            speaker: "usako",
            showImgId: "img-usako-sad",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "どうした。そこで終わりか。",
            speaker: "mineruf",
            showImgId: "img-mineruf-angry",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "……ううん。ちょっと考えてみる。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "大事なのは、影の角度の違いだ。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "角度の差が7.2度なら、1周の50分の1。2か所が南北に800km離れていれば、1周は約4万km！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "すごい！ 自分で直せた！",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "ミネルフ",
            text: "第4問。ピラミッドの高さは。",
            speaker: "mineruf",
            showImgId: "img-mineruf-angry",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "中心の真下までの距離に、見上げる角度のタンジェントをかける！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "……見事だ。自分の言葉になっている。",
            speaker: "mineruf",
            showImgId: "img-mineruf-normal",
            posClass: "right-chara"
        },
        {
            name: "ミネルフ",
            text: "だが、本番はここからだ。あの木の高さを測ってみろ。答えはどこにも書いていないぞ。",
            speaker: "mineruf",
            showImgId: "img-mineruf-normal",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "どこにも……。よし、やってみる！",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "木の根元から10m。てっぺんを見上げる角度は35度。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "10×タンジェント35度で、約7m。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "それが木の高さ？",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "ううん、目の高さの1.3mを足して、約8.3m！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "うむ。お前が自分で出した答えだ。",
            speaker: "mineruf",
            showImgId: "img-mineruf-normal",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "私、ちゃんとできるようになってたんだ……！",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "わしが教えることは少なそうだな。分からなくなったら――",
            speaker: "mineruf",
            showImgId: "img-mineruf-normal",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "月を見ればいい、でしょ？",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ミネルフ",
            text: "ふっ。その通りだ。",
            speaker: "mineruf",
            showImgId: "img-mineruf-normal",
            posClass: "right-chara"
        },
        {
            name: "うさこ",
            text: "宇宙のことも、地球のことも、まだ知らないことがいっぱいある。",
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "うさこ",
            text: "それに、宇宙以外にも、気になることがたくさんあるんだ。",
            speaker: "usako",
            showImgId: "img-usako-epiphany",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "これから、何を知りたい？",
            speaker: "bukiyokun",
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
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
        },
        {
            name: "ぶきようくん",
            text: "うさこ、眠そうだよ。",
            speaker: "bukiyokun",
            showImgId: "img-bukiyokun-hard",
            posClass: "right-chara"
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
            speaker: "usako",
            showImgId: "img-usako-normal",
            posClass: "left-chara"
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