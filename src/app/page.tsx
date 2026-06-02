import GoogleLoginButton from "@/components/GoogleLoginButton";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/schedule");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <h1 className="mb-10 text-4xl font-semibold tracking-tight text-zinc-100">
        time share
      </h1>
      <GoogleLoginButton />
    </main>
  );
}
