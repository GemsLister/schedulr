import Image from "next/image";
import Link from "next/link";
import SchedulrIcon from "@/public/schedulr-icon.png";
import { Input, PasswordInput } from "@/components/ui/inputs/index";
import { Button } from "@/components/ui/buttons/Button";

export const RegisterForm = () => {
  return (
    <form
      action=""
      className="w-full max-w-md rounded-xl p-6 sm:p-8 sm:bg-background sm:shadow-2xl"
    >
      <div className="flex justify-center mb-5">
        <Image
          src={SchedulrIcon}
          alt="schedulr icon"
          className="size-18 xl:hidden"
        />
      </div>

      <h1 className="text-center flex justify-center text-[clamp(2rem,3dvw,2.3rem)] font-extrabold text-dark-green">
        Your week, organized from day one.
      </h1>

      {/* Inputs */}
      <div className="flex flex-col gap-3 mt-5 mb-8">
        <Input
          label="Full name"
          type="text"
          placeholder="e.g. Juan Dela Cruz"
          className="border border-slate-600 p-2 rounded-xl"
        />
        <Input
          label="Email"
          type="email"
          placeholder="name@email.com"
          className="border border-slate-600 p-2 rounded-xl"
        />
        <PasswordInput
          label="Password"
          type="password"
          placeholder="Enter your password"
          className="flex justify-between border border-slate-600 p-2 rounded-xl"
        />
      </div>
      {/* Buttons */}
      <div className="flex flex-col gap-3">
        <Button variant="primary" type="submit">
          Create account
        </Button>
        <span className="flex justify-center gap-1">
          <p>Already have an account?</p>
          <Link href="/auth/login" className="text-primary font-bold">
            Login
          </Link>
        </span>
      </div>
      <div></div>
    </form>
  );
};
