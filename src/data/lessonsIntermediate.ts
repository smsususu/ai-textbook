import type { Lesson } from '../types';

export const INTERMEDIATE_LESSONS: Lesson[] = [
  {
    id: 8,
    level: 'intermediate',
    title: 'ブランチとプルリクエスト ― 本番を壊さず試す手順',
    shortTitle: 'ブランチとPR',
    durationMinutes: 7,
    goal: '本番（main）を直接いじらず、実験場（ブランチ）で試してから合流（マージ）する安全な流れが分かる。',
    whyUseful:
      'すでに公開中の自分のサイトやゲームに新機能を足すとき、本番を直接書き換えると失敗した瞬間から訪問者に壊れた画面が見えてしまいます。実験場に分けるだけで、公開中サイトを守りながら試せます。',
    diagrams: [
      {
        kind: 'branch',
        title: '本番（main）を守りながら実験する流れ',
        takeaway: '実験場（ブランチ）で試して、うまくいけば合流、失敗したら捨てるだけで本番は無傷です。',
        mainLabel: '本番（main）＝ 公開中のサイト',
        branchLabel: '実験場（ブランチ）＝ 新デザインのお試し',
        mainBefore: [
          { label: '公開版 v1', note: '安定稼働中' },
          { label: '誤字修正', note: '安全に反映済み' },
        ],
        branchSteps: [
          { label: '分岐して試作', note: '本番に影響なし' },
          { label: '画面チェック', note: 'スマホで崩れ確認' },
        ],
        outcomeSafe: 'OKならプルリクエスト（申請）→ 本番へ合流（マージ）',
        outcomeDiscard: 'ダメなら実験場をそのまま削除（本番は無傷）',
      },
      {
        kind: 'compare',
        title: '本番を直接いじる vs ブランチで試す',
        takeaway: '一人で作るサイトでも「本番と実験場を分ける」だけで公開事故を防げます。',
        columns: [
          {
            heading: '本番（main）を直接編集',
            verdict: 'bad',
            verdictLabel: '公開中が壊れやすい',
            items: [
              { label: '途中経過', detail: '作りかけの崩れた画面がそのまま公開される' },
              { label: 'やり直し', detail: 'どこを直したか探して戻す手間がかかる' },
            ],
          },
          {
            heading: 'ブランチ → PR → マージ',
            verdict: 'good',
            verdictLabel: '安心して実験できる',
            items: [
              { label: '途中経過', detail: '実験場の中だけ変わるので本番はきれいなまま' },
              { label: 'やり直し', detail: '気に入らなければブランチを閉じるだけで完了' },
            ],
          },
        ],
      },
    ],
    glossary: [
      {
        term: 'main（メイン）',
        analogy: 'お店の「表のショーウィンドウ」',
        oneLiner: '現在公開している本番バージョンを置く中心の線。',
      },
      {
        term: 'ブランチ',
        analogy: 'バックヤードの「実験テーブル」',
        oneLiner: '本番をコピーして枝分かれさせた作業場。何度失敗しても本番に響かない。',
      },
      {
        term: 'プルリクエスト（PR）とマージ',
        analogy: '「この試作を本番に出していい？」の申請と合流',
        oneLiner: '変更点を見比べて確認する手続きがPR、本番へ取り込む操作がマージ。',
      },
    ],
    miniPractice: {
      kind: 'pick',
      title: '実験がうまくいかなかったときの安全な対応',
      instruction:
        '公開中ゲームの「音をつける実験ブランチ」を作りましたが、思ったより画面が重くなったので中止したいです。どうすればいい？',
      options: [
        {
          id: 'a',
          label: '実験ブランチを合流（マージ）せずにそのまま捨てる（閉じる）',
          isBest: true,
          feedback: '正解です！本番（main）には一切触れていないので、実験ブランチを捨てるだけで綺麗に元通りです。',
        },
        {
          id: 'b',
          label: '一度本番へ合流してから、本番のファイルを1行ずつ手作業で消す',
          isBest: false,
          feedback: 'わざわざ壊れた変更を本番に入れる必要はありません。実験場で止めるのがブランチの最大の利点です。',
        },
        {
          id: 'c',
          label: 'リポジトリごと全部消して最初から作り直す',
          isBest: false,
          feedback: '箱ごと消すと本番まで消えてしまいます。失敗したブランチだけ手放せば大丈夫です。',
        },
      ],
    },
    promptTemplate: {
      title: 'プルリクエストの確認チェックをAIに手伝ってもらう依頼文',
      scene: '実験ブランチの変更を本番へ合流（マージ）する前に見直したいとき',
      body: `公開中サイトへの改修を実験ブランチで作りました。
本番（main）に合流する前に、次の変更メモに問題がないか初心者にも分かる言葉で点検してください。

確認してほしい点：
1. 既存のページが壊れそうな危ない変更がないか
2. スマホ画面で見切れそうな点はないか
3. プルリクエストに貼る「変更内容の要約（3行）」を作ってほしい

<今回の変更メモ>
[ここにAIと変えた内容を書く]
</今回の変更メモ>`,
      keyTakeaway: '本番（main）は直接いじらず、実験場（ブランチ）で試してPRで確認してから合流する。',
    },
    quiz: {
      question: '一人だけで自分のサイトを運営している場合でも、ブランチとプルリクエスト（PR）を使う一番の利点はどれですか？',
      correctOptionId: 'a',
      options: [
        {
          id: 'a',
          label: '公開中の本番サイトを壊さずに新機能を試せ、合流前に変更箇所を一目で振り返れるから',
          explanation:
            '個人運営でも本番を守る安全網になります。失敗しても実験ブランチを捨てるだけで本番は無傷です。',
        },
        {
          id: 'b',
          label: 'ブランチを作らないとGitHubのアカウントが停止されるから',
          explanation:
            'アカウントが停止されることはありません。作品を壊さず安全に育てるための便利な仕組みです。',
        },
        {
          id: 'c',
          label: 'ブランチをたくさん作るほどサイトの表示速度が速くなるから',
          explanation:
            'ブランチは作業を分ける仕組みであり表示速度とは無関係です。使い終わったら整理して消します。',
        },
      ],
    },
    reviewQuestion: {
      question: '実験用ブランチで試した機能がうまくいかなかったとき、一番安全な対処は？',
      options: [
        { id: 'a', label: '本番に合流せず、そのブランチを捨てるだけ' },
        { id: 'b', label: '一度本番に合流してから書き直す' },
      ],
      correctOptionId: 'a',
      explanation: 'ブランチは実験場なので、うまくいかなければ合流せずに閉じるだけで本番は無傷です。',
    },
  },
  {
    id: 9,
    level: 'intermediate',
    title: 'IssueとREADME ― 伝票と表紙の説明書で迷わない',
    shortTitle: 'IssueとREADME',
    durationMinutes: 5,
    goal: '直したいことはIssue（修理伝票）、作品の案内と約束はREADME（表紙の説明書）に分けて整理できる。',
    whyUseful:
      '自分のサイトやゲームを数週間ぶりに開くと「次どこを直す予定だったか」「何を大事にして作ったか」を忘れがちです。IssueとREADMEに分けて置くと、未来の自分もAIも迷わず作業を再開できます。',
    diagrams: [
      {
        kind: 'compare',
        title: 'README（表紙の説明書）と Issue（修理・要望伝票）の使い分け',
        takeaway: 'ずっと変わらない案内はREADMEへ、1つずつ片づけるタスクはIssueへ分けて置きます。',
        columns: [
          {
            heading: 'README.md（表紙の説明書）',
            verdict: 'good',
            verdictLabel: '全体の案内・ルール',
            items: [
              { label: '書くこと', detail: '何の作品か／使い方／守りたい方針' },
              { label: '役割', detail: '初めて見る人・久しぶりの自分への案内板' },
              { label: 'AIへの効果', detail: '冒頭に渡すとAIが作品の前提を一発で理解' },
            ],
          },
          {
            heading: 'Issue（修理依頼の伝票）',
            verdict: 'neutral',
            verdictLabel: '1件ずつのやること',
            items: [
              { label: '書くこと', detail: '「スマホでボタンが小さい」「第2面を足す」' },
              { label: '役割', detail: '思いついた改善・不具合を1枚ずつ記録' },
              { label: '終わったら', detail: '直したら伝票を閉じる（クローズ）' },
            ],
          },
        ],
      },
      {
        kind: 'flow',
        title: 'IssueをAIへの依頼文にそのまま活かすサイクル',
        takeaway: '1つのIssueに「困っていること1つ」だけ書くと、AIへの依頼もぶれずに終わります。',
        steps: [
          { label: '1. 気づいたことをIssueに1件メモ', sublabel: '「結果画面の文字がスマホで見切れる」', role: 'normal' },
          { label: '2. READMEの前提＋Issue1件をAIに渡す', sublabel: '1回の依頼で1つの伝票だけ片づける', role: 'accent' },
          { label: '3. 直ったら動作確認してIssueを閉じる', sublabel: '解決した履歴がそのまま成長記録になる', role: 'safe' },
        ],
      },
    ],
    glossary: [
      {
        term: 'README（リードミー）',
        analogy: '箱のフタ裏に貼る「表紙の説明書」',
        oneLiner: '作品の目的・使い方・ルールをまとめた案内ファイル。箱を開くと最初に表示される。',
      },
      {
        term: 'Issue（イシュー）',
        analogy: '1件ずつの「修理依頼・改善伝票」',
        oneLiner: '直したい不具合や足したいアイデアを1つずつ書き留め、終わったら閉じるメモ。',
      },
    ],
    miniPractice: {
      kind: 'sort',
      title: 'これはREADMEに書く？Issueに書く？',
      instruction: '自分のWebサイト運営メモを、ふさわしい置き場所へ仕分けてみましょう。',
      categoryA: 'README（説明書）',
      categoryB: 'Issue（伝票）',
      items: [
        {
          id: 'i1',
          text: 'このサイトは無料の計算練習アプリです。個人情報は収集しません。',
          correct: 'A',
          reason: '作品全体の紹介と約束事なので、常に目に入るREADMEに書きます。',
        },
        {
          id: 'i2',
          text: 'ダークモードのとき、戻るボタンの文字が少し見えにくいので直す',
          correct: 'B',
          reason: '解決したら閉じる個別の修正タスクなのでIssueに1件として登録します。',
        },
        {
          id: 'i3',
          text: '「やさしい問題」コースを追加するアイデア',
          correct: 'B',
          reason: '今後やりたい機能追加の1項目なのでIssueに置いておくと忘れません。',
        },
      ],
    },
    promptTemplate: {
      title: '自分の作品用READMEをAIに作ってもらう依頼文',
      scene: 'リポジトリの表紙となる説明書を分かりやすく整えたいとき',
      body: `私の公開作品のリポジトリに置く「README.md」を作成してください。
専門用語は避け、初めて見る人にも30秒で伝わる構成にしてください。

入れてほしい見出し：
1. この作品でできること（3行以内）
2. 使い方（3ステップ）
3. 大切にしているルール（無料・ログイン不要・データ保存先など）

<作品メモ>
[ここに作品の概要を書く]
</作品メモ>`,
      keyTakeaway: 'ずっと残る案内はREADME、1つずつ片づける修正はIssueに分けるとAIにも伝えやすい。',
    },
    quiz: {
      question: 'AIにサイト修正を頼むとき、複数の要望をまとめて1つのIssueに書くより「1つのIssueに1つの用件」で分ける方がよい理由はどれですか？',
      correctOptionId: 'c',
      options: [
        {
          id: 'a',
          label: 'Issueの数が多いほど検索順位が上がるから',
          explanation:
            'Issueの件数と検索順位は無関係です。作業範囲を整理して修正ミスを減らすのが目的です。',
        },
        {
          id: 'b',
          label: '1つのIssueに書ける文字数が50文字までと決まっているから',
          explanation:
            '文字数制限ではなく、1回の変更範囲を小さく保って確認しやすくすることが目的です。',
        },
        {
          id: 'c',
          label: 'AIへの依頼範囲が明確になり、動作確認とやり直しが簡単になるから',
          explanation:
            '1件ずつ小さく切ると、AIの精度が上がるうえ「どこで崩れたか」もすぐ見つけられます。',
        },
      ],
    },
    reviewQuestion: {
      question: '作品全体の目的や約束事を書いておく「表紙の説明書」ファイルの名前は？',
      options: [
        { id: 'a', label: 'README（README.md）' },
        { id: 'b', label: 'Issue' },
      ],
      correctOptionId: 'a',
      explanation: '全体の案内はREADME、1件ごとの修理や改善タスクはIssueに分けて管理します。',
    },
  },
  {
    id: 10,
    level: 'intermediate',
    title: 'Cloudflareとは何か ― 住所・案内板・配達の境界',
    shortTitle: 'Cloudflareとは何か',
    durationMinutes: 7,
    goal: 'ドメイン・DNS・CDN、そして「手元の端末と外部クラウドの境界」を身近な例えで説明できる。',
    whyUseful:
      'サイトを本格的に公開しようとすると必ず出てくるのが「Cloudflare・ドメイン・DNS・サーバー」という言葉です。名前を暗記するのではなく、郵便や店舗の仕組みに置き換えると一度で全体像がつかめます。',
    diagrams: [
      {
        kind: 'flow',
        title: 'URLを開いて画面が届くまでの3つの役割',
        takeaway: '住所（ドメイン）を案内板（DNS）で引き、最寄りの配達拠点（CDN）から素早く届けます。',
        steps: [
          { label: '1. ドメイン（お店の住所・屋号）', sublabel: '例：example.jp — 覚えやすい名前', role: 'navy' },
          { label: '2. DNS（インターネットの電話帳・案内板）', sublabel: '「その住所の建物はどこ？」を瞬時に案内', role: 'accent' },
          { label: '3. CDN（世界中の最寄り配達所 ＝ Cloudflare）', sublabel: '近い拠点から届けるので速く、不審な訪問も防ぐ', role: 'safe' },
        ],
      },
      {
        kind: 'layers',
        title: '自分のスマホ／PC と クラウド（外部サーバー）の境界',
        takeaway: 'ブラウザに届くものは「誰でも中身を見られる」、クラウドの裏側は「外から見えない」境界があります。',
        boundaryLabel: 'インターネットの境界線',
        layers: [
          {
            name: '手元側（スマホ・ブラウザ）',
            analogy: 'お客さんの手に渡ったチラシ',
            contents: ['表示されたHTML・デザイン・画面の動き', '誰でも中身を覗けるので秘密は置かない'],
            tone: 'warn',
          },
          {
            name: '外部側（クラウド・サーバー）',
            analogy: '鍵のかかったバックヤード・倉庫',
            contents: ['AIの計算・設定済みの秘密鍵・保管データ', '事業者ごとの利用規約と安全設定で守られる'],
            tone: 'navy',
          },
        ],
      },
    ],
    glossary: [
      {
        term: 'ドメイン',
        analogy: 'インターネット上の「住所・看板」',
        oneLiner: 'example.com のような、世界に1つだけのサイトの名前。',
      },
      {
        term: 'DNS',
        analogy: '住所から場所を教える「案内板・電話帳」',
        oneLiner: 'ドメイン名を入力したとき、正しいサーバーの場所へ誘導する仕組み。',
      },
      {
        term: 'CDN（Cloudflareなど）',
        analogy: '全国にある「最寄りの配送センター＋警備員」',
        oneLiner: '訪問者に近い場所からサイトを届けて速くし、同時に攻撃からも守る仕組み。',
      },
    ],
    miniPractice: {
      kind: 'sort',
      title: 'これは「手元（ブラウザ）」と「外部（クラウド）」のどちら？',
      instruction: 'サイトを見たりAIチャットを使うときの処理が、どちら側にあるか仕分けてみましょう。',
      categoryA: '手元側（ブラウザ）',
      categoryB: '外部側（クラウド・サーバー）',
      items: [
        {
          id: 'c1',
          text: 'AIチャットに文章を送ったあと、返事を作るための計算',
          correct: 'B',
          reason: 'AIの頭脳はスマホの中ではなく外部事業者のクラウドサーバー上で動いています。',
        },
        {
          id: 'c2',
          text: 'この教科書の進捗を保存しているブラウザ内の localStorage',
          correct: 'A',
          reason: 'localStorageはあなたの端末のブラウザ内だけに保存され、外部サーバーへは送られません。',
        },
        {
          id: 'c3',
          text: 'Webページとして画面に届いたHTMLやJavaScriptのコード',
          correct: 'A',
          reason: '画面に表示するために手元のブラウザへ届いているため、詳しい人なら誰でも中身を見られます。',
        },
      ],
    },
    promptTemplate: {
      title: '専門用語だらけの案内を身近な例えで翻訳してもらう依頼文',
      scene: 'Cloudflareやドメイン設定のヘルプ画面が難しくて読めないとき',
      body: `以下のWeb公開・クラウドに関する説明文を、プログラミングが苦手な人向けに翻訳してください。

条件：
・専門用語ごとに「身近な例え」を1つ添える
・「自分の端末側」と「外部サーバー側」のどちらの話かを明記する
・今すぐ自分がやるべき行動だけ3行以内でまとめる

<分かりにくい説明文>
[ここにヘルプやエラー文を貼る]
</分かりにくい説明文>`,
      keyTakeaway: 'ドメイン＝住所、DNS＝案内板、CDN＝最寄り配達所＋警備。ブラウザに届く情報に秘密は置かない。',
    },
    quiz: {
      question: '「Webページの画面を動かすHTMLやJavaScriptの中に、大切なパスワードや秘密の鍵を書いてはいけない」一番の理由はどれですか？',
      correctOptionId: 'b',
      options: [
        {
          id: 'a',
          label: '文字数が増えてページの表示が1秒遅くなるから',
          explanation:
            '速度ではなくセキュリティの致命的な問題です。ブラウザへ届くファイルは誰でも中身を確認できます。',
        },
        {
          id: 'b',
          label: '画面を表示するためにファイル自体が閲覧者のブラウザへ届くため、誰でも中身を読めてしまうから',
          explanation:
            '手元へ届くコードは配るチラシと同じです。秘密情報は必ず外部サーバー側の金庫に置きます。',
        },
        {
          id: 'c',
          label: 'Cloudflareを使うとパスワードが自動で別の言葉に書き換わるから',
          explanation:
            '自動で書き換わるわけではありません。ブラウザ側コードに秘密を書かないこと自体が基本原則です。',
        },
      ],
    },
    reviewQuestion: {
      question: 'ドメイン名から正しいサーバーの場所を教えてくれる「インターネットの案内板」は？',
      options: [
        { id: 'a', label: 'DNS' },
        { id: 'b', label: 'CSV' },
      ],
      correctOptionId: 'a',
      explanation: 'ドメインが住所、DNSがその場所を案内する電話帳・案内板の役割です。',
    },
  },
  {
    id: 11,
    level: 'intermediate',
    title: '独自ドメインで公開する ― 自分の住所でサイトを出す',
    shortTitle: '独自ドメイン公開',
    durationMinutes: 6,
    goal: 'GitHubの箱とCloudflare Pagesをつなぎ、自分の独自ドメインでサイトを公開する全体像が分かる。',
    whyUseful:
      '最初は無料の「〇〇.github.io」で十分ですが、長く続ける自分の代表作サイトには「自分の住所（独自ドメイン）」を持つと信頼感が高まり、引っ越ししてもURLを変えずに済みます。',
    diagrams: [
      {
        kind: 'flow',
        title: '独自ドメインで公開する4ステップ（自動更新の仕組み）',
        takeaway: '一度つなげておけば、あとはGitHubにセーブするだけで独自ドメインのサイトが自動更新されます。',
        steps: [
          { label: '1. 独自ドメインを取得する', sublabel: '自分の覚えやすい住所（例：my-works.jp）を用意', role: 'normal' },
          { label: '2. GitHubの箱をCloudflare Pagesへつなぐ', sublabel: '「この箱の中身を公開して」と指定', role: 'navy' },
          { label: '3. 案内板（DNS）で住所と公開先を結びつける', sublabel: 'Cloudflare管理なら自動で整うことが多い', role: 'accent' },
          { label: '4. 鍵マーク（HTTPS）が付いて公開完了', sublabel: '次回からはGitHubを更新するだけで自動反映', role: 'safe' },
        ],
      },
      {
        kind: 'compare',
        title: '無料サブドメイン（github.io）vs 独自ドメイン',
        takeaway: '試作や練習は無料URLで始め、代表作として育てたいタイミングで独自ドメインへ進めます。',
        columns: [
          {
            heading: '無料URL（〜.github.io）',
            verdict: 'neutral',
            verdictLabel: 'まず試すのに最適',
            items: [
              { label: '費用', detail: 'ずっと0円ですぐ始められる' },
              { label: '特徴', detail: 'URLにサービス名が入る・サブパス形式' },
            ],
          },
          {
            heading: '独自ドメイン（自分の住所）',
            verdict: 'good',
            verdictLabel: '長く育てる代表作に',
            items: [
              { label: '費用', detail: '年額の住所維持費のみ（公開自体は無料枠あり）' },
              { label: '特徴', detail: 'サービスを引っ越しても同じURLを使い続けられる' },
            ],
          },
        ],
      },
    ],
    glossary: [
      {
        term: '独自ドメイン',
        analogy: '賃貸ではなく「自分の名義の住所」',
        oneLiner: '他社サービス名が入らない自分専用のURL。引っ越しても住所を変えずに済む。',
      },
      {
        term: 'Cloudflare Pages',
        analogy: 'GitHubの箱を自動で展示してくれる高速ギャラリー',
        oneLiner: 'GitHubと連携し、更新のたびに自動で独自ドメインへ反映してくれる公開基盤。',
      },
      {
        term: 'HTTPS（鍵マーク）',
        analogy: '中身が覗かれない封筒でのやり取り',
        oneLiner: 'サイトと訪問者の通信を暗号化する仕組み。Cloudflare等で自動的に有効化される。',
      },
    ],
    miniPractice: {
      kind: 'checklist',
      title: '独自ドメイン公開の前後チェックリスト',
      instruction: '自分の代表作サイトを独自ドメインで出すとき、確認すべき4項目をタップして確かめましょう。',
      checks: [
        'まずGitHub Pages等の無料URLで、スマホ375pxでも崩れないことを確認した',
        'ドメイン名に個人を特定される本名や住所を入れていないか確認した',
        '公開後、ブラウザのURL欄に保護（https://）が表示されることを確認した',
        '更新テストとして1行直してコミットし、自動で反映されるか確かめた',
      ],
      completionNote: 'この4点を押さえれば、独自ドメイン公開の全体手順で迷うことはありません。',
    },
    promptTemplate: {
      title: '独自ドメイン公開でつまずいたときに状況を整理して聞く依頼文',
      scene: 'ドメインを結びつけたのに表示されない・エラーが出たとき',
      body: `GitHubリポジトリとCloudflare Pagesをつないで独自ドメイン公開を進めています。
以下の状況から、考えられる原因を確率の高い順に3つ挙げ、確認する順番を初心者向けに教えてください。

・やりたいこと：[例：my-site.example で自分のサイトを表示したい]
・今の症状：[例：画面に「見つかりません」と出る／反映されない]
・最後にやった操作：[例：10分前にDNS設定を保存した]
※パスワードや秘密鍵は記載していません`,
      keyTakeaway: 'GitHub（箱）→ Cloudflare Pages（展示）→ 独自ドメイン（住所）をつなぐと自動更新サイトになる。',
    },
    quiz: {
      question: '自分の代表作サイトに「独自ドメイン」を使う長期的なメリットとして正しいものはどれですか？',
      correctOptionId: 'a',
      options: [
        {
          id: 'a',
          label: '将来、公開に使うホスティング先を引っ越しても、訪問者に案内した同じURLを使い続けられる',
          explanation:
            '案内板（DNS）の行き先を変えるだけで引っ越しできるため、広めたURLを長く資産として育てられます。',
        },
        {
          id: 'b',
          label: '独自ドメインさえ買えば、HTMLファイルを用意しなくても自動でサイトの中身が完成する',
          explanation:
            'ドメインはあくまで住所です。そこに展示する作品（GitHubリポジトリ等）は別途用意してつなぎます。',
        },
        {
          id: 'c',
          label: '独自ドメインにすると、誤った情報を書いてもAIが自動で修正してくれる',
          explanation:
            'ドメインは住所の仕組みであり自動修正機能はありません。内容の検証は人間が行います。',
        },
      ],
    },
    reviewQuestion: {
      question: '独自ドメインを持つ長期的なメリットとして正しいのは？',
      options: [
        { id: 'a', label: '公開先を引っ越しても同じURLを使い続けられる' },
        { id: 'b', label: 'ファイルを作らなくてもサイトが自動生成される' },
      ],
      correctOptionId: 'a',
      explanation: '案内板（DNS）の行き先を変えるだけで済むため、長く使う代表作ほど価値が高まります。',
    },
  },
  {
    id: 12,
    level: 'intermediate',
    title: 'API ― サービス同士が話す窓口と権限確認',
    shortTitle: 'APIと権限確認',
    durationMinutes: 6,
    goal: 'API＝サービス同士が話す窓口と理解し、アプリ連携時に「読み取りのみか・編集も含むか」を確認できる。',
    whyUseful:
      'AIチャットにクラウドのメモやカレンダーを連携させる機能が当たり前になっています。裏側で動くAPIと権限の仕組みを知らないまま「すべて許可」を押すと、意図しない削除や送信につながる恐れがあります。',
    diagrams: [
      {
        kind: 'flow',
        title: 'APIはサービス同士がやり取りする「専用の注文窓口」',
        takeaway: '人が画面をコピペする代わりに、アプリ同士が決まった形式で頼みごとを受け渡す窓口がAPIです。',
        steps: [
          { label: '自分のアプリ／AIサービス', sublabel: '「このメモを読んで要約したい」と窓口へ依頼', role: 'navy' },
          { label: 'API（サービス同士の窓口）', sublabel: '合言葉（認証）と許可範囲（権限）を確認して通す', role: 'accent' },
          { label: '連携先のサービス（ドライブ等）', sublabel: '許可された範囲のデータだけを返す', role: 'safe' },
        ],
      },
      {
        kind: 'compare',
        title: '連携確認画面で必ず見る「権限（スコープ）」の違い',
        takeaway: '最初は「読み取りのみ（見るだけ）」にとどめ、書き込みや削除の権限は必要になるまで渡しません。',
        columns: [
          {
            heading: '読み取り専用（Read Only）',
            verdict: 'good',
            verdictLabel: '被害が小さく安全',
            items: [
              { label: 'できること', detail: '資料を見る・検索する・要約する' },
              { label: 'できないこと', detail: 'ファイルの書き換え・削除・勝手な送信' },
            ],
          },
          {
            heading: '作成・更新・削除あり（Write）',
            verdict: 'bad',
            verdictLabel: '慎重に判断が必要',
            items: [
              { label: 'できること', detail: '下書き作成・上書き・メール送信・削除' },
              { label: '注意点', detail: '本当に必要か確認し、使わなくなったら連携解除' },
            ],
          },
        ],
      },
    ],
    glossary: [
      {
        term: 'API',
        analogy: 'レストランの「注文窓口・ウェイター」',
        oneLiner: 'アプリやサービス同士が決まった手順でデータを受け渡すための専用窓口。',
      },
      {
        term: '権限（スコープ）',
        analogy: '合鍵で開けられる部屋の範囲',
        oneLiner: '連携先アプリに「見るだけ」を許すか「編集・削除」まで許すかの範囲設定。',
      },
      {
        term: 'チャット版とAPI版の違い',
        analogy: '食べ放題の定額プラン vs 食べた分だけの従量精算',
        oneLiner: 'WebチャットとAPIは料金体系（文字量ごとの従量課金）やデータ学習ルールが別枠になることが多い。',
      },
    ],
    miniPractice: {
      kind: 'pick',
      title: '連携許可画面が出たときの安全な判断',
      instruction:
        '「自分のメモを要約するだけ」の便利なAI連携ツールをつなごうとしたら、確認画面に「すべてのファイルの削除とメール送信を許可」と出てきました。どう対応しますか？',
      options: [
        {
          id: 'a',
          label: '要約だけなら削除や送信の権限は不要なので、許可せず連携をやめる',
          isBest: true,
          feedback: '正解です！目的に対して広すぎる権限を求める連携は断るのが安全の原則です。',
        },
        {
          id: 'b',
          label: '早く試したいので細かい説明を読まず「すべて許可」を押す',
          isBest: false,
          feedback: '不要な削除・送信権限を渡してしまうと、不具合や不正利用が起きたときの被害が大きくなります。',
        },
        {
          id: 'c',
          label: '一度すべて許可してから、いつか時間があるときに見直す',
          isBest: false,
          feedback: '連携は後から忘れがちです。つなぐ瞬間に「必要最小限の権限か？」を見る習慣が一番効きます。',
        },
      ],
    },
    promptTemplate: {
      title: '外部アプリ連携の権限画面を読み解く依頼文',
      scene: '連携時の英語や専門的な権限一覧が分かりにくいとき',
      body: `あるAIツールを外部サービスと連携しようとしたら、以下の権限を求められました。
プログラミングが苦手な人向けに、次の3点を教えてください。

1. 「見るだけ（読み取り）」か「変更・送信・削除も含む」か
2. 私の目的（[例：メモを要約するだけ]）に対して広すぎる権限はあるか
3. 安全に使うための注意点

<表示された権限リスト>
[ここに画面に表示された権限名を貼り付ける]
</表示された権限リスト>`,
      keyTakeaway: 'API連携は「目的どおりの最小権限か（見るだけ vs 変更・削除）」を許可前に必ず確認する。',
    },
    quiz: {
      question: 'AIサービスに外部のクラウドドライブやアプリを連携（コネクタ接続）するとき、最も大切な安全習慣はどれですか？',
      correctOptionId: 'b',
      options: [
        {
          id: 'a',
          label: 'あとで困らないよう、最初から「読み取り・編集・削除」をすべて許可しておく',
          explanation:
            '広すぎる権限を渡すと、誤動作や攻撃が起きたときに大切なファイルが消える危険があります。',
        },
        {
          id: 'b',
          label: '「読み取りのみ」か「作成・更新・削除も含む」かを確認し、不要な連携は定期的に解除する',
          explanation:
            '目的に見合う最小権限だけを許可し、使わない連携を切っておくことで安全に便利さを活かせます。',
        },
        {
          id: 'c',
          label: '月額のAIチャットプランに入っていれば、API連携も必ず追加料金0円になると思い込む',
          explanation:
            'WebチャットとAPIは課金体系（従量課金）や学習設定が別枠のことが多く、事前の確認が必要です。',
        },
      ],
    },
    reviewQuestion: {
      question: 'サービス同士をAPIで連携するとき、許可画面で最初に確認すべきポイントは？',
      options: [
        { id: 'a', label: '「読み取りのみ」か「作成・更新・削除も含むか」の権限範囲' },
        { id: 'b', label: 'アイコンの色が自分の好みかどうか' },
      ],
      correctOptionId: 'a',
      explanation: '目的に対して必要最小限の権限（できれば読み取りのみ）に絞るのが安全の基本です。',
    },
  },
  {
    id: 13,
    level: 'intermediate',
    title: '鍵の安全 ― APIキーを守る絶対ルール',
    shortTitle: '鍵の安全（APIキー）',
    durationMinutes: 7,
    specialNotice: '公開前は必須',
    goal: 'APIキーをコードやGitHubに直書きせず、強制利用上限と漏洩時の即再発行ルールを徹底できる。',
    whyUseful:
      'AI機能入りのアプリやサイトを公開するとき、誤ってAPIキーを公開コードに書いてしまうと、数分で第三者に悪用され高額な請求が発生する事故が実際に起きています。公開前に必ず押さえる最重要回です。',
    diagrams: [
      {
        kind: 'compare',
        title: 'APIキーの置き場所：絶対NG vs 安全な管理',
        takeaway: 'APIキーは「暗証番号つきのクレジットカード」と同じ。公開される箱には絶対に置きません。',
        columns: [
          {
            heading: '絶対NG（即流出する場所）',
            verdict: 'bad',
            verdictLabel: '数分で悪用される',
            items: [
              { label: 'HTMLやJSに直書き', detail: '訪問者のブラウザから丸見えになる' },
              { label: 'GitHubへコミット', detail: '履歴に残るため、後から消しても危険' },
              { label: 'SNSやスクショに写り込み', detail: '文字列が見えた瞬間に使われてしまう' },
            ],
          },
          {
            heading: '安全な置き場所（サーバー側）',
            verdict: 'good',
            verdictLabel: '外から見えない金庫',
            items: [
              { label: '環境変数・Secrets', detail: 'Cloudflareなどの暗号化金庫に別保管' },
              { label: '利用上限（Hard Limit）', detail: '上限額で自動停止する設定を必ず入れる' },
              { label: '漏れたら即失効', detail: '気づいたら迷わず削除して新しく発行' },
            ],
          },
        ],
      },
      {
        kind: 'flow',
        title: 'もしAPIキーをうっかり公開してしまったときの30秒対応',
        takeaway: 'コードを書き直すより先に「鍵を無効化（削除）」するのが最優先です。',
        steps: [
          { label: '1. サービス管理画面で漏れた鍵を即「削除／無効化」', sublabel: '何よりも先に止血する（最優先）', role: 'warn' },
          { label: '2. 請求履歴・利用量に不審な急増がないか確認', sublabel: '上限設定があれば被害を最小限に止められる', role: 'accent' },
          { label: '3. 新しい鍵を発行し、Secrets（金庫）へ入れ直す', sublabel: '二度とコードやGitHubに書かない', role: 'safe' },
        ],
      },
    ],
    glossary: [
      {
        term: 'APIキー',
        analogy: '利用枠つきの「クレジットカード番号」',
        oneLiner: '「あなたが使ってよい」と証明する秘密の文字列。他人に渡るとあなたの請求で使われる。',
      },
      {
        term: '環境変数 / Secrets',
        analogy: 'コードの外に置く「鍵付き金庫」',
        oneLiner: 'プログラム本体とは切り離して、サーバー側の管理画面だけに安全に保管する仕組み。',
      },
      {
        term: '強制利用上限（Hard Limit）',
        analogy: '上限でピタッと止まるストッパー',
        oneLiner: '通知メールだけでなく、設定額に達したら通信自体を自動で止めて高額請求を防ぐ機能。',
      },
    ],
    miniPractice: {
      kind: 'checklist',
      title: '【公開前は必須】鍵の安全チェックシート',
      instruction: 'AIや外部サービスを使うサイトを公開する前に、必ず確認する4項目をチェックしましょう。',
      checks: [
        'HTML・JavaScript・GitHubのどこにもAPIキーを直書きしていない',
        '「通知メール」だけでなく、自動で止まる「強制利用上限」を設定した',
        '鍵はサーバー側の環境変数（Secrets）だけに保管する設計になっている',
        '万が一漏れたとき「まず管理画面で即無効化→再発行」する手順を把握した',
      ],
      completionNote: 'この4点を守れれば、高額請求につながる致命的な事故を確実に防げます。',
    },
    promptTemplate: {
      title: '公開前に「秘密情報が混ざっていないか」AIに点検してもらう依頼文',
      scene: '作ったファイルをGitHubへ上げる前の安全チェックをしたいとき',
      body: `これから以下のコードをGitHubに公開しようとしています。
安全に公開できるか、次の観点で点検してください。

確認項目：
1. APIキー・トークン・パスワードなどの秘密情報が直書きされていないか
2. ブラウザ側から直接外部の有料APIキーを呼ぶ危ない作りになっていないか
3. もし危険な箇所があれば「なぜ危ないか」と「サーバー側Secretsへ逃がす直し方」を初心者向けに説明する

※実際の秘密鍵の文字列はすでに伏せ字（DUMMY_KEY）に置き換えています。`,
      keyTakeaway: '【公開前は必須】APIキーは直書きしない・強制上限をかける・漏れたら即無効化して再発行。',
    },
    quiz: {
      question: '自分のPCで作ったテスト用HTMLにAPIキーを直書きしたまま、うっかり公開GitHubリポジトリへコミットしてしまいました。一番最初に取るべき行動はどれですか？',
      correctOptionId: 'a',
      options: [
        {
          id: 'a',
          label: 'すぐにAPI提供元の管理画面を開き、そのAPIキーを無効化（削除）してから新しく発行し直す',
          explanation:
            '公開数分で自動収集される恐れがあります。履歴を直すより先に、管理画面で鍵を止めるのが最優先です。',
        },
        {
          id: 'b',
          label: '次のコミットでキーの行だけ消して上書きすれば、誰にも見えないのでそのまま使い続ける',
          explanation:
            'GitHubは過去のセーブ履歴が残るため、行を消しても鍵が見えます。必ず管理画面側で失効させます。',
        },
        {
          id: 'c',
          label: '月額通知アラートのメール設定をしているから、請求が来たら止めれば大丈夫と様子を見る',
          explanation:
            '通知メールは通信を止めません。漏洩が分かった時点で即座に鍵を無効化するのが鉄則です。',
        },
      ],
    },
    reviewQuestion: {
      question: 'APIキーをうっかりGitHubへ公開してしまったとき、最優先でやるべきことは？',
      options: [
        { id: 'a', label: '管理画面でそのAPIキーを即座に無効化（削除）して再発行する' },
        { id: 'b', label: '次のコミットで行を消すだけで同じキーを使い続ける' },
      ],
      correctOptionId: 'a',
      explanation: '古い履歴や自動収集で既に拾われている可能性があるため、即座に無効化・再発行します。',
    },
  },
  {
    id: 14,
    level: 'intermediate',
    title: 'データの整理と権限 ― SQL不要、フォルダと共有範囲の設計',
    shortTitle: 'データ整理と権限',
    durationMinutes: 6,
    goal: 'SQLなどの専門知識ではなく「フォルダ分けと共有権限の絞り込み」で、AI連携の精度と安全性を高められる。',
    whyUseful:
      '「AIに自分の資料を探させるにはデータベースやSQLを学ぶ必要があるのでは？」と思われがちですが、一般利用者にSQLは不要です。普段のクラウドフォルダを整理し共有範囲を絞ることこそが、回答精度と漏洩防止に直結します。',
    diagrams: [
      {
        kind: 'layers',
        title: 'AI連携しても安全な「2階建てフォルダ整理」',
        takeaway: '「AIに見せてよい共有用フォルダ」と「見せない隔離フォルダ」を最初から別室に分けます。',
        boundaryLabel: 'クラウドドライブのフォルダ構成',
        layers: [
          {
            name: '部屋A：AI連携OKフォルダ（最新・公開可のみ）',
            analogy: '来客に見せてもよい応接室',
            contents: ['最新版のマニュアル・メモ（.md / .csv）', '個人情報を含まない公開用の下書き'],
            tone: 'safe',
          },
          {
            name: '部屋B：隔離フォルダ（AI連携オフ）',
            analogy: '鍵のかかった金庫室',
            contents: ['個人情報の原本・契約書・請求書', '書きかけの古い版（混ぜるとAIが誤引用する）'],
            tone: 'warn',
          },
        ],
      },
      {
        kind: 'bars',
        title: 'フォルダ整理の有無によるAI検索の正確さイメージ',
        takeaway: '古い資料や関係ないファイルが同じフォルダに混ざるほど、AIは古い情報を自信満々に引用します。',
        scaleCaption: 'AIが最新の正しい資料を引用できる割合',
        items: [
          { label: '最新版だけ1フォルダに整理＋命名統一', valueText: '正確 92%', percent: 92, tone: 'safe' },
          { label: '「最新_v2」「最終版_修正」が混在', valueText: '迷う 55%', percent: 55, tone: 'navy' },
          { label: '関係ない資料や古い控えが全部同じ場所', valueText: '誤引用多発 25%', percent: 25, tone: 'warn' },
        ],
      },
    ],
    glossary: [
      {
        term: '共有権限の絞り込み',
        analogy: '必要な人・部屋だけに渡す入館証',
        oneLiner: '「リンクを知っている全員」ではなく、最小限の範囲だけ閲覧できるように制限すること。',
      },
      {
        term: 'RAG（資料参照AI）',
        analogy: '手元の棚から資料を引いて答える司書',
        oneLiner: 'AIが指定フォルダの資料を探して回答する仕組み。棚が散らかっていると古い資料を引く。',
      },
    ],
    miniPractice: {
      kind: 'sort',
      title: 'AI連携用フォルダに入れてよいファイル？隔離するファイル？',
      instruction: 'クラウドドライブをAIへつなぐ前の仕分けをやってみましょう。',
      categoryA: 'AI連携OKフォルダへ',
      categoryB: '隔離フォルダへ（連携しない）',
      items: [
        {
          id: 'd1',
          text: '2026年版の公開イベント案内（最新版.md）',
          correct: 'A',
          reason: '最新かつ公開できる内容なので、AIに参照させて質問応答や要約に活かせます。',
        },
        {
          id: 'd2',
          text: '3年前の古い料金表の控え',
          correct: 'B',
          reason: '混ぜておくとAIが古い料金を案内してしまう原因になります。別フォルダへ隔離します。',
        },
        {
          id: 'd3',
          text: '参加者の氏名・住所一覧シート',
          correct: 'B',
          reason: '個人情報を含む原本はAI連携フォルダから完全に切り離して保管します。',
        },
      ],
    },
    promptTemplate: {
      title: '散らかったフォルダの整理ルールをAIと決める依頼文',
      scene: 'クラウドドライブやメモを、AIが探しやすく安全に整えたいとき',
      body: `クラウドドライブの資料をAIと連携して使うため、フォルダ分けとファイル名のルールを決めたいです。
SQLなどの難しい仕組みは使わず、一般の人が続けられるシンプルな構成を提案してください。

条件：
・「AI連携してよいフォルダ」と「個人情報・古い版を隔離するフォルダ」を明確に分ける
・誰が見ても最新版が分かるファイル名の付け方（日付の書き方など）を1つ決める
・月1回5分でできる見直しチェックリストを3項目作る`,
      keyTakeaway: 'SQLは不要。「AIに見せる最新フォルダ」と「個人情報・古い版の隔離フォルダ」を分けるのが最強の整理術。',
    },
    quiz: {
      question: 'AIに自分のクラウド資料を参照させるとき、「古い版」と「最新版」が同じフォルダに入っていると何が起きやすいですか？',
      correctOptionId: 'c',
      options: [
        {
          id: 'a',
          label: 'AIが自動で日付を判断し、古いファイルを勝手にゴミ箱へ捨ててくれる',
          explanation:
            'AIが自動で古い版を仕分けてはくれません。人間側でフォルダの置き場所を分けておく必要があります。',
        },
        {
          id: 'b',
          label: 'ファイルが多いほど情報が増えるので、常に正確な答えになる',
          explanation:
            '矛盾する古い情報が混ざると精度は大きく落ちます。量より「最新だけ整えた状態」が大切です。',
        },
        {
          id: 'c',
          label: '古い資料の内容を最新情報と取り違えて引用し、誤った回答を出しやすくなる',
          explanation:
            'AIは似た言葉を探して答えるため、昔の料金やルールを引用してしまいます。古い版は別フォルダへ隔離します。',
        },
      ],
    },
    reviewQuestion: {
      question: 'AI連携の回答精度を上げ、情報漏洩も防ぐために一般ユーザーがやるべき整理は？',
      options: [
        { id: 'a', label: '「AI連携OKの最新フォルダ」と「個人情報・古い版の隔離フォルダ」を分ける' },
        { id: 'b', label: 'すべての資料をSQLデータベースへ手作業で書き直す' },
      ],
      correctOptionId: 'a',
      explanation: '一般利用者にSQLは不要です。フォルダ分けと共有権限の絞り込みが最も効果的です。',
    },
  },
  {
    id: 15,
    level: 'intermediate',
    title: 'セキュリティと高速化の基礎 ― 守り・速さ・偽サイト判別',
    shortTitle: 'セキュリティと高速化',
    durationMinutes: 6,
    goal: 'Cloudflareで守りと速さを底上げする考え方と、URLから偽サイトを見抜く習慣が身につく。',
    whyUseful:
      '自分のサイトを公開すると、攻撃への備えやスマホでの表示速度が気になります。また、普段ネットやAIの検索結果を使うときも、偽サイトを見抜く目があればフィッシング被害を防げます。',
    diagrams: [
      {
        kind: 'layers',
        title: 'Cloudflareを前に置くと自動で増える「守り」と「速さ」',
        takeaway: '自分のサイトの玄関前に警備員と最寄り配達所（Cloudflare）を置くだけで基本の守りと速さが整います。',
        boundaryLabel: '訪問者 → Cloudflare → 自分のサイト',
        layers: [
          {
            name: '守り（自動防御＋通信の暗号化）',
            analogy: '入口の警備員と封筒の封印',
            contents: ['HTTPS（鍵マーク）で盗み見を防ぐ', '大量アクセス攻撃や不審なボットを入口で遮断'],
            tone: 'navy',
          },
          {
            name: '速さ（キャッシュ配信）',
            analogy: '最寄り支店にコピーを常備',
            contents: ['画像やページを近くの拠点から届けて表示を速くする', 'スマホ回線でも待ち時間が減る'],
            tone: 'safe',
          },
        ],
      },
      {
        kind: 'compare',
        title: '偽サイトを見抜く「URLの見るべき場所」',
        takeaway: '見るのは「最初のスラッシュ（/）のすぐ左にあるドメイン本体」です。前の文字にだまされません。',
        columns: [
          {
            heading: '公式ドメインの見分け方',
            verdict: 'good',
            verdictLabel: '本体が公式と一致',
            items: [
              { label: '例', detail: 'https://help.example-bank.jp/login' },
              { label: '確認点', detail: '「/」の直前が「example-bank.jp」になっている' },
            ],
          },
          {
            heading: 'よくある偽サイト（なりすまし）',
            verdict: 'bad',
            verdictLabel: '本体が別の住所',
            items: [
              { label: '例', detail: 'https://example-bank.jp.fake-login.net/' },
              { label: '罠の見抜き方', detail: '前半に公式名を入れても、本体は「fake-login.net」' },
            ],
          },
        ],
      },
    ],
    glossary: [
      {
        term: 'キャッシュ',
        analogy: 'よく出る商品をレジ横に置いておく工夫',
        oneLiner: '一度読み込んだページや画像を最寄り拠点に一時保管し、次の人の表示を速くする仕組み。',
      },
      {
        term: 'フィッシング（偽サイト）',
        analogy: 'そっくりな看板で客を呼ぶ偽店舗',
        oneLiner: '公式に似たURLや見た目でパスワードやカード情報を入力させようとする詐欺サイト。',
      },
    ],
    miniPractice: {
      kind: 'pick',
      title: 'この3つのURLのうち、公式サイト（example-shop.jp）のページはどれ？',
      instruction: '「最初の / のすぐ左」に注目して見分けてみましょう。',
      options: [
        {
          id: 'a',
          label: 'https://example-shop.jp.verify-account.com/login',
          isBest: false,
          feedback: '引っかかりやすい偽URLです。最初の「/」の直前を見ると本体は「verify-account.com」です。',
        },
        {
          id: 'b',
          label: 'https://support.example-shop.jp/faq',
          isBest: true,
          feedback: '正解です！最初の「/」のすぐ左が「example-shop.jp」で、その中のsupportページです。',
        },
        {
          id: 'c',
          label: 'https://example-shop-official-jp.net/campaign',
          isBest: false,
          feedback: 'それっぽい言葉をつなげていますが、本体は「example-shop-official-jp.net」という別ドメインです。',
        },
      ],
    },
    promptTemplate: {
      title: '自分のサイトをスマホで速く・安全にする見直し依頼文',
      scene: '公開したサイトの表示が遅い、または基本の安全対策を確認したいとき',
      body: `公開中の静的サイト（HTML/CSS/JS）を、スマホでもっと速く・安全に開けるように見直したいです。
専門知識がなくてもできる改善策を優先度の高い順に3つ教えてください。

確認したい点：
・画像サイズが大きすぎて表示が遅くなっていないか
・外部リンクに安全な設定（新しいタブや参照元制御など）が入っているか
・HTTPSで読み込めない古いHTTPリンクが混ざっていないか`,
      keyTakeaway: 'Cloudflare等でHTTPSとキャッシュを整え、日常では「最初の / の直前のドメイン本体」で偽サイトを見抜く。',
    },
    quiz: {
      question: 'メールや検索結果のリンクを開く前、偽サイト（なりすまし）かどうかを見抜くために最も注目すべきURLの部分はどこですか？',
      correctOptionId: 'b',
      options: [
        {
          id: 'a',
          label: 'URLの左端に鍵マーク（https://）が付いているかどうかだけを見る',
          explanation:
            '偽サイトでも無料でHTTPS（鍵マーク）を付けられます。鍵は暗号化の印であり公式の証明ではありません。',
        },
        {
          id: 'b',
          label: '「https://」の後ろで、最初に現れるスラッシュ（/）のすぐ左側にあるドメイン本体を見る',
          explanation:
            '前半に公式名を混ぜても、ドメイン本体（最初の / の直前）だけは偽装できないため最も確実です。',
        },
        {
          id: 'c',
          label: 'ページを開いたときのロゴ画像やデザインがきれいかどうかで判断する',
          explanation:
            '偽サイトは公式のロゴや見た目をそのままコピーします。見た目ではなくURLのドメイン本体で判断します。',
        },
      ],
    },
    reviewQuestion: {
      question: 'URLに鍵マーク（https://）が付いていれば、絶対に公式サイトで安全と言える？',
      options: [
        { id: 'a', label: '言えない。最初の「/」の直前のドメイン本体も確認する必要がある' },
        { id: 'b', label: '言える。偽サイトには鍵マークが付かない' },
      ],
      correctOptionId: 'a',
      explanation: '偽サイトでもHTTPS化できるため、必ずドメイン本体を確認する習慣が大切です。',
    },
  },
];
