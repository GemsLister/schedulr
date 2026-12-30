import { ComponentProps } from "react";

type InputProps = ComponentProps<"input"> & {
  label: string;
  placeholder?: string;
};

export const Input = ({ label, placeholder, ...props }: InputProps) => {
  return (
    <div className="flex flex-col gap-2">
      <label>{label}</label>
      <input
        {...props}
        placeholder={placeholder}
        className="border border-slate-500 p-1.5 rounded-lg text-sm"
      />
    </div>
  );
};
