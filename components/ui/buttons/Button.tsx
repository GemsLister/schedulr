import type { ComponentProps } from "react";
import Image, { type StaticImageData } from "next/image";

const variants = {
  primary: "bg-primary text-background hover:bg-primary-hover",
  secondary:
    "bg-background text-dark-green border border-dark-green hover:bg-primary hover:text-background",
  google:
    "flex justify-center bg-background text-dark-green border border-dark-green gap-2 hover:bg-background-hover",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  logo?: StaticImageData;
  children: React.ReactNode;
};

export const Button = ({
  variant = "primary",
  logo,
  children,
  ...props
}: ButtonProps) => {
  return (
    <button {...props} className={`rounded-xl p-2 w-full ${variants[variant]}`}>
      {logo && <Image src={logo} alt="button-logo" className="size-5" />}
      {children}
    </button>
  );
};
