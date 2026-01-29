import { useEffect, useMemo, useState } from "react";
import { db } from "../../db/db";
import { Button } from "../../ui/Button";

function startOfWeek(now: Date): number {
  const d = new Date(now);
  const day = d.getDay(); // 0 Sun
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - day);
  return d.getTime();
}

type Props = { onDone: () => void };

export const HistoryScreen = ({ onDone }: Props) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const run = async () => {
      const from = startOfWeek(new Date());
      const sessions = await db.sessions.where("startedAt").aboveOrEqual(from).toArray();
      setCount(sessions.length);
    };
    void run();
  }, []);

  const dots = useMemo(() => {
    const total = 7;
    const filled = Math.min(count, total);
    return Array.from({ length: total }, (_, i) => i < filled);
  }, [count]);

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6">
      <div className="text-center">
        <div className="text-3xl font-semibold tracking-tight text-neutral-700">This week</div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {dots.map((isFilled, idx) => (
            <span
              key={idx}
              className={[
                "h-4 w-4 rounded-full",
                isFilled ? "bg-neutral-600" : "border border-neutral-200 bg-white",
              ].join(" ")}
            />
          ))}
        </div>

        <div className="mt-5 text-sm text-neutral-500">
          You’ve shown up <span className="font-semibold text-neutral-700">{count}</span> times.
        </div>

        <div className="mt-14">
          <Button variant="link" onClick={onDone} className="text-neutral-600">
            Done <span className="ml-2">→</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
