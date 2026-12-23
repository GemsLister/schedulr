import { ComponentProps, useId } from "react";

type InputProps = ComponentProps<"input"> & {
  label: string;
};

export const Input = ({ label, ...props }: InputProps) => {
  const id = useId();

  return (
    <div className="flex flex-col">
      <label htmlFor={id}>{label}</label>
      <input id={id} {...props} />
    </div>
  );
};
