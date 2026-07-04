"use client";

import { useState } from "react";
import { CareerEntry, CareerEntryInput } from "@/types";
import { clampScore } from "@/lib/storage";

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function toFormState(entry?: CareerEntry) {
  return {
    period: entry?.period ?? "",
    sortDate: entry?.sortDate ?? todayIso(),
    title: entry?.title ?? "",
    detail: entry?.detail ?? "",
    role: entry?.role ?? "",
    emotion: entry?.emotion ?? "",
    learning: entry?.learning ?? "",
    motivationScore: entry?.motivationScore ?? 5,
    growthScore: entry?.growthScore,
    selfIntroText: entry?.selfIntroText ?? "",
  };
}

export function EntryForm({
  initialData,
  onSubmit,
  onCancel,
}: {
  initialData?: CareerEntry;
  onSubmit: (input: CareerEntryInput) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState(toFormState(initialData));

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.period.trim() || !form.title.trim()) return;

    const input: CareerEntryInput = {
      period: form.period.trim(),
      sortDate: form.sortDate,
      title: form.title.trim(),
      detail: form.detail.trim(),
      role: form.role.trim() || undefined,
      emotion: form.emotion.trim() || undefined,
      learning: form.learning.trim() || undefined,
      motivationScore: clampScore(Number(form.motivationScore)),
      growthScore:
        form.growthScore === undefined || form.growthScore === null || `${form.growthScore}` === ""
          ? undefined
          : clampScore(Number(form.growthScore)),
      selfIntroText: form.selfIntroText.trim() || undefined,
      theme: initialData?.theme,
      worry: initialData?.worry,
      overcome: initialData?.overcome,
      growthPoint: initialData?.growthPoint,
    };
    onSubmit(input);
  }

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal">
        <h2>{initialData ? "出来事を編集" : "出来事を新規入力"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label>
                期間 <span className="hint">（自由入力）</span>
              </label>
              <input
                type="text"
                placeholder="例: 2021年4月〜2022年3月"
                value={form.period}
                onChange={(e) => update("period", e.target.value)}
                required
              />
            </div>
            <div className="form-field">
              <label>
                並び替え用の日付 <span className="hint">（グラフの順序に使用）</span>
              </label>
              <input
                type="date"
                value={form.sortDate}
                onChange={(e) => update("sortDate", e.target.value)}
                required
              />
            </div>

            <div className="form-field full">
              <label>タイトル</label>
              <input
                type="text"
                placeholder="例: リーダーとしての葛藤と価値観の変化"
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                required
              />
            </div>

            <div className="form-field full">
              <label>詳細メモ</label>
              <textarea
                value={form.detail}
                onChange={(e) => update("detail", e.target.value)}
                placeholder="そのときの出来事や状況を詳しく書いてください"
              />
            </div>

            <div className="form-field">
              <label>仕事での役割</label>
              <input
                type="text"
                value={form.role}
                onChange={(e) => update("role", e.target.value)}
              />
            </div>
            <div className="form-field">
              <label>当時の感情</label>
              <input
                type="text"
                value={form.emotion}
                onChange={(e) => update("emotion", e.target.value)}
              />
            </div>

            <div className="form-field full">
              <label>学び・成長したこと</label>
              <textarea
                value={form.learning}
                onChange={(e) => update("learning", e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>
                モチベーションスコア <span className="hint">（0〜10）</span>
              </label>
              <input
                type="number"
                min={0}
                max={10}
                step={0.1}
                value={form.motivationScore}
                onChange={(e) => update("motivationScore", Number(e.target.value))}
                required
              />
            </div>
            <div className="form-field">
              <label>
                成長スコア <span className="hint">（0〜10・任意）</span>
              </label>
              <input
                type="number"
                min={0}
                max={10}
                step={0.1}
                value={form.growthScore ?? ""}
                onChange={(e) =>
                  update(
                    "growthScore",
                    e.target.value === "" ? undefined : Number(e.target.value)
                  )
                }
              />
            </div>

            <div className="form-field full">
              <label>自己紹介で使える一文</label>
              <textarea
                value={form.selfIntroText}
                onChange={(e) => update("selfIntroText", e.target.value)}
                placeholder="例: 2026年は、身近な人の死をきっかけに価値観が変わり…"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn" onClick={onCancel}>
              キャンセル
            </button>
            <button type="submit" className="btn btn-primary">
              {initialData ? "更新する" : "追加する"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
