import React from "react";
import classNames from "classnames";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "link";
};

export const Button = ({ variant = "primary", className, ...props }: Props) => {
  return (
    <button
      className={classNames(
        "select-none rounded-lg px-2 py-1 md:px-4 md:py-2 text-base flex items-center justify-center gap-x-4 cursor-pointer tracking-4p transition active:scale-[0.985]",
        variant === "primary" && "border border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-50",
        variant === "ghost" && "text-neutral-700 hover:bg-neutral-100",
        variant === "link" && "text-neutral-400 underline-offset-4 hover:underline font-bold",
        className
      )}
      {...props}
    />
  );
};
