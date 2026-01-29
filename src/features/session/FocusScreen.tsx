import Waves from "@/components/Waves";
import { Button } from "../../ui/Button";
import { formatMMSS } from "../../utils/time";

type Props = {
  mode: "timed" | "indefinite";
  secondsRemaining: number; // for timed only
  onStop: () => void;
};

export const FocusScreen = ({ mode, secondsRemaining, onStop }: Props) => {
  return (
    <div className="mx-auto w-full flex flex-col items-center justify-center">
      <div className="z-20 flex items-center justify-between w-full px-8 py-4">
        <div className="text-center text-5xl font-semibold text-neutral-700 bg-white rounded-lg">
          {mode === "timed" &&
            <div className="flex items-center justify-center gap-x-4 px-3 py-2">
              <span className="text-fg-hint capitalize font-semibold text-sm tracking-4p">
                FOCUS SESSION:
              </span>
              <span className="text-fg text-base font-semibold tracking-4p">
                {formatMMSS(secondsRemaining)}
              </span>
            </div>
          }
          {mode === "indefinite" &&
            <div className="flex items-center justify-center gap-x-1.5 px-3 py-2">
              <span className="text-fg text-base font-semibold tracking-4p">
                Session active
              </span>
            </div>
          }
        </div>
        <Button variant="primary" onClick={onStop} className="text-neutral-500">
          Stop session
        </Button>
      </div>
      <div className="absolute inset-0 z-10">
        <Waves
          lineColor="#f2f2f2"
          backgroundColor="#ffffff"
          waveSpeedX={0.02}
          waveSpeedY={0.005}
          waveAmpX={40}
          waveAmpY={20}
          friction={0.65}
          tension={0.05}
          maxCursorMove={120}
          xGap={16}
          yGap={10}
        />
      </div>
    </div>
  );
};
