# ますレッスン ノベルゲーム（mlc-novels）

数学・数理ITの「意味が分からない」を、物語と体験を通して解消する、ますレッスンのノベルゲーム開発プロジェクトです。

## 1. プロジェクトについて

数学や数理ITを、単に公式や計算方法を覚えるものではなく、自分で考え、発見し、日常や人生とつなげる学びにすることを目指しています。

物語・キャラクター・選択肢・画像・音声などを組み合わせ、プレイヤーが楽しみながら「なぜ？」を発見できる学習体験を制作します。

## 2. 開発方針

- 数学や数理ITの考え方を、物語と体験を通して伝える
- ゲームごとのストーリーと、共通のゲームエンジンを分離する
- キャラクター・背景・音声などの素材を共通管理する
- 設定を集約し、ゲームの追加・修正をしやすくする
- GitHubでソースコードと変更履歴を管理する
- 公開先の環境に依存しすぎない構成を目指す

## 3. フォルダ構成

```text
mlc-novels/
├── index.html          # ゲームの入口
├── assets/             # 共通素材
│   ├── bg/             # 背景画像
│   ├── bgm/            # BGM・音声
│   └── chara/          # キャラクター画像
├── config/
│   └── novel-config.js # 共通設定
├── core/               # 共通エンジン・スタイル
│   ├── common-loader.js
│   ├── novel-engine.js
│   ├── novel-engine-mobile.js
│   ├── novel-style.css
│   └── novel-style-mobile.css
├── games/              # ゲームごとのファイル
│   ├── tutorial/       # チュートリアル
│   └── 10_excel/       # Excel・家計簿ゲーム
└── popup-data/         # ポップアップ用データ
```

※実際のフォルダ・ファイルは開発に応じて追加・変更します。

## 4. 主な構成要素

| 要素 | 役割 |
|---|---|
| `config/` | キャラクター・背景・音声などの共通設定 |
| `core/` | PC版・スマホ版のゲームエンジンと表示スタイル |
| `games/` | 各ゲームのHTML・ストーリー・画像 |
| `assets/` | 複数のゲームで使用する素材 |
| `popup-data/` | ポップアップで表示するデータ |

## 5. 開発環境

- HTML
- CSS
- JavaScript
- Git / GitHub
- Windows・VS Code
- iPad・LiquidLogic

ゲームはブラウザでの動作を基本とし、PC・スマートフォンでの利用を想定しています。

## 6. Gitによるバージョン管理

GitHubリポジトリ：

https://github.com/hsoplusmath-sudo/mlc-novels

- ブランチ：`main`
- 初期保存版タグ：`v1.0.0`

### 基本ルール

1. ファイルを編集する
2. 変更内容を確認する
3. コミットメッセージを記録する
4. GitHubへPushする
5. 大きな節目でタグを付け、保存版を記録する

コミットメッセージは、後から変更内容を把握できるよう、日本語で具体的に記録します。

## 7. バージョン履歴

### v1.0.0 — 初期復元版

- 共通設定ファイルを配置
- PC版・スマートフォン版の共通エンジンを配置
- キャラクター・背景・BGM素材を登録
- チュートリアルを登録
- Excel・家計簿ゲームを登録
- ポップアップ用データを登録

※READMEは、初期保存版の作成後に追加する管理文書です。`v1.0.0` タグは、タグ作成時点のソースコードを指します。

## 8. 今後の開発

- 共通設定と各ゲームの連携を整理する
- ゲームの追加・修正を容易にする
- PC版・スマートフォン版の表示を改善する
- ゲームの進捗やステージ管理を拡張する
- GitHubを活用して、安全に開発・復元できる体制を整える

---

**ますレッスン**

数学・数理ITを通して、自分で考え、自分の道を発見する学びを創る。



