"use client";

import { useEffect, useState } from "react";
import { CareerEntry } from "@/types";

type AnalysisFields = Pick<
  CareerEntry,
  "theme" | "worry" | "overcome" | "growthPoint" | "selfIntroText"
>;

function fieldsOf(entry: CareerEntry): AnalysisFields {
  return {
    theme: entry.theme ?? "",
    worry: entry.worry ?? "",
    overcome: entry.overcome ?? "",
    growthPoint: entry.growthPoint ?? "",
    selfIntroText: entry.selfIntroText ?? "",
  };
}

/**
 * 自己分析コメント生成用の整理画面。
 * 現在はユーザーが手入力・編集する形だが、将来的にはこのコンポーネントの
 * `handleGenerateDraft` の中身をAI API呼び出しに差し替えることで
 * entry.detail / emotion / learning などから自動下書き生成ができる構造にしている。
 */
export function AnalysisPanel({
  entry,
  onSave,
}: {
  entry: CareerEntry | null;
  onSave: (id: string, fields: AnalysisFields) => void;
}) {
  const [fields, setFields] = useState<AnalysisFields>(
    entry ? fieldsOf(entry) : fieldsOf({} as CareerEntry)
  );

  useEffect(() => {
    if (entry) setFields(fieldsOf(entry));
  }, [entry?.id]);

  if (!entry) {
    return (
      <div className="analysis-empty">
        グラフの点、または一覧のカードをクリックすると、この出来事の自己分析コメントを整理・編集できます。
      </div>
    );
  }

  function update<K extends keyof AnalysisFields>(key: K, value: AnalysisFields[K]) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  function handleBlurSave() {
    onSave(entry!.id, fields);
  }

  return (
    <div>
      <div style={{ fontSize: 13, color: "var(--color-text-muted)", marginBottom: 12 }}>
        {entry.period} ・ {entry.title}
      </div>
      <div className="analysis-grid">
        <div className="analysis-field">
          <label>この時期のテーマ</label>
          <textarea
            value={fields.theme}
            onChange={(e) => update("theme", e.target.value)}
            onBlur={handleBlurSave}
          />
        </div>
        <div className="analysis-field">
          <label>何に悩んでいたか</label>
          <textarea
            value={fields.worry}
            onChange={(e) => update("worry", e.target.value)}
            onBlur={handleBlurSave}
          />
        </div>
        <div className="analysis-field">
          <label>何を乗り越えたか</label>
          <textarea
            value={fields.overcome}
            onChange={(e) => update("overcome", e.target.value)}
            onBlur={handleBlurSave}
          />
        </div>
        <div className="analysis-field">
          <label>何が成長ポイントだったか</label>
          <textarea
            value={fields.growthPoint}
            onChange={(e) => update("growthPoint", e.target.value)}
            onBlur={handleBlurSave}
          />
        </div>
        <div className="analysis-field full">
          <label>自己紹介で使える一文</label>
          <textarea
            value={fields.selfIntroText}
            onChange={(e) => update("selfIntroText", e.target.value)}
            onBlur={handleBlurSave}
          />
        </div>
      </div>
    </div>
  );
}
