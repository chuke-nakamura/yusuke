"use client";

import { CareerEntry } from "@/types";
import { EntryCard } from "@/components/EntryCard";

export function EntryList({
  entries,
  selectedId,
  onSelect,
  onEdit,
  onDelete,
}: {
  entries: CareerEntry[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onEdit: (entry: CareerEntry) => void;
  onDelete: (id: string) => void;
}) {
  if (entries.length === 0) {
    return <div className="empty-state">まだ出来事が登録されていません。「新規入力」から追加しましょう。</div>;
  }

  return (
    <div className="entry-grid">
      {entries.map((entry) => (
        <EntryCard
          key={entry.id}
          entry={entry}
          isSelected={entry.id === selectedId}
          onSelect={() => onSelect(entry.id)}
          onEdit={() => onEdit(entry)}
          onDelete={() => onDelete(entry.id)}
        />
      ))}
    </div>
  );
}