ますレッスンGame エンジン管理マニュアル
2026年12月9日 · @ますレッスン教室
このエンジンは、共通ファイル（core）と、ゲームごとのファイル（index.html と scenario.js）を分けて作ります。ゲームを増やすときは、共通ファイルを触らず、ゲームごとのファイルだけを作ります。
全体構成
場所
ファイル
役割
core/
common-loader.js
共通ファイルを順番に読み込む。縦画面ならスマホ版、横画面ならPC版を選ぶ。システムボタン（オート送り・文字送り・BGM・全画面）も作る
core/
novel-engine.js
PC版エンジン（横長 16:9）
core/
novel-engine-mobile.js
スマホ版エンジン（縦長 3:4）
core/
novel-common.js
PC・スマホ共通の処理。ID発行（completeStep）、絵馬の数え上げ、IDによる条件判定、ポップアップ内ボタン
core/
progress-sync.js
進捗IDの保存（LocalStorage）と、WordPressへの通知・表示切り替え
core/
novel-style.css / novel-style-mobile.css
PC版・スマホ版の見た目
config/
novel-config.js
立ち絵（CHARACTER_MASTER）、背景（BG_MASTER）、BGM（BGM_MASTER）、ポップアップ画像（POPUP_MASTER）の登録
popup-data/
jinsei.js など
解説ポップアップの中身（ML_POPUPS）の登録
games/…/ゲーム名/
index.html
そのゲームの画面（トップ画面、ボタン、読み込み）
games/…/ゲーム名/
scenario.js
そのゲームのシナリオ（window.storyFlow）
読み込みの順番
common-loader.js は、次の順番で読み込みます。順番を変えると動かなくなるので、変更するときは注意してください。
1.  CSS（縦画面ならスマホ用、横画面ならPC用）
2.  config/novel-config.js
3.  popup-data/ のファイル
4.  画像パスの補正（../../assets/… を、サイトのルート基準に直す）
5.  progress-sync.js
6.  novel-common.js
7.  ゲームエンジン（PC版またはスマホ版）
8.  背景・立ち絵・ポップアップ画像の先読み
すべて終わると、novel-engine-ready というイベントが発生します。
新しいゲームの作り方
新しいゲームは、既存のゲームのフォルダをコピーして、index.html のタイトルとボタンのルート名、scenario.js の中身を書き換えると作れます。
index.html の要点
画面のIDは、エンジンが探しているので変えないでください。
ID
役割
stage-selector
トップ画面（ステージ選択）
game-stage-area
背景と立ち絵を出す領域
game-message-window
名前とセリフの枠（chara-name-box、dialogue-text、choice-container を含む）
game-control-bar / next-scene-btn
「次へ」ボタン
game-popup-trigger-container
解説ポップアップを開くボタンの置き場
center-popup-wrap / center-popup-img
中央に出す説明画像
custom-modal-overlay
解説ポップアップの枠
ファイルの最後の方で、共通ローダーとシナリオを、この順番で読み込みます。
<audio id="novel-bgm" loop preload="auto"></audio>
<script src="../../../core/common-loader.js"></script>
<script src="./scenario.js"></script>
開始ボタンの書き方
ボタンは、エンジンの startSelectedStage を呼びます。画面の切り替えはエンジンがするので、ボタン側で表示や非表示を操作する必要はありません。
startSelectedStage(ルート名, 鍵をかけるか, パスワード, チャプター名);

startSelectedStage('jinja_normal', false, '', 'jinja');          // 通常
startSelectedStage('laststage', true, 'パスワード', 'jinja');     // パスワード付き
パスワードを間違えたとき、またはキャンセルしたときは、トップ画面のままです。パスワードはHTMLに書かれているので、ページのソースを見れば分かります。ゲームの合言葉として使い、見られて困る情報には使わないでください。
scenario.js の骨組み
チャプター名の下に、ルート名ごとのシーンの配列を置きます。
if (!window.storyFlow) { window.storyFlow = {}; }

