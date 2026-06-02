"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import ScheduleGrid from "@/components/ScheduleGrid";
import { useSchedule } from "@/hooks/useSchedule";
import { createClient } from "@/lib/supabase/client";
import type { Profile, ScheduleData } from "@/lib/types";

type ScheduleViewProps = {
  profile: Profile;
  initialData: ScheduleData;
};

export default function ScheduleView({
  profile,
  initialData,
}: ScheduleViewProps) {
  const router = useRouter();
  const { schedules, totalUsers, toggleSlot } = useSchedule({
    userId: profile.id,
    initialData,
  });

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {profile.avatar_url ? (
            <Image
              src={profile.avatar_url}
              alt={profile.name}
              width={40}
              height={40}
              className="rounded-full"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-700 text-sm font-medium">
              {profile.name.charAt(0).toUpperCase()}
            </div>
          )}
          <span className="text-sm font-medium text-zinc-100">{profile.name}</span>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition-colors hover:bg-zinc-800"
        >
          ログアウト
        </button>
      </header>

      <ScheduleGrid
        schedules={schedules}
        userId={profile.id}
        totalUsers={totalUsers}
        onToggle={toggleSlot}
      />
    </div>
  );
}
