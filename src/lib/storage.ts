import { CareerEntry, CareerEntryInput } from "@/types";
import { SAMPLE_ENTRIES } from "@/lib/sampleData";

const STORAGE_KEY = "career-motivation-curve:entries";

function isBrowser() {
  return typeof window !== "undefined";
}

function generateId(): string {
  if (isBrowser() && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `entry-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * データ永続化層。今はlocalStorageを直接読み書きするが、
 * 将来Firebase/Supabaseに置き換える際はこのファイルの関数の中身だけを
 * 差し替えれば良いように、呼び出し側とは非同期(Promise)インターフェースで揃えている。
 */
export const storage = {
  async getAll(): Promise<CareerEntry[]> {
    if (!isBrowser()) return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return SAMPLE_ENTRIES;
    }
    try {
      const parsed = JSON.parse(raw) as CareerEntry[];
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return SAMPLE_ENTRIES;
      }
      return parsed;
    } catch {
      return SAMPLE_ENTRIES;
    }
  },

  async saveAll(entries: CareerEntry[]): Promise<void> {
    if (!isBrowser()) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  },

  async add(input: CareerEntryInput): Promise<CareerEntry> {
    const entries = await this.getAll();
    const now = new Date().toISOString();
    const newEntry: CareerEntry = {
      ...input,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    const next = [...entries, newEntry];
    await this.saveAll(next);
    return newEntry;
  },

  async update(id: string, input: Partial<CareerEntryInput>): Promise<CareerEntry | null> {
    const entries = await this.getAll();
    const index = entries.findIndex((e) => e.id === id);
    if (index === -1) return null;
    const updated: CareerEntry = {
      ...entries[index],
      ...input,
      id,
      updatedAt: new Date().toISOString(),
    };
    const next = [...entries];
    next[index] = updated;
    await this.saveAll(next);
    return updated;
  },

  async remove(id: string): Promise<void> {
    const entries = await this.getAll();
    const next = entries.filter((e) => e.id !== id);
    await this.saveAll(next);
  },
};

export function clampScore(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(10, Math.max(0, value));
}

export function sortEntriesByDate(entries: CareerEntry[]): CareerEntry[] {
  return [...entries].sort((a, b) => a.sortDate.localeCompare(b.sortDate));
}
