import Dexie, { type Table } from "dexie";
import type { SessionRecord, SettingsRecord } from "./schema";

class AppDB extends Dexie {
  sessions!: Table<SessionRecord, number>;
  settings!: Table<SettingsRecord, string>;

  constructor() {
    super("tomodo_focus_mvp");
    this.version(1).stores({
      sessions: "++id, startedAt, endedAt, mode",
      settings: "key",
    });
  }
}

export const db = new AppDB();

export async function ensureDefaultSettings(): Promise<void> {
  const existing = await db.settings.get("settings");
  if (existing) return;

  await db.settings.put({
    key: "settings",
    defaultPresetMinutes: 25,
    music: "none",
    companionEnabled: false,
  });
}
