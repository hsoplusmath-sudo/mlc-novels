/**
 * ノベルゲーム設定ファイル (novel-config.js)
 * 役割: キャラクター設定やシステム全体の初期値など, 変動するデータを一元管理する
 */

window.CHARACTER_MASTER = [
    { id: "img-usagi-happy",   src: "../../assets/chara/usagi_happy.webp",   alt: "うさぎ" },
    { id: "img-usagi-epiphany",   src: "../../assets/chara/usagi_epiphany.webp",   alt: "うさぎ（ひらめき）" },
    { id: "img-usagi-kaeru",   src: "../../assets/chara/usagi_kaeru.webp",   alt: "うさぎ（かえる）" },

    { id: "img-usako-normal", src: "../../assets/chara/usako_happy.webp", alt: "うさこ" },
    { id: "img-usako-sad",    src: "../../assets/chara/usako_sad.webp",    alt: "うさこ（悲）" },
    { id: "img-usako-shocked",   src: "../../assets/chara/usako-shocked.webp",   alt: "うさこ（衝撃）" },
    { id: "img-usako-epiphany",   src: "../../assets/chara/usako-epiphany.webp",   alt: "うさこ（ひらめき）" },

    { id: "img-hero-happy",   src: "../../assets/chara/hero_happy.webp",   alt: "ヒーロー" },
    { id: "img-bukiyokun-hard",   src: "../../assets/chara/student_hard.webp",   alt: "ぶきようくん" },
    { id: "img-sikun-happy",   src: "../../assets/chara/komainu-un_happy.webp",   alt: "シーくん" },
    { id: "img-satyan-happy",   src: "../../assets/chara/komainu-a_happy.webp",   alt: "サーちゃん" },
    { id: "img-siri-normal",   src: "../../assets/chara/siri_normal.webp",   alt: "シリー" },
    { id: "img-ryujin-normal",   src: "../../assets/chara/ryujin_normal.webp",   alt: "龍神さん" },
    { id: "img-houou-normal",   src: "../../assets/chara/houou_normal.webp",   alt: "鳳凰" },

    { id: "img-mineruf-normal",   src: "../../assets/chara/mineruf_normal.webp",   alt: "みねるふ" },
    { id: "img-mineruf-angry",   src: "../../assets/chara/mineruf_angry.webp",   alt: "みねるふ（怒）" },

    { id: "img-gotyan-normal",   src: "../../assets/chara/gotyan_normal.webp",   alt: "ごっちゃん" },
    { id: "img-zenkun-normal",   src: "../../assets/chara/zenkun_normal.webp",   alt: "ぜんくん" },
    { id: "img-toyatori-normal",   src: "../../assets/chara/toyatori_normal.webp",   alt: "トヤとり" },
    { id: "img-itushika-normal",   src: "../../assets/chara/itushika_normal.webp",   alt: "イツシカ" },

    { id: "img-maruka-normal",   src: "../../assets/chara/maruka_normal.webp",   alt: "まるか" },
    { id: "img-ebisukuzira-normal",   src: "../../assets/chara/ebisukuzira_normal.webp",   alt: "えびすくじら" },
    { id: "img-kazuzame-normal",   src: "../../assets/chara/kazuzame_normal.webp",   alt: "カズザメ" },

    { id: "img-sphinx-normal",   src: "../../assets/chara/sphinx_normal.webp",   alt: "スフィンクス" }

];

//  🎵 BGMのConfig Master

window.BGM_MASTER = [
    { id: "fraita",  src: "../../assets/bgm/bgm_france_italia.opus",
      credit: { text: "フランスって…イタリア？ / Masuo(OpenTracks)" } },
    { id: "kaeru", src: "../../assets/bgm/bgm_kaeru-piano.opus",
      credit: { text: "かえるのピアノ / こおろぎ(OpenTracks)", url: "https://opentracks.com/bgm/detail/568" } },
    { id: "namida", src: "../../assets/bgm/bgm_namidanokessyo.opus",
      credit: { text: "涙の結晶 / BGMer", url: "https://bgmer.net/music/352/" } },
    { id: "garden-party",  src: "../../assets/bgm/bgm_garden-party.mp3" },  // ★credit未確認
    { id: "escort",  src: "../../assets/bgm/bgm_escort.opus",credit: { text: "Escort / もっぴーさうんど(OpenTracks)", url: "https://opentracks.com/bgm/detail/12633" } }, 
    { id: "shizukana-tikurin",  src: "../../assets/bgm/bgm_shizukana-tikurin.mp3", credit: { text: "静かな竹林 / マニーラ(OpenTracks)", url: "https://opentracks.com/bgm/detail/23701" } }, 
    { id: "jinja-icho",  src: "../../assets/bgm/bgm_jinja-icho.mp3" , credit: { text: "神社に続くイチョウ並木 / alaki paca(OpenTracks)", url: "https://opentracks.com/bgm/detail/23026" }}, 

    { id: "sanpo",  src: "../../assets/bgm/itumonosanpomiti.mp3",
      credit: { text: "いつもの散歩道 / Merry bad ending", url: "https://commons.nicovideo.jp/material/nc426166" } },
    { id: "itukushima",  src: "../../assets/bgm/sizukanarakuen.mp3",
      credit: { text: "静かな楽園 / Merry bad ending", url: "https://commons.nicovideo.jp/material/nc125584" } },
    { id: "yukiyama",  src: "../../assets/bgm/yukiyamanoasa.mp3",
      credit: { text: "雪山の朝 / F3", url: "https://commons.nicovideo.jp/material/nc99637" } },
    { id: "yamaoku",  src: "../../assets/bgm/Flowing_River.mp3",
      credit: { text: "Flowing River / 綾河キラリ", url: "https://opentracks.com/bgm/detail/5004/download" } },
    { id: "hare-sora",  src: "../../assets/bgm/doramatic-city.mp3",
      credit: { text: "ドラマティック・シティ / 蒲鉾さちこ", url: "https://opentracks.com/bgm/detail/18241/download" } },
    { id: "kuzira-umi",  src: "../../assets/bgm/oounabara-wo-oyogu.mp3",
      credit: { text: "大海原を泳ぐ / マニーラ", url: "https://opentracks.com/bgm/detail/19410/download" } },
    { id: "egypt",  src: "../../assets/bgm/Mystery_of_Egypt.mp3",
      credit: { text: "Mystery of Egypt / ゆうり(Yuli Audio Craft)", url: "https://commons.nicovideo.jp/material/nc163924" } }

];



