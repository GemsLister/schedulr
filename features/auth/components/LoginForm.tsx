import Image from "next/image";
import Link from "next/link";
import GoogleLogo from "@/public/google-logo.png";
import SchedulrIcon from "@/public/schedulr-icon.png";
import { Input, PasswordInput } from "@/components/ui/inputs/index";
import { Button } from "@/components/ui/buttons/Button";

export const LoginForm = () => {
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
        Welcome back to Schedulr!
      </h1>

      <div className="mt-8 xl:mt-5">
        <Button variant="google" logo={GoogleLogo}>
          Continue with Google
        </Button>
      </div>

      <p className="text-center text-dark-green my-3 font-bold">Or</p>
      {/* Inputs */}
      <div className="flex flex-col gap-3 mb-5">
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
        <Link
          href="/auth/forgot-password"
          className="text-right font-bold text-dark-green"
        >
          Forgot password?
        </Link>
      </div>
      {/* Buttons */}
      <div className="flex flex-col gap-2">
        <Button variant="primary" type="submit">
          Login
        </Button>
        <Link href="/auth/register">
          <Button variant="secondary" type="button">
            Create account
          </Button>
        </Link>
      </div>
      <div></div>
    </form>
  );
};
