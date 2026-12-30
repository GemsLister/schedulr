import { Input } from "@/components/ui/inputs/Input";
import { PasswordInput } from "@/components/ui/inputs/PasswordInput";
import { Button } from "@/components/ui/buttons/Button";

export const SignUpForm = () => {
  return (
    <form
      action=""
      className="flex flex-col gap-5 p-6 border border-muted-foreground rounded-2xl"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <h2 className="font-heading text-muted-foreground">
          Start scheduling in minutes. It's free to get going.
        </h2>
      </div>

      <div className="flex flex-col gap-2">
        <Input
          label="Full name"
          placeholder="e.g. Juan Dela Cruz"
          type="text"
        />
        <Input label="Email" placeholder="you@email.com" type="email" />
        <PasswordInput placeholder="********" />
      </div>

      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
};
