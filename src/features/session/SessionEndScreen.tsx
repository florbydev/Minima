import ArrowRight from "@/svgs/ArrowRight";
import type { Feeling } from "../../db/schema";
import { Button } from "../../ui/Button";

type Props = {
  feeling?: Feeling;
  setFeeling: (f?: Feeling) => void;
  onDone: () => void;
};

export const SessionEndScreen = ({ feeling, setFeeling, onDone }: Props) => {
  const chip = (value: Feeling, label: string) => {
    const active = feeling === value;
    return (
      <button
        key={value}
        type="button"
        onClick={() => setFeeling(value)}
        className={[
          "rounded-xl border px-4 py-2 text-base transition cursor-pointer",
          active
            ? "border-neutral-200 bg-neutral-100 text-neutral-800"
            : "border-neutral-200 bg-white text-neutral-500 hover:bg-neutral-50",
        ].join(" ")}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="text-center flex items-center justify-center flex-col">
        <p className="text-2xl md:text-[2rem] font-extrabold tracking-4p text-fg-2 mb-6">
          You showed up.
        </p>

        <p className="text-base tracking-4p text-fg-hint ">How do you feel right now? (optional)</p>

        <div className="mt-4 grid grid-cols-2 gap-3 w-full">
          {chip("calm", "Calm")}
          {chip("neutral", "Neutral")}
          {chip("tired", "Tired")}
          {chip("restless", "Restless")}
        </div>

        <div className="mt-12">
          <Button
            variant="link"
            onClick={onDone}
            className="hover:text-text underline underline-offset-4 decoration-divider hover:decoration-text-muted"
          >
            <span>
              Done
            </span>
            <ArrowRight />
          </Button>
        </div>
      </div>
    </div >
  );
};
