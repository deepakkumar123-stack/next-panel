"use client";

import React from "react";

export const size = {
  xs: "xs",
  sm: "sm",
  lg: "lg",
  xl: "xl",
};

export type variant = "outline" | "shape" | "plain";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({ children, ...props }: ButtonProps) => {
  const style = `text-${size.xs} `;
  return (
    <button
      className={`rounded-sm bg-neutral-400/30 hover:border px-3 
      text-neutral-800 py-1  hover:bg-neutral-400/50 ${style}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
