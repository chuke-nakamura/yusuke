/**
 * キャリアの1つの出来事（エントリー）を表す型。
 * 将来的にFirebase/Supabaseへ移行する際もこの形をそのままドキュメント/レコードとして使える想定。
 */
export type CareerEntry = {
  id: string;
  /** ユーザーが自由入力する表示用の期間文字列（例: "2021年4月〜2022年3月"） */
  period: string;
  /** グラフの並び替え・横軸に使うISO日付文字列（例: "2021-04-01"） */
  sortDate: string;
  title: string;
  detail: string;
  role?: string;
  emotion?: string;
  learning?: string;
  /** 0〜10 */
  motivationScore: number;
  /** 0〜10（任意） */
  growthScore?: number;
  /** 自己分析コメント生成用の整理項目 */
  theme?: string;
  worry?: string;
  overcome?: string;
  growthPoint?: string;
  selfIntroText?: string;
  createdAt: string;
  updatedAt: string;
};

/** EntryForm でやり取りする入力値（id/createdAt/updatedAtを除いたもの） */
export type CareerEntryInput = Omit<CareerEntry, "id" | "createdAt" | "updatedAt">;

export type CurveMode = "motivation" | "growth";
