"use client";

import { useState, type FormEvent } from "react";
import { createSupabaseBrowserClient } from "@cgt/auth-sdk";

export function AdminSignIn({ configured }: { configured: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      if (data.user?.app_metadata?.role !== "admin") {
        const { error: signOutError } = await supabase.auth.signOut();
        if (signOutError) throw signOutError;
        setErrorMessage("This account is not authorized for administrator access.");
        return;
      }

      setIsVerified(true);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Sign in failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!configured) {
    return (
      <div className="auth-alert" role="status">
        <strong>Sign in is not configured yet.</strong>
        <span>Add the Supabase project URL and public anon key to enable authentication.</span>
      </div>
    );
  }

  if (isVerified) {
    return (
      <div className="auth-success" role="status">
        <span className="success-mark" aria-hidden="true">✓</span>
        <strong>Administrator identity verified</strong>
        <span>Your account has administrator access. The management workspace is not connected yet.</span>
        <a href="https://cubiz.space">Return to CGT Hub <span aria-hidden="true">↗</span></a>
      </div>
    );
  }

  return (
    <form className="sign-in-form" onSubmit={handleSubmit}>
      <label htmlFor="admin-email">Email address</label>
      <input
        autoComplete="username"
        id="admin-email"
        name="email"
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@cubiz.space"
        required
        type="email"
        value={email}
      />
      <label htmlFor="admin-password">Password</label>
      <input
        autoComplete="current-password"
        id="admin-password"
        name="password"
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Enter your password"
        required
        type="password"
        value={password}
      />
      {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
      <button disabled={isSubmitting} type="submit">
        {isSubmitting ? "Verifying access…" : "Continue securely"}
        {!isSubmitting && <span aria-hidden="true">→</span>}
      </button>
      <p className="form-caption">No public sign-up. Contact a CGT administrator if you need access.</p>
    </form>
  );
}
