import { useEffect, useState } from "react";
import { db } from "../../db/db";
import type { SettingsRecord } from "../../db/schema";
import { Button } from "../../ui/Button";

type Props = { onDone: () => void };

export const SettingsScreen = ({ onDone }: Props) => {
  const [settings, setSettings] = useState<SettingsRecord | null>(null);

  useEffect(() => {
    const run = async () => {
      const s = await db.settings.get("settings");
      if (s) setSettings(s);
    };
    void run();
  }, []);

  const update = async (patch: Partial<SettingsRecord>) => {
    if (!settings) return;
    const next = { ...settings, ...patch };
    setSettings(next);
    await db.settings.put(next);
  };

  const reset = async () => {
    await db.sessions.clear();
  };

  if (!settings) return null;

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6">
      <div className="w-full max-w-xl">
        <div className="text-center text-3xl font-semibold tracking-tight text-neutral-700">
          Settings
        </div>

        <div className="mt-10 space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3">
            <div className="text-sm text-neutral-600">Companion</div>
            <button
              type="button"
              onClick={() => update({ companionEnabled: !settings.companionEnabled })}
              className="text-sm text-neutral-600 hover:underline"
            >
              {settings.companionEnabled ? "On" : "Off"}
            </button>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3">
            <div className="text-sm text-neutral-600">Default session</div>
            <select
              className="bg-transparent text-sm text-neutral-600 outline-none"
              value={settings.defaultPresetMinutes}
              onChange={(e) => update({ defaultPresetMinutes: Number(e.target.value) as 10 | 25 })}
            >
              <option value={10}>10 min</option>
              <option value={25}>25 min</option>
            </select>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white px-4 py-3">
            <button
              type="button"
              onClick={reset}
              className="text-sm text-neutral-600 hover:underline"
            >
              Reset all data
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button variant="link" onClick={onDone} className="text-neutral-600">
            Done <span className="ml-2">→</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
