import Image from "next/image";
import Link from "next/link";
import SchedulrIcon from "@/public/schedulr-icon.png";
import { Input, PasswordInput } from "@/components/ui/inputs/index";
import { Button } from "@/components/ui/buttons/Button";

export const ForgotPasswordForm = () => {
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
        Let's get you back on schedule.
      </h1>

      <p className="text-center text-dark-green my-3 font-bold">Or</p>
      {/* Inputs */}
      <div className="flex flex-col gap-3 mb-5">
        <Input
          label="Email"
          type="email"
          placeholder="name@email.com"
          className="border border-slate-600 p-2 rounded-xl"
        />
        <Link href="#">
          <Button variant="primary" type="submit">
            Continue
          </Button>
        </Link>
        <Link href="/auth/login">
          <Button variant="secondary" type="button">
            Back
          </Button>
        </Link>
      </div>
    </form>
  );
};
