# starters/ — 前半ハンズオン①の代替お題テンプレート

前半ハンズオン①（[docs/01-part1.md](../docs/01-part1.md)）で、自分のアイデアがすぐに思いつかないとき・もう少し手順のある題材で試したいときに使う、お題3種の指示文です。必須ではありません。

## 使い方

1. 3つから1つ選ぶ（迷ったらA）
2. 選んだフォルダのREADMEを開き、中の指示文をコピーする
3. `vibecoding-0908` を開いているClaude Codeに貼り付けて実行する（フォルダごとコピーする必要はありません）

| お題 | フォルダ | こんな人に |
|---|---|---|
| A: ポモドーロタイマー | [a-pomodoro-timer/](a-pomodoro-timer/) | 迷ったらこれ |
| B: 診断チャート | [b-shindan-chart/](b-shindan-chart/) | コンテンツを作るのが好き |
| C: 習慣トラッカー | [c-habit-tracker/](c-habit-tracker/) | データが残るアプリを作りたい |

## 宿題を詰めきれなかった人向け（後半7）

[c-habit-tracker/homework/](c-habit-tracker/homework/) に、題材「習慣トラッカー」を `tsumete` で詰め切って実装だけが残っている状態の `myapp` を丸ごと置いてあります。`CLAUDE.md`（約束）、`README.md`（仕様）、`TASKS.md`（やること）、`CONTEXT.md`（用語集）、`docs/adr/`（決定記録）の5つです。後半7で仕様に曖昧な言葉が残っていた人や着手できなかった人が、展開済みの見本を確認し、自分の書いたものを `myidea/` の今回の退避先に移してから、この5つを `myapp` に写して8へ進むためのものです。手順は [後半テキストの7](../docs/02-part2.md#詰めきれていない人向け) にあります。

## 救済版（完成状態）

お題A・B・Cそれぞれについて、完成まで作り込んだ状態を1ファイルずつ置いてあります。自分で触っていて収拾がつかなくなったときの、最後の逃げ場です。

- `starters/a-pomodoro-timer/rescue/index.html`
- `starters/b-shindan-chart/rescue/index.html`
- `starters/c-habit-tracker/rescue/index.html`

> **これは教材リポジトリ側のファイルです。** 実際の作業は `vibecoding-0908` 側で行っているはずなので、「このリポジトリを戻す」のではなく「救済版の `index.html` を、`vibecoding-0908` の `index.html` に上書きコピーしてくる」という操作になります。

### 使うタイミング

- リカバリー3手（貼る・戻す・小さくする）を2回試しても直らない
- 挙手してメンターに見てもらっても、今日の残り時間では厳しそう
- 「動く状態」が欲しいだけで、直すこと自体にこだわる必要はない場面

**「戻って進む」は今日教えている正規の技術です。** 恥ずかしいことでも失敗でもありません。

### いちばん簡単な方法: ブラウザで完成版を保存する

Gitの知識もClaude Codeの操作も要りません。自分のお題に対応するリンクを開き、出てきたコードをすべて選択してコピーし、自分の作業フォルダの `index.html` の中身を丸ごと置き換えてください。

- お題A: `https://raw.githubusercontent.com/AI-Eng-Dojo/getting-started-vibecoding/main/starters/a-pomodoro-timer/rescue/index.html`
- お題B: `https://raw.githubusercontent.com/AI-Eng-Dojo/getting-started-vibecoding/main/starters/b-shindan-chart/rescue/index.html`
- お題C: `https://raw.githubusercontent.com/AI-Eng-Dojo/getting-started-vibecoding/main/starters/c-habit-tracker/rescue/index.html`

> 置き換える前に、いまの `index.html` の名前を `index-broken.html` などに変えておくと、あとで見比べられます。その名前のファイルがすでにあれば、`index-broken-2.html` のように別の名前にします。そのあと、新しく保存したファイルを `index.html` にリネームしてください。分からなければ、ここもClaude Codeに「やっておいて」と頼んで構いません。

### Claude Codeに頼む方法

教材リポジトリを開いている必要はありません。`vibecoding-0908` を開いているClaude Codeに、そのまま次のように頼めます。⟨ ⟩は自分のお題に置き換えます。

```text
次のURLの中身を、このフォルダの index.html と入れ替えてください。
https://raw.githubusercontent.com/AI-Eng-Dojo/getting-started-vibecoding/main/starters/⟨a-pomodoro-timer⟩/rescue/index.html

先に別の名前でダウンロードし、HTMLが最後まで取得できたことを確かめてください。
失敗したら、index.html に手を加えずに止まってください。
取得できたら、いまの index.html を index-broken.html という名前でコピーしてから入れ替えてください。
index-broken.html がすでにあれば上書きせず、index-broken-2.html のように空いている番号を使い、
退避したファイルの名前を教えてください。
```

コピーが終わったら、そのまま続きを再開してください。壊れた状態は `index-broken.html`（2回目以降は番号付き）として残っているので、あとで見比べることもできます。

### 自分のPCでコマンドを直接使う場合（任意・上級者向け）

```bash
# macOS / Linux / WSL。取得に成功したときだけ、いまのファイルを日時つきの名前で退避して入れ替える
cd "⟨vibecoding-0908の絶対パス⟩" &&
curl --fail --location -o index-rescue.html https://raw.githubusercontent.com/AI-Eng-Dojo/getting-started-vibecoding/main/starters/a-pomodoro-timer/rescue/index.html &&
cp index.html "index-broken-$(date +%Y%m%d-%H%M%S).html" &&
mv index-rescue.html index.html
```

Windows（PowerShell）では次を使います。

```powershell
# まとめて貼り付けます。フォルダに移動できなければ、何も書き換えずに止まります
& {
  Set-Location -LiteralPath "⟨vibecoding-0908の絶対パス⟩" -ErrorAction Stop
  curl.exe --fail --location -o index-rescue.html https://raw.githubusercontent.com/AI-Eng-Dojo/getting-started-vibecoding/main/starters/a-pomodoro-timer/rescue/index.html
  if ($LASTEXITCODE -eq 0) {
    Copy-Item index.html "index-broken-$(Get-Date -Format yyyyMMdd-HHmmss).html" -ErrorAction Stop
    Move-Item -Force index-rescue.html index.html
  }
}
```

教材リポジトリを `git clone` している場合は、そちらの `starters/⟨お題⟩/rescue/index.html` をコピーしても同じです。`git checkout` でタグやブランチを切り替える必要はありません。

### これは「starters/を選んだ人」だけの仕組みです

自由なアイデアでハンズオン①を進めた人や、宿題・後半で自分のアプリを作っている人には、対応する救済版はありません。そちらの「戻る」手段は、今日ずっと使うリカバリー3手（貼る・戻す・小さくする）です。加えて、こまめに「いまの状態をgitでコミットして保存してください」と頼んでおけば、そのコミットに「さっき保存した状態に戻して」と頼んで戻ることもできます（保存していない場合は戻れないので、こまめな保存が前提です）。

> 運営メモ:
> - 各救済版は、対応する `starters/⟨題⟩/` を実際に完成まで作り込んだ結果を、開催回の前に `main` 上の `starters/⟨題⟩/rescue/index.html` として更新します。**Gitタグは使いません。** タグ名と文書中のURLを人手で同期する必要があり、実際に一度壊れた（案内していた3本のURLが全て404だった）ためです
> - 参照は常に `main` を指すので、リポジトリを見ればファイルの実在が確認できます。あわせて `.github/workflows/link-check.yml` が、救済版3本と教材内の外部リンクを週次とPR時に叩いて404を検出します
> - 旧タグ `rescue/handson3-a`・`-b`・`-c` は `main` から辿れない別コミットを指しています。どこからも参照していないので放置して構いませんが、整理する場合は `git push origin --delete rescue/handson3-a` などで消せます
> - raw.githubusercontent.com のリンクは**リポジトリがpublicであること**が前提です。非公開にする場合はこの方式が使えなくなるため、この節ごと見直してください
