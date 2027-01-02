/**
 * 終了後アンケートのGoogleフォームを1つ作る（Google Apps Script）。
 *
 * 使い方
 *   1. https://script.google.com で「新しいプロジェクト」を作る
 *   2. このファイルの中身をすべて貼り付けて保存する
 *   3. 関数 createSurveyForm を選んで「実行」し、表示される許可画面で承認する
 *   4. 実行ログに出る「回答用URL」と「編集用URL」を控える
 *
 * 実行するたびに新しいフォームができる。
 * 質問を直すときは instructor-guide.md の「終了後アンケート」と、
 * docs/01-part1.md・docs/02-part2.md の「今日のアンケート」も合わせて直す。
 */
function createSurveyForm() {
  var form = FormApp.create('AIコーディング道場 終了後アンケート');
  form.setDescription('3分で終わります。回答は講師とメンターが読み、次回の改善に使います。名前は任意です。');

  form.addTextItem().setTitle('お名前（任意）');

  form.addMultipleChoiceItem()
    .setTitle('参加した回')
    .setChoiceValues(['前半', '後半'])
    .setRequired(true);

  form.addParagraphTextItem().setTitle('今日、何を作れましたか');

  form.addCheckboxItem()
    .setTitle('どこで詰まりましたか（複数選択）')
    .setChoiceValues([
      '前半1 オープニング',
      '前半2 Claude Code基礎',
      '前半3 作りたいアプリを考える',
      '前半4 エージェントスキルを自作する',
      '前半5 エージェントスキルとHooks',
      '前半6 まとめ・宿題の説明',
      '後半7 宿題ふりかえり',
      '後半8 MVPを決める',
      '後半9 実装',
      '後半10 確かめてプッシュする',
      '後半11 Cloudflareに公開する',
      '後半12 MCPでつなぐ',
      '後半13 成果共有',
      '後半14 クロージング',
      '詰まらなかった'
    ]);

  form.addParagraphTextItem().setTitle('どう詰まりましたか（解決していなくても構いません）');

  form.addParagraphTextItem().setTitle('聞きたかったのに聞けなかったことがあれば、その内容');

  form.addCheckboxItem()
    .setTitle('聞けなかった理由（複数選択）')
    .setChoiceValues([
      '何を聞けばよいか分からなかった',
      '進行を止めたくなかった',
      'みんなの前で聞きづらかった',
      '声をかける相手が分からなかった',
      '聞けなかったことはない'
    ])
    .showOtherOption(true);

  form.addParagraphTextItem().setTitle('次に何を試したいですか');

  form.addMultipleChoiceItem()
    .setTitle('宿題の負担感（後半の回の方のみ）')
    .setChoiceValues(['軽い', 'ちょうどよい', '重い']);

  // 新しい形式のフォームは、公開しないと回答を受け付けない
  if (form.supportsAdvancedResponderPermissions()) {
    form.setPublished(true);
  }

  Logger.log('回答用URL: ' + form.getPublishedUrl());
  Logger.log('編集用URL: ' + form.getEditUrl());
}
