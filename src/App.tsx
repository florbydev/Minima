import { useEffect, useMemo, useRef, useState } from "react";
import type { Route } from "./routes";
import { ensureDefaultSettings, db } from "./db/db";
import type { Feeling, SessionMode } from "./db/schema";
import { SessionSetupScreen, type SetupChoice } from "./features/session/SessionSetupScreen";
import { FocusScreen } from "./features/session/FocusScreen";
import { SessionEndScreen } from "./features/session/SessionEndScreen";
import { HistoryScreen } from "./features/history/HistoryScreen";
import { SettingsScreen } from "./features/settings/SettingsScreen";
import { Button } from "./ui/Button";
import { RouteTransitionLayer } from "./RouteTransitionLayer";
import Logo from "./svgs/Logo";

type ActiveSession = {
  startedAt: number;
  mode: SessionMode;
  presetMinutes: 10 | 25 | null;
  targetEndAt: number | null; // epoch ms
};

const App = () => {
  const [route, setRoute] = useState<Route>("home");

  // Setup state
  const [choice, setChoice] = useState<SetupChoice>("25");
  const [music, setMusic] = useState<"none">("none");

  // Session runtime state
  const [active, setActive] = useState<ActiveSession | null>(null);
  const [feeling, setFeeling] = useState<Feeling | undefined>(undefined);

  // Timer tick (kept simple)
  const [, forceTick] = useState(0);
  const tickRef = useRef<number | null>(null);

  useEffect(() => {
    void ensureDefaultSettings();
  }, []);

  useEffect(() => {
    if (route !== "focus") {
      if (tickRef.current) window.clearInterval(tickRef.current);
      tickRef.current = null;
      return;
    }
    if (tickRef.current) return;

    tickRef.current = window.setInterval(() => forceTick((x) => x + 1), 500);

    return () => {
      if (tickRef.current) window.clearInterval(tickRef.current);
      tickRef.current = null;
    };
  }, [route]);

  const secondsRemaining = useMemo(() => {
    if (!active?.targetEndAt) return 0;
    const now = Date.now();
    return Math.max(0, Math.ceil((active.targetEndAt - now) / 1000));
  }, [active]); // include route so it refreshes cleanly when entering focus

  useEffect(() => {
    // Auto-end timed session when hits 0
    if (route !== "focus") return;
    if (!active) return;
    if (active.mode !== "timed") return;
    if (secondsRemaining > 0) return;

    void stopSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsRemaining, route, active]);

  const goSetup = async () => {
    const s = await db.settings.get("settings");
    const defaultPreset = s?.defaultPresetMinutes ?? 25;
    setChoice(defaultPreset === 10 ? "10" : "25");
    setRoute("setup");
  };

  const beginSession = () => {
    const now = Date.now();

    if (choice === "indefinite") {
      setActive({
        startedAt: now,
        mode: "indefinite",
        presetMinutes: null,
        targetEndAt: null,
      });
      setRoute("focus");
      return;
    }

    const presetMinutes = choice === "10" ? 10 : 25;
    setActive({
      startedAt: now,
      mode: "timed",
      presetMinutes,
      targetEndAt: now + presetMinutes * 60_000,
    });
    setRoute("focus");
  };

  const stopSession = async () => {
    if (!active) return;

    const endedAt = Date.now();
    await db.sessions.add({
      startedAt: active.startedAt,
      endedAt,
      mode: active.mode,
      presetMinutes: active.presetMinutes,
      feeling,
    });

    setFeeling(undefined);
    setRoute("end");
  };

  const doneEnd = () => {
    setActive(null);
    setRoute("home");
  };

  const renderTop = () => (
    <>
      <div className="flex items-center justify-center z-20 p-9">
        <div className="text-neutral-400">
          <Logo />
        </div>
      </div>
    </>
  );

  const renderRoute = (r: Route) => {
    // Each route renders as full-screen "scene" so it transitions cleanly.
    // if (r === "home") {
    //   return (
    //     <div className="relative min-h-screen bg-white">
    //       {renderTop()}
    //       <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6">
    //         {/* <h1 className="text-3xl font-extrabold">Start A Session</h1> */}
    //         <Button onClick={goSetup} className="px-10">
    //           START SESSION
    //         </Button>
    //         <div className="mt-4 text-sm text-neutral-400">You can stop anytime.</div>
    //       </div>
    //     </div>
    //   );
    // }

    if (r === "home") {
      return (
        <div className="relative min-h-screen bg-white">
          {renderTop()}
          <SessionSetupScreen
            choice={choice}
            setChoice={setChoice}
            music={music}
            setMusic={setMusic}
            onBegin={beginSession}
          />
        </div>
      );
    }

    if (r === "focus" && active) {
      return (
        <div className="relative min-h-screen flex flex-col justify-between">
          {/* keep only logo in focus; remove top-right nav to reduce temptation */}
          {renderTop()}
          <FocusScreen
            mode={active.mode}
            secondsRemaining={secondsRemaining}
            onStop={() => void stopSession()}
          />
        </div>
      );
    }

    if (r === "end") {
      return (
        <div className="relative min-h-screen bg-white">
          {renderTop()}

          <SessionEndScreen feeling={feeling} setFeeling={setFeeling} onDone={doneEnd} />
        </div>
      );
    }

    if (r === "history") {
      return (
        <div className="relative min-h-screen bg-white">
          <div className="absolute left-0 right-0 top-6 flex justify-center">
            <div className="text-neutral-400">⌁</div>
          </div>
          <HistoryScreen onDone={() => setRoute("home")} />
        </div>
      );
    }

    if (r === "settings") {
      return (
        <div className="relative min-h-screen bg-white">
          <div className="absolute left-0 right-0 top-6 flex justify-center">
            <div className="text-neutral-400">⌁</div>
          </div>
          <SettingsScreen onDone={() => setRoute("home")} />
        </div>
      );
    }

    // Fallback
    return (
      <div className="relative min-h-screen bg-white">
        <div className="absolute left-0 right-0 top-6 flex justify-center">
          <div className="text-neutral-400">⌁</div>
        </div>
      </div>
    );
  };

  return <RouteTransitionLayer route={route} render={renderRoute} />;
};

export default App;
