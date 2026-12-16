"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

export default function LoginPage() {
  const router = useRouter();
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/dashboard");
  }
  return (
    <main className="login-page">
      <Link href="/" className="login-back">← Back to home</Link>
      <div className="login-content">
        <p className="eyebrow">Welcome</p>
        <h1>Sign in</h1>
        <p>This form does not authenticate accounts. Please don’t enter real credentials.</p>
        <form className="login-form" onSubmit={handleSubmit} autoComplete="off">
          <label htmlFor="username">Username</label>
          <input id="username" type="text" autoComplete="off" required />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" autoComplete="new-password" required />
          <button className="button" type="submit">Continue to Dashboard</button>
        </form>
      </div>
    </main>
  );
}
