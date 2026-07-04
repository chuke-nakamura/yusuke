# Career Motivation Curve（自己分析モチベーション曲線）

これまでの経歴・出来事・感情・成長を時系列で入力し、モチベーション曲線・成長曲線として可視化する自己分析Webアプリです。キャリアの棚卸しや、面談・自己紹介・職務経歴書作成のための整理に使えます。

## 主な機能

- 出来事の入力（期間・タイトル・詳細メモ・役割・感情・学び・モチベーションスコア・成長スコア）
- モチベーション曲線／成長曲線の切り替え表示（Recharts折れ線グラフ、タブ切り替え）
- グラフの点や一覧のカードをクリックすると、その出来事の詳細・自己分析メモを表示
- 自己分析コメント整理画面（テーマ／悩み／乗り越えたこと／成長ポイント／自己紹介で使える一文）
- 出来事一覧のカード表示・編集・削除
- localStorageへの自動保存（リロードしてもデータが消えない）
- 初回起動時のサンプルデータ表示

## 技術スタック

- Next.js 14（App Router）+ React 18 + TypeScript
- Recharts（折れ線グラフ）
- ローカルステート + localStorage（`src/lib/storage.ts` に永続化処理を集約）

## ローカル起動方法

```bash
npm install
npm run dev
```

`http://localhost:3000` にアクセスすると、サンプルデータ入りの画面が表示されます。

本番ビルドを確認する場合:

```bash
npm run build
npm start
```

## ディレクトリ構成

```
src/
  app/
    layout.tsx       # ルートレイアウト
    page.tsx         # トップ画面（状態管理・各コンポーネントの組み立て）
    globals.css       # グローバルスタイル（Notion/Linear風の落ち着いたデザイン）
  components/
    Header.tsx        # タイトル・説明文
    CurveChart.tsx     # モチベーション曲線／成長曲線（Recharts）
    EntryForm.tsx      # 出来事の新規入力・編集フォーム（モーダル）
    EntryCard.tsx      # 出来事一覧のカード
    EntryList.tsx       # カードの一覧表示
    AnalysisPanel.tsx  # 自己分析コメント整理画面
  lib/
    storage.ts         # データ永続化層（localStorage、将来Firebase/Supabaseに差し替え可能）
    sampleData.ts       # 初期表示用サンプルデータ
  types/
    index.ts           # CareerEntry などの型定義
```

## データ型

```ts
type CareerEntry = {
  id: string;
  period: string;       // 自由入力の表示用期間（例: "2021年4月〜2022年3月"）
  sortDate: string;      // 並び替え用ISO日付（例: "2021-04-01"）
  title: string;
  detail: string;
  role?: string;
  emotion?: string;
  learning?: string;
  motivationScore: number;  // 0〜10
  growthScore?: number;      // 0〜10（任意）
  theme?: string;
  worry?: string;
  overcome?: string;
  growthPoint?: string;
  selfIntroText?: string;
  createdAt: string;
  updatedAt: string;
};
```

## データ永続化について

現在は `src/lib/storage.ts` がlocalStorageへ直接読み書きしていますが、呼び出し側（`page.tsx`）とは非同期（Promise）インターフェースで統一しているため、将来Firebase FirestoreやSupabaseに移行する場合は `storage.ts` 内の `getAll` / `add` / `update` / `remove` の実装をAPI呼び出しに差し替えるだけで済む構造になっています。

## 今後のAI連携拡張案

MVPでは自己分析コメント（テーマ／悩み／乗り越えたこと／成長ポイント／自己紹介の一文）は手入力ですが、将来的には以下のような拡張が考えられます。

1. **AI下書き生成**: `AnalysisPanel.tsx` に「AIで下書きを生成」ボタンを追加し、`entry.detail` / `emotion` / `learning` などを入力としてLLM APIに渡し、テーマ・悩み・成長ポイント・自己紹介文の下書きを生成する。
2. **曲線全体の傾向分析**: 全エントリーの `motivationScore` / `growthScore` の推移をLLMに渡し、「モチベーションが落ち込みやすい時期の傾向」「価値観の変化点」などをサマリーとして生成する。
3. **職務経歴書・自己紹介文の自動生成**: 選択した複数エントリーの `selfIntroText` や `growthPoint` を結合し、職務経歴書やエントリーシート向けの文章を生成する。
4. **感情・キーワードのタグ抽出**: `detail` / `emotion` からキーワードやテーマを自動タグ付けし、一覧のフィルタリングに利用する。

これらはいずれも既存の `CareerEntry` の型やコンポーネント構造を変えずに、APIコールを追加する形で実装できるように設計しています。
