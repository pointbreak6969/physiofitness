"use client";

import Image from "next/image";
import { useActionState } from "react";
import { adminLogin, type LoginState } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initial: LoginState = { status: "idle" };

export default function LoginForm() {
  const [state, action, isPending] = useActionState(adminLogin, initial);

  return (
    <div className="bg-surface-card border border-line-hairline rounded-2xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(11,31,51,0.06)]">
      <div className="mb-6">
        <Image
          src="/asdf.png"
          alt="PhysioFitness Pain and Rehabilitation Center"
          width={150}
          height={59}
          className="h-9 w-auto object-contain mb-5"
        />
        <div className="clinical-rule mb-3" aria-hidden="true">
          <span className="clinical-rule-blue" />
          <span className="clinical-rule-green" />
        </div>
        <h1 className="text-[22px] font-medium text-ink-primary">
          Admin sign in
        </h1>
        <p className="text-[13.5px] text-ink-muted mt-1">
          Sign in to manage clinic blog articles
        </p>
      </div>

      <form action={action} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-[13px] font-medium text-ink-secondary">
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="admin@example.com"
            required
            autoComplete="email"
            className="h-10 rounded-lg bg-surface-page border-line-hairline focus-visible:border-accent-blue focus-visible:ring-accent-blue/20"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password" className="text-[13px] font-medium text-ink-secondary">
            Password
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="h-10 rounded-lg bg-surface-page border-line-hairline focus-visible:border-accent-blue focus-visible:ring-accent-blue/20"
          />
        </div>

        {state.status === "error" && (
          <p className="text-[13px] text-destructive bg-destructive/10 border border-destructive/20 px-3 py-2 rounded-lg">
            {state.message}
          </p>
        )}

        <Button
          type="submit"
          disabled={isPending}
          className="w-full h-10 rounded-lg bg-accent-blue hover:bg-accent-blue-hover text-white text-[13.5px] font-medium mt-2 transition-colors duration-150"
        >
          {isPending ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </div>
  );
}
