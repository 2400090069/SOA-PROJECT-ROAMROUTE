
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signup } from "@/lib/api";

export default function SignupPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (username.trim().length > 100) {
      setError("Username must be 100 characters or fewer.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await signup(username.trim(), password);
      setSuccess("Account created! Redirecting to sign in...");
      window.setTimeout(() => router.push("/login"), 1000);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create account."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-overlay" />

      <Link href="/" className="auth-brand">
        <span className="brand-symbol">✦</span> Roam Route
      </Link>

      <section className="auth-layout">
        <div className="auth-intro">
          <span className="eyebrow">YOUR ADVENTURE BEGINS</span>
          <h1>
            Find your
            <br />
            <em>kind of somewhere.</em>
          </h1>
          <p>
            Create your account, discover incredible places, and
            start planning the journey you have always imagined.
          </p>
          <div className="travel-note">
            <span className="note-icon">⌖</span>
            <span>
              <strong>One account. Endless possibilities.</strong>
              <small>Your next chapter starts here.</small>
            </span>
          </div>
        </div>

        <div className="auth-card">
          <div className="card-top-icon">✦</div>
          <p className="card-kicker">JOIN THE JOURNEY</p>
          <h2>Create your account</h2>
          <p className="card-description">
            Sign up and start planning your next adventure.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="username">Choose a username</label>
            <input
              id="username"
              autoComplete="username"
              placeholder="Your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              maxLength={100}
              required
            />

            <label htmlFor="password">Create a password</label>
            <div className="password-wrap">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <label htmlFor="confirmPassword">Confirm password</label>
            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Enter your password again"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            {error && <p className="auth-error">{error}</p>}
            {success && <p className="auth-success">{success}</p>}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create account  →"}
            </button>
          </form>

          <p className="auth-switch">
            Already a member? <Link href="/login">Sign in</Link>
          </p>
          <p className="secure-note">
            ✧ Your next adventure starts here
          </p>
        </div>
      </section>
    </main>
  );
}
