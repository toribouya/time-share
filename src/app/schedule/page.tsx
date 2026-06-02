import ScheduleView from "@/components/ScheduleView";
import { fetchScheduleData } from "@/lib/schedule";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/types";
import { redirect } from "next/navigation";

export default async function SchedulePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const resolvedProfile: Profile = profile ?? {
    id: user.id,
    email: user.email ?? "",
    name:
      (user.user_metadata?.full_name as string | undefined) ??
      user.email?.split("@")[0] ??
      "User",
    avatar_url: (user.user_metadata?.avatar_url as string | undefined) ?? "",
    created_at: new Date().toISOString(),
  };

  const initialData = await fetchScheduleData(supabase);

  return (
    <main className="min-h-screen">
      <ScheduleView profile={resolvedProfile} initialData={initialData} />
    </main>
  );
}