//  🏟️ Back ground のConfig Master
window.BG_MASTER = [
    // 職場
    { id: "pc-office", src: "../../assets/bg/bg_pc-office.webp",
      credit: { text: "siro46 / PIXTA", url: "https://pixta.jp/photo/74613171" } },
    { id: "cafe-restaurant", src: "../../assets/bg/bg_arbeit.webp"},  // ★credit未確認
    { id: "designer-room", src: "../../assets/bg/bg_designer-room.webp"},  // ★credit未確認
    { id: "stocksnap", src: "../../assets/bg/bg_stocksnap-people.webp"},  // ★credit未確認


    // 自宅
    // ★要確認: 入手元が「おそらく Canva」
    { id: "living-room", src: "../../assets/bg/bg_gorogoro.webp",
      credit: { text: "Canva で作成した画像" } },
    { id: "kitchen", src: "../../assets/bg/bg_kitchen.webp" },  // ★credit未確認

    // 娯楽
    { id: "hanabi", src: "../../assets/bg/bg_hanabi.webp" },  // ★credit未確認
    { id: "omatsuri", src: "../../assets/bg/bg_omatsuri.webp" },  // ★credit未確認
    { id: "beach", src: "../../assets/bg/bg_romaneau-beach.webp" },  // ★credit未確認

    // 学校
    { id: "classroom", src: "../../assets/bg/bg_classroom.webp",
      credit: { text: "Canva で作成した画像" } },
    { id: "class-room", src: "../../assets/bg/bg_class-room.webp",
      credit: { text: "Canva で作成した画像" } },

    { id: "school-sakura", src: "../../assets/bg/bg_school-sakura.webp" },  // ★credit未確認
    { id: "school-rouka", src: "../../assets/bg/bg_school-rouka.webp",
      credit: { text: "buritora / stock.adobe.com" } },

    // 神社
    { id: "kinjo-jinja", src: "../../assets/bg/bg_image-jinja.webp", credit: { text: "Canva で作成した画像" } },
    { id: "ryuchin-jinja", src: "../../assets/bg/ryuchin-jinja.webp", credit: { text: "製作者撮影写真" }  }, 
    { id: "sanmine-torii", src: "../../assets/bg/bg_sanmine-torii.webp",
      credit: { text: "Canva で作成した画像" } },
    { id: "itukushima-misen", src: "../../assets/bg/bg_itukushima-misen.webp",
      credit: { text: "Canva で作成した画像" } },

    // 自然
    { id: "nohara", src: "../../assets/bg/bg_nohara.webp", credit: { text: "Canva で作成した画像" } }, 
    { id: "manabiya", src: "../../assets/bg/bg_manabiya.webp", credit: { text: "Canva で作成した画像" } },
    { id: "sunny-sky", src: "../../assets/bg/bg_sunny-sky.webp", credit: { text: "Canva で作成した画像" } }, 
    { id: "night-sky", src: "../../assets/bg/bg_night-sky.webp",
      credit: { text: "AQ-taro Images / stock.adobe.com" } },

    // 山中
    { id: "sangaku-titai", src: "../../assets/bg/bg_sangaku-titai.webp",
      credit: { text: "Canva で作成した画像" } },

    // 海外
    { id: "the-ocean", src: "../../assets/bg/bg_the-ocean.webp",
      credit: { text: "Wasitt / stock.adobe.com" } },
    { id: "egypt-piramid", src: "../../assets/bg/bg_egypt-piramid.webp",
      credit: { text: "Canva で作成した画像" } }

];
