export type SessionMode = "timed" | "indefinite";

export type Feeling = "calm" | "neutral" | "tired" | "restless";

export type SessionRecord = {
  id?: number;
  startedAt: number; // epoch ms
  endedAt: number; // epoch ms
  mode: SessionMode;
  presetMinutes: 10 | 25 | null; // null for indefinite
  feeling?: Feeling;
};

export type SettingsRecord = {
  key: "settings";
  defaultPresetMinutes: 10 | 25;
  music: "none"; // MVP placeholder
  companionEnabled: boolean;
};