window.storyFlow["チャプター名"] = {
  requiredEma: ["ID1", "ID2"],   // 絵馬を数えるときだけ（任意）

  start: [
    { name: "うさこ", text: "こんにちは", speaker: "usako", showImgId: "img-usako-normal", posClass: "right-chara" },
    { name: "うさこ", text: "つづきます", nextRoute: "next_route" }
  ],

  next_route: [ /* … */ ]
};
最後のシーンに nextRoute も branch も書かないと、そのルートが終わりで、「終了する」ボタンが出ます。
シーンに書ける項目
1つのシーンは、次の項目を自由に組み合わせて作ります。書かない項目は、前のシーンの状態がそのまま続きます（背景やBGMなど）。
項目
内容
例
name
名前欄に出す名前
"うさこ"
text
セリフ。HTML（<br> など）を使える
"きれいな月だね"
speaker
話している人。立ち絵のIDにこの文字を含むものを、今の立ち絵以外は隠す
"usako"
showImgId
表示する立ち絵のID（CHARACTER_MASTER）
"img-usako-normal"
posClass
立ち絵の位置
"left-chara" / "right-chara" / "center-chara"
partnerAction
もう一人の立ち絵の位置を変える、または隠す
{ id: "img-usako-normal", class: "right-chara" }
bg
背景（BG_MASTER のID、または画像のパス）
"night-sky"
bgm
BGM（BGM_MASTER のID）。"fadeout" で徐々に消す
"shizukana-tikurin"
popupImg
中央に出す説明画像（POPUP_MASTER のID）。次のシーンで指定しないと消える
"moon-distance_1"
popupLink / popupBtnText
解説ポップアップを開くボタン。popupLink が # で始まると、ML_POPUPS の中身を開く。# でないと外部リンク
"#popup-step-sine-def-detail"
nextRoute
ルートの最後のシーンに書く。次に進むルート名
"opening"
choices
選択肢（「分岐とカウンター」「選択肢の出し分け」を参照）
下を参照
count
このシーンを読んだときに、カウンターを加算する
{ lend: 1 }
branch / elseRoute
条件による分岐（ルートの最後のシーンに書く）
下を参照
completeStepId
このシーンで「次へ」を押したときに発行するID
"circle-sine_cos"
ルートの終わり方
ルートの最後のシーンで、次のどれかになります。
最後のシーンの書き方
動き
nextRoute を書く
そのルートへ進む
branch を書く
条件に合うルートへ進む（合わなければ elseRoute → nextRoute の順）
どちらも書かない
「終了する」ボタンが出て、押すとページを再読み込みする
choices を書く
選択肢を出す（「次へ」ボタンは隠れる）
分岐とカウンター
選択肢でルートを分けるのが基本です。さらに「カウンター」で選択を数えて、結果によって行き先を変えられます。カウンターは、ゲームを始めるたびに0に戻ります。
選択肢（choices）
choices: [
  { text: "貯してあげる", nextRoute: "lend", count: { kind: 1 } },
  { text: "断る", nextRoute: "refuse" }
]
選択肢を出すシーンでは、「次へ」ボタンが隠れます。選択肢ごとに、count や branch を付けられます。
カウンター（count）
ラベル名は自由に決められます。数値で指定し、未定義のラベルは0として扱います。
• シーンに count を書くと、そのシーンで「次へ」を押したときに加算されます
• 選択肢に count を書くと、その選択肢を押したときに加算されます
• コンソールで getStoryCounters() を実行すると、現在の値を確認できます
条件による分岐（branch）
branch は上から順番に判定し、最初に合ったルートへ進みます。どれにも合わないときは、elseRoute、なければ nextRoute へ進みます。
{
  text: "結果発表",
  branch: [
    { if: { kind: { gte: 3 } },          nextRoute: "good_end" },
    { if: { kind: { gte: 1, lt: 3 } },   nextRoute: "normal_end" }
  ],
  elseRoute: "bad_end"
}
ルートの最後のシーンに書くのが基本です。選択肢に直接書いて、選んだ直後に分岐させることもできます。
条件の書き方
書き方
意味
{ score: 3 }
score が 3 と等しい
{ score: { gte: 2 } }
score が 2 以上
{ score: { gte: 1, lt: 3 } }
1 以上 3 未満（同じ項目の中はすべて当てはまる）
{ a: 1, b: 1 }
a と b の両方（複数書くと AND）
{ any: [ {…}, {…} ] }
いずれか一つ（OR）
{ all: [ {…}, {…} ] }
すべて（AND）
{ not: {…} }
その条件でない（NOT）
{ has: "ID" }
そのIDを持っている（「選択肢の出し分け」を参照）
使える比較は、eq（等しい）、neq（等しくない）、gt（より大きい）、gte（以上）、lt（より小さい）、lte（以下）です。
IDによる分岐と選択肢の出し分け
保存済みの進捗IDを持っているかどうかで、分岐したり、選択肢を出し分けたりできます。条件には has を使います。判定に使うのは、そのブラウザに保存されたIDです。
IDで分岐する
branch: [
  { if: { has: "circle-sine_cos" }, nextRoute: "again_route" }
],
elseRoute: "first_route"
選択肢を出し分ける
項目
意味
showIf
条件。満たさない場合は、隠すか、🔒で表示する
locked
true にすると、条件を満たさないときに隠さず、🔒付きで押せない状態で表示する
lockedText
🔒のときに出す文章。省略すると、本来の文章に🔒が付く
choices: [
  { text: "お参りする", nextRoute: "pray" },

  // 隠す：持っていなければ出ない
  { text: "余弦の話をする", nextRoute: "secret",
    showIf: { has: "circle-sine_cos" } },

  // 🔒で表示：持っていなければ押せない
  { text: "あの話をする", nextRoute: "secret2",
    showIf: { has: ["circle-sine_cos", "ending02"] },
    locked: true, lockedText: "？？？" }
]
has の書き方
書き方
意味
{ has: "ID1" }
ID1 を持っている
{ has: ["ID1", "ID2"] }
両方持っている
{ any: [ { has: "ID1" }, { has: "ID2" } ] }
どちらかを持っている
{ not: { has: "ID1" } }
ID1 を持っていない
詰まらないための注意
全部の選択肢が条件付きだと、IDによってはゲームが進まなくなります。
全部がこの状態になると
結果
隠す（showIf のみ）
選択肢が1つも出ず、「次へ」も隠れているので進めない
🔒（locked: true）
表示はされるが、全部押せないので進めない
条件を付けない選択肢を、必ず1つ入れてください。または、「持っていない人向け」の選択肢（not を使う）を用意してください。
動作確認用のシナリオ
テスト用の短いシナリオ（scenario-test.js）があります。IDなし、片方、両方の状態で、どの選択肢が出るかを確認できます。開始は startSelectedStage('test_start', false, '', 'moon-test') です。
進捗IDと保存
進捗IDは、「ここまで進んだ」「このエンディングを見た」という記録です。ブラウザの LocalStorage に、IDをキーとして値 completed で保存されます。保存のたびに、コンソールに [Progress] 保存: ID と出ます。
IDを発行する場所
場所
書き方
保存されるタイミング
シナリオのシーン
completeStepId: "ID"
そのシーンで「次へ」を押したとき
選択肢を出すシーン
completeStepId: "ID"
選択肢のどれかを押したとき
解説ポップアップ内のボタン
class="complete-step-btn" data-step-id="ID"
ボタンを押したとき（押したあと、ポップアップは自動で閉じる）
ポップアップ内のボタンは、popup-data の html の中に書きます。data-complete-id という名前でも同じように動きます。
<button class="complete-step-btn" data-step-id="circle-sine_cos">理解した！</button>
3つとも、同じ処理（novel-common.js の completeStep）を通ります。保存したあと、絵馬の数も再計算されます。
IDの決め方
• 半角の英数字、-、_ だけを使う（将来のサーバー保存でもそのまま使える）
• 同じドメインで公開するゲームは、LocalStorage を共有する。だから、ゲームをまたいでIDを被らせない（例：ゲーム名-場面 の形）
• 一度公開したIDを変えると、遊んだ人の記録と結び付かなくなる
保存されたか確認する
ブラウザで F12 を押し、「コンソール」で次を実行すると、一覧で見られます。「アプリケーション」タブの「Local Storage」でも確認できます。
console.table({ ...localStorage })
初期化（テスト用）
localStorage.removeItem("ID")   // 1つだけ消す
ゲームをWordPressに埋め込んでいるときは、記録がゲーム側（github.io）とWordPress側の2か所にあります。コンソール上部の切り替え（top と、ゲームの index.html）で、どちらでも実行してから再読み込みします。localStorage.clear() を使うと、BGMのミュート設定なども消えるので、注意してください。
記録が消える場合
操作（Chrome）
LocalStorage
閲覧履歴だけを削除
残る
キャッシュされた画像とファイルだけを削除
残る
Cookieと他のサイトデータを削除
消える
iPhoneのSafariでは、「履歴とWebサイトデータを消去」で消えます。しばらく操作しないと、自動で消されることもあります。シークレットモードでは、閉じると消えます。会員の記録を確実に残すには、サーバー保存が必要です（「将来の拡張」を参照）。
絵馬カウント
チャプターに requiredEma を書くと、その中のIDをいくつ持っているかを、エンジンが自動で数えてカウンターに入れます。分岐の条件にそのまま使えます。
window.storyFlow["チャプター名"] = {
  requiredEma: ["ema01", "ema02", "ema03"],
  start: [ /* … */ ]
};
カウンター
意味
emaCount
requiredEma のうち、持っているIDの数
emaRequired
requiredEma の数（重複は1つとして数える）
emaComplete
全部そろっていれば 1、そうでなければ 0
// 全部そろっている人だけを、特別なルートへ
{ if: { emaComplete: 1 }, nextRoute: "true_end" }

