"use client";

import { Avatar } from "@/components/avatar/avatar";
import { useAvatar } from "@/components/avatar/store";

export function AboutPortrait() {
  const config = useAvatar();
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-cobalt-wash">
      <Avatar config={config} draw title="Hand-drawn portrait" className="mx-auto mt-6 aspect-[400/420] w-[92%]" />
    </div>
  );
}
