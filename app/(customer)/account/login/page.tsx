import type { Metadata } from "next";
import { AuthForm } from "../_components/auth-form";

export const metadata: Metadata = { title: "Masuk" };

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-md px-5 py-10">
      <div className="rounded-[var(--radius-card)] border border-line bg-surface p-6">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">
          Akun pelanggan
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">
          Masuk
        </h1>
        <p className="mb-5 mt-1 text-xs text-ink-soft">
          Masuk untuk mengakses informasi akun Anda.
        </p>
        <AuthForm mode="login" />
      </div>
    </div>
  );
}