// 2つ以上あれば
{ if: { emaCount: { gte: 2 } }, nextRoute: "half_end" }
数えるタイミングは、ゲームを始めたときと、IDを発行したときです。requiredEma を書かないチャプターでは「0 / 0」となり、emaComplete は 1 になります。使うチャプターだけに書いてください。
WordPress連携
ゲームで発行されたIDを、埋め込み先のWordPressに通知し、ページのブロックを表示・非表示にできます。ゲーム（github.io）とWordPressでドメインが違っても動きます。
仕組み
1.  ゲームでIDを発行すると、ゲームが、埋め込み先のWordPressページに通知する
2.  WordPressページの progress-sync.js が、そのIDを自分のLocalStorageに保存する
3.  ページ内の ml-show-ID や ml-hide-ID が付いたブロックを、保存済みIDに合わせて切り替える
4.  ページを開いたときも、ゲームに保存済みIDを問い合わせて反映する
通知を受け取るのは、progress-sync.js の配信元（github.io）からのメッセージだけです。
ページへの読み込み
WordPressのページに「カスタムHTML」ブロックを追加して、次の1行を貼ります。ゲームを埋め込んでいるページと、表示を切り替えるページ（エンディングリストなど）のどちらにも必要です。
<script src="https://hsoplusmath-sudo.github.io/mlc-novels/core/progress-sync.js"></script>
ブロックの表示・非表示
ブロックを選択して、「高度な設定」→「追加CSSクラス」に入力します（. は不要）。グループブロックに付けると、中身をまとめて切り替えられます。
入力
動き
ml-show-ID
IDを獲得したら表示
ml-hide-ID
IDを獲得したら非表示
カスタムHTMLの中では、data-ml-show="ID" や data-ml-hide="ID" という属性でも同じことができます。IDは大文字・小文字も一致させてください。
読み込み直後に隠したいブロックが一瞬見えるときは、WordPressの「追加CSS」に次を入れます。
[class*="ml-show-"]:not(.ml-on) { display: none !important; }
エンディングリスト
エンディングに到達すると、リストの行頭に花丸がつき、文字が変わる部品です。カスタムHTMLに貼って使います（コードは ending-list.html）。行を増やすときは、<li> をコピーして、IDを変えます。
<li><span class="ml-mark" data-ml-show="ID"></span><div class="ml-title">
  <div data-ml-hide="ID">クリア前の文章</div>
  <div class="ml-after" data-ml-show="ID">クリア後の文章<br><span class="ml-sub">コメントや <code>パスワード</code></span></div>
</div></li>
• 1行につき、IDは3か所を同じものにする
• クリア前とクリア後の文章は、どちらも自由に書ける
• ゲーム側では、そのエンディングの最後のシーンに同じIDを completeStepId で書く
動かないときの確認
確認すること
方法
読み込まれているか
公開ページのコンソールで MLProgress を入力し、{save, has, apply} が出ればOK
script タグが消えていないか
権限の低いユーザーで保存すると、script が削除されることがある。管理者で保存する
高速化プラグイン
JSをまとめたり、後で読み込んだりする設定から、progress-sync.js を除外する
IDの表記
ゲーム側・WordPress側で、大文字・小文字を含めて一致している


注意
• WordPress側でも、記録は見ている人のブラウザに保存される（別の端末へは引き継がれない）
• 非表示にした内容は、ページのソースを見れば読める。見られて困るもの（会員限定の内容など）は、この方法で隠さない
• この方法は、ページにscriptタグを置けるWordPressでだけ動く（レンタルサーバーに自分で入れたものは基本的にOK。WordPress.com はプランしだい）
