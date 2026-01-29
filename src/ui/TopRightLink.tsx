import React from "react";
import classNames from "classnames";

type Props = {
  label: string;
  onClick: () => void;
  className?: string;
};

export const TopRightLink = ({ label, onClick, className }: Props) => (
  <button
    type="button"
    onClick={onClick}
    className={classNames(
      "text-sm text-neutral-400 transition hover:text-neutral-600",
      className
    )}
  >
    {label}
  </button>
);
