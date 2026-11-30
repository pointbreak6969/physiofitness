"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LogOut } from "lucide-react";

async function logout() {
  await fetch("/api/admin/logout", { method: "POST" });
}

export default function LogoutButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleLogout() {
    startTransition(async () => {
      await logout();
      router.push("/admin/login");
    });
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={isPending}
      className="inline-flex items-center gap-2 bg-surface-page border border-line-hairline hover:bg-surface-raised text-ink-primary rounded-lg px-3.5 h-9 text-[13px] font-medium transition-colors duration-150 disabled:opacity-60"
    >
      <LogOut className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
      {isPending ? "Signing out…" : "Sign out"}
    </button>
  );
}
