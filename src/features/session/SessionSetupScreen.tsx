import { Segmented } from "../../ui/Segmented";
import { Select } from "../../ui/Select";
import { Button } from "../../ui/Button";
import ArrowRight from "../../svgs/ArrowRight";

export type SetupChoice = "10" | "25" | "indefinite";

type Props = {
  choice: SetupChoice;
  setChoice: (c: SetupChoice) => void;
  music: "none";
  setMusic: (m: "none") => void;
  onBegin: () => void;
};

export const SessionSetupScreen = ({ choice, setChoice, music, setMusic, onBegin }: Props) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="inline-flex items-center justify-center flex-col">
        <p className="text-2xl md:text-[2rem] font-extrabold tracking-4p text-fg-2">
          Start A Session
        </p>

        <div className="mt-12 flex w-full flex-col items-center gap-y-2">
          <p className="text-base tracking-4p text-fg-hint">
            Choose a time
          </p>
          <Segmented
            value={choice}
            onChange={setChoice}
            options={[
              { value: "10", label: "10 min" },
              { value: "25", label: "25 min" },
              { value: "indefinite", label: "∞ Indefinite" },
            ]}
          />
        </div>

        <div className="mt-12 flex w-full flex-col items-center gap-y-2">
          <p className="text-base tracking-4p text-fg-hint">
            Would like some music?
          </p>
          <Select
            value={music}
            onChange={(v) => setMusic(v as "none")}
            options={[{ value: "none", label: "No music" }]}
          />
        </div>

        <div className="mt-24">
          <Button
            variant="link"
            onClick={onBegin}
            className="hover:text-text underline underline-offset-4 decoration-divider hover:decoration-text-muted"
          >
            <span>
              Begin
            </span>
            <ArrowRight />
          </Button>
        </div>
      </div>
    </div>

  );
};
