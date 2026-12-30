import type { ComponentProps } from "react";

const variants = {
  primary: "bg-primary text-secondary",
  secondary: "border border-secondary text-primary",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  children: React.ReactNode;
};

export const Button = ({
  variant = "primary",
  children,
  ...props
}: ButtonProps) => {
  return (
    <button {...props} className={`${variants[variant]} rounded-lg p-3`}>
      {children}
    </button>
  );
};
