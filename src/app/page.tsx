"use client";

import { useEffect, useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { CurveChart } from "@/components/CurveChart";
import { EntryForm } from "@/components/EntryForm";
import { EntryList } from "@/components/EntryList";
import { AnalysisPanel } from "@/components/AnalysisPanel";
import { storage, sortEntriesByDate } from "@/lib/storage";
import { CareerEntry, CareerEntryInput, CurveMode } from "@/types";

export default function Home() {
  const [entries, setEntries] = useState<CareerEntry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [mode, setMode] = useState<CurveMode>("motivation");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<CareerEntry | null>(null);

  useEffect(() => {
    storage.getAll().then((data) => {
      setEntries(data);
      setLoaded(true);
    });
  }, []);

  const sortedEntries = useMemo(() => sortEntriesByDate(entries), [entries]);
  const selectedEntry = useMemo(
    () => entries.find((e) => e.id === selectedId) ?? null,
    [entries, selectedId]
  );

  function openNewForm() {
    setEditingEntry(null);
    setFormOpen(true);
  }

  function openEditForm(entry: CareerEntry) {
    setEditingEntry(entry);
    setFormOpen(true);
  }

  async function handleFormSubmit(input: CareerEntryInput) {
    if (editingEntry) {
      const updated = await storage.update(editingEntry.id, input);
      if (updated) {
        setEntries((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
      }
    } else {
      const created = await storage.add(input);
      setEntries((prev) => [...prev, created]);
      setSelectedId(created.id);
    }
    setFormOpen(false);
    setEditingEntry(null);
  }

  async function handleDelete(id: string) {
    if (!window.confirm("この出来事を削除しますか？")) return;
    await storage.remove(id);
    setEntries((prev) => prev.filter((e) => e.id !== id));
    if (selectedId === id) setSelectedId(null);
  }

  async function handleAnalysisSave(
    id: string,
    fields: Pick<CareerEntry, "theme" | "worry" | "overcome" | "growthPoint" | "selfIntroText">
  ) {
    const updated = await storage.update(id, fields);
    if (updated) {
      setEntries((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
    }
  }

  return (
    <div className="page">
      <Header />

      <section className="panel">
        <div className="panel-header">
          <div className="tabs">
            <button
              type="button"
              className={`tab-button${mode === "motivation" ? " active" : ""}`}
              onClick={() => setMode("motivation")}
            >
              モチベーション曲線
            </button>
            <button
              type="button"
              className={`tab-button${mode === "growth" ? " active" : ""}`}
              onClick={() => setMode("growth")}
            >
              成長曲線
            </button>
          </div>
          <button type="button" className="btn btn-primary" onClick={openNewForm}>
            + 新規入力
          </button>
        </div>
        {loaded && (
          <CurveChart
            entries={sortedEntries}
            mode={mode}
            selectedId={selectedId}
            onSelectEntry={setSelectedId}
          />
        )}
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>自己分析メモ</h2>
        </div>
        <AnalysisPanel entry={selectedEntry} onSave={handleAnalysisSave} />
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>出来事一覧</h2>
        </div>
        <EntryList
          entries={[...sortedEntries].reverse()}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onEdit={openEditForm}
          onDelete={handleDelete}
        />
      </section>

      {formOpen && (
        <EntryForm
          initialData={editingEntry ?? undefined}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setFormOpen(false);
            setEditingEntry(null);
          }}
        />
      )}
    </div>
  );
}
