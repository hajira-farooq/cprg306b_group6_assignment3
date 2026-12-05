/*
 * Name: Group 6 (Christian, Hajira, Sophia)
 * Date: 2026-12-04
 * Description: Provides account registration for the IMR movies portal. Its inputs are a user's email 
 address and password. It processes them through Supabase authentication to create a new account. 
 Its output is a confirmation message or an error message.
 */

"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Account created! Check your email to confirm your account.");
  }

  return (
    <div className="mx-auto max-w-md rounded-xl bg-white p-8 shadow">
      <h1 className="mb-6 text-2xl font-bold">Create an Account</h1>

      <form onSubmit={handleSignup} className="space-y-4">
        <div>
          <label className="mb-1 block font-medium">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded border p-3"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label className="mb-1 block font-medium">Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded border p-3"
            placeholder="At least 6 characters"
          />
        </div>

        {message && <p className="text-sm text-blue-700">{message}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-slate-900 p-3 font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Sign Up"}
        </button>
      </form>

      <p className="mt-4 text-sm text-slate-600">
        Already registered?{" "}
        <a href="/login" className="font-semibold underline">
          Login
        </a>
      </p>
    </div>
  );
}
