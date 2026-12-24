import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";
import Image from "next/image";
import SchedulrLogo from "@/public/schedulr-logo.png";

export default function ForgotPasswordPage() {
  return (
    <main className="relative flex items-center justify-center min-h-dvh px-4 py-10 sm:px-6 bg-background sm:bg-light-green">
      <Image
        src={SchedulrLogo}
        alt="Schedulr"
        className="absolute top-6 left-6 lg:top-8 lg:left-10 hidden w-40 lg:w-45 lg:block"
      />
      <div className="flex justify-center w-full">
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
