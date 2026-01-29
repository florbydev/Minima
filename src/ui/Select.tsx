import * as React from "react";
import classNames from "classnames";
import ArrowDown from "../svgs/ArrowDown";

type Option = { value: string; label: string };

type Props = {
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  placeholder?: string;
};

export const Select = ({ value, onChange, options, placeholder = "Select…" }: Props) => {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const itemsRef = React.useRef<Array<HTMLButtonElement | null>>([]);

  const [open, setOpen] = React.useState(false);
  const selectedIndex = React.useMemo(
    () => options.findIndex((o) => o.value === value),
    [options, value]
  );

  const [activeIndex, setActiveIndex] = React.useState(() => Math.max(selectedIndex, 0));

  const selectedLabel = options.find((o) => o.value === value)?.label;

  const triggerClass = classNames(
    "relative w-full flex items-center justify-center gap-x-4",
    "rounded-lg border border-border",
    "text-base text-fg-2 hover:bg-neutral-50",
    "px-4 py-2 cursor-pointer"
  );

  const menuClass = classNames(
    "absolute z-50 mt-2 w-full overflow-hidden",
    "rounded-lg border border-border bg-white shadow-lg"
  );

  const itemClass = (isSelected: boolean, isActive: boolean) =>
    classNames(
      "w-full text-left outline-none ",
      "px-4 py-2 text-base text-fg-2",
      "hover:bg-neutral-50 focus:bg-neutral-50",
      {
        "bg-neutral-50": isSelected,
        "ring-2 ring-neutral-200": isActive, // <- ACTIVE STYLE (change as you like)
      }
    );

  const arrowClass = classNames(
    "pointer-events-none",
    "transition-transform duration-150",
    { "rotate-180": open }
  );

  // Close on outside click
  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // When opening: set active to selected (or 0) and focus it
  React.useEffect(() => {
    if (!open) return;
    const next = Math.max(selectedIndex, 0);
    setActiveIndex(next);
    queueMicrotask(() => itemsRef.current[next]?.focus());
  }, [open, selectedIndex]);

  // When activeIndex changes while open: focus the active item
  React.useEffect(() => {
    if (!open) return;
    queueMicrotask(() => itemsRef.current[activeIndex]?.focus());
  }, [open, activeIndex]);

  const commit = (idx: number) => {
    const opt = options[idx];
    if (!opt) return;
    onChange(opt.value);
    setOpen(false);
  };

  const onTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((v) => !v);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      return;
    }
    if (e.key === "Escape") setOpen(false);
  };

  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, options.length - 1));
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
      return;
    }

    if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(options.length - 1);
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      commit(activeIndex);
      return;
    }
  };

  return (
    <div ref={rootRef} className="relative w-full">
      <button
        type="button"
        className={triggerClass}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onTriggerKeyDown}
      >
        <span className="truncate">
          {selectedLabel ?? <span className="text-fg-2/60">{placeholder}</span>}
        </span>

        <span className={arrowClass}>
          <ArrowDown />
        </span>
      </button>

      {open && (
        <div
          className={menuClass}
          role="listbox"
          tabIndex={-1}
          aria-activedescendant={options[activeIndex]?.value}
          onKeyDown={onMenuKeyDown}
        >
          {options.map((o, idx) => {
            const isSelected = o.value === value;
            const isActive = idx === activeIndex;

            return (
              <button
                key={o.value}
                id={o.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={itemClass(isSelected, isActive)}
                ref={(el) => {
                  itemsRef.current[idx] = el;
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => commit(idx)}
              >
                {o.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
