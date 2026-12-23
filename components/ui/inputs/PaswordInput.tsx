"use client";

import { ComponentProps, useState, useId } from "react";
import { Eye, EyeOff } from "lucide-react";

type PasswordInputProps = ComponentProps<"input"> & {
  label: string;
};

export const PasswordInput = ({ label, ...props }: PasswordInputProps) => {
  const [show, setShow] = useState(false);

  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-bold text-dark-green">
        {label}
      </label>
      <div {...props}>
        <input
          id={id}
          type={show ? "text" : "password"}
          placeholder="••••••••"
          className="flex-1 outline-none min-w-0"
        />
        <button type="button" onClick={() => setShow(!show)}>
          {show ? (
            <EyeOff className="size-6 text-slate-500" />
          ) : (
            <Eye className="size-6 text-slate-500" />
          )}
        </button>
      </div>
    </div>
  );
};
