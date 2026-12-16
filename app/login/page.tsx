"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (username === "virtuss" && password === "13579") {
      router.push("/dashboard");
    } else {
      setError("Incorrect username or password.");
    }
  }
  return (
    <main className="login-page">
      <Link href="/" className="login-back">← Back to home</Link>
      <div className="login-content">
        <p className="eyebrow">Welcome</p>
        <h1>Sign in</h1>
        <p>QA access only. Do not enter real credentials.</p>
        <form className="login-form" onSubmit={handleSubmit} autoComplete="off">
          <label htmlFor="username">Username</label>
          <input id="username" type="text" autoComplete="off" value={username} onChange={(event) => setUsername(event.target.value)} required />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          {error && <p className="login-error" role="alert">{error}</p>}
          <button className="button" type="submit">Continue to Dashboard</button>
        </form>
      </div>
    </main>
  );
}

