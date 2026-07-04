"use client";

import { CareerEntry } from "@/types";

function summaryOf(entry: CareerEntry): string {
  return entry.selfIntroText || entry.theme || entry.detail || "（メモ未入力）";
}

export function EntryCard({
  entry,
  isSelected,
  onSelect,
  onEdit,
  onDelete,
}: {
  entry: CareerEntry;
  isSelected: boolean;
  onSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div
      className={`entry-card${isSelected ? " selected" : ""}`}
      onClick={onSelect}
      role="button"
    >
      <div className="entry-card-period">{entry.period}</div>
      <h3 className="entry-card-title">{entry.title}</h3>
      <div className="entry-card-scores">
        <span className="score-pill">
          <span className="score-dot motivation" />
          モチベーション {entry.motivationScore}
        </span>
        {entry.growthScore !== undefined && (
          <span className="score-pill">
            <span className="score-dot growth" />
            成長 {entry.growthScore}
          </span>
        )}
      </div>
      <p className="entry-card-summary">{summaryOf(entry)}</p>
      <div className="entry-card-actions">
        <button
          type="button"
          className="btn btn-sm"
          onClick={(e) => {
            e.stopPropagation();
            onEdit();
          }}
        >
          編集
        </button>
        <button
          type="button"
          className="btn btn-sm btn-danger"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          削除
        </button>
      </div>
    </div>
  );
}
