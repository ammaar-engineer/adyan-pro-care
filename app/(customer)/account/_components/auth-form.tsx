"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/app/_components/button";
import { Field, Input } from "@/app/_components/field";
import { createSupabaseBrowserClient } from "@/app/_lib/supabase/client";

type AuthMode = "login" | "register";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const isRegister = mode === "register";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");

    const supabase = createSupabaseBrowserClient();
    const result = isRegister
      ? await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: fullName.trim() },
            emailRedirectTo: `${window.location.origin}/api/auth/confirm?next=/account`,
          },
        })
      : await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

    setPending(false);
    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    if (isRegister && !result.data.session) {
      setMessage("Pendaftaran berhasil. Periksa email untuk konfirmasi akun.");
      return;
    }

    router.replace("/account");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="space-y-1">
      {isRegister ? (
        <Field label="Nama lengkap" htmlFor="full-name">
          <Input
            id="full-name"
            autoComplete="name"
            required
            maxLength={160}
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
          />
        </Field>
      ) : null}
      <Field label="Email" htmlFor="email">
        <Input
          id="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </Field>
      <Field
        label="Password"
        htmlFor="password"
        hint={isRegister ? "Minimal 8 karakter." : undefined}
      >
        <Input
          id="password"
          type="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          minLength={8}
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </Field>
      {message ? (
        <p aria-live="polite" className="py-2 text-xs text-ink-soft">
          {message}
        </p>
      ) : null}
      <Button type="submit" variant="primary" disabled={pending} className="w-full">
        {pending
          ? "Memproses…"
          : isRegister
            ? "Buat akun"
            : "Masuk"}
      </Button>
      <p className="pt-3 text-center text-xs text-ink-soft">
        {isRegister ? "Sudah punya akun? " : "Belum punya akun? "}
        <Link
          className="font-semibold text-primary underline-offset-2 hover:underline"
          href={isRegister ? "/account/login" : "/account/register"}
        >
          {isRegister ? "Masuk" : "Daftar"}
        </Link>
      </p>
    </form>
  );
}
