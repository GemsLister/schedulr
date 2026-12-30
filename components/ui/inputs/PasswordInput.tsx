"use client";

import { ComponentProps, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

type InputProps = ComponentProps<"input"> & {
  placeholder?: string;
};

export const PasswordInput = ({ placeholder, ...props }: InputProps) => {
  const [show, setShow] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <label>Password</label>
      <div className="flex justify-between border border-slate-500 rounded-lg p-1.5">
        <input
          {...props}
          placeholder={placeholder}
          type={show ? "text" : "password"}
          className="outline-none text-muted-foreground text-sm w-full"
        />
        <button type="button" onClick={() => setShow((prev) => !prev)}>
          {show ? (
            <Eye className="text-muted-foreground size-5.5" />
          ) : (
            <EyeOff className="text-muted-foreground size-5.5" />
          )}
        </button>
      </div>
    </div>
  );
};
