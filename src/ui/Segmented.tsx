import React from "react";
import classNames from "classnames";

type Option<T extends string> = { value: T; label: React.ReactNode };

type Props<T extends string> = {
  value: T;
  onChange: (v: T) => void;
  options: Option<T>[];
};

export function Segmented<T extends string>({ value, onChange, options }: Props<T>) {
  return (
    <div className="inline-flex items-center gap-2 flex-col md:flex-row">
      {options.map((opt) => {
        const isActive = opt.value === value;
        const buttonClass = classNames("w-72 md:w-40 py-1.5 text-base transition rounded-lg border cursor-pointer", {
          "bg-active text-fg border-transparent font-bold": isActive,
          "text-fg-muted border-border": !isActive
        })

        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={buttonClass}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
