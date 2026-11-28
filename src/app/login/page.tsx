
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(username.trim(), password);
      router.push("/trip-planner");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Login failed. Please try again."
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
          <span className="eyebrow">EXPLORE · DISCOVER · WANDER</span>
          <h1>
            Your next
            <br />
            <em>adventure awaits.</em>
          </h1>
          <p>
            Discover beautiful places across India, build your dream route,
            and turn your next journey into a story worth telling.
          </p>

          <div className="travel-note">
            <span className="note-icon">✈</span>
            <span>
              <strong>Your journey, your way.</strong>
              <small>One account. Endless possibilities.</small>
            </span>
          </div>
        </div>

        <div className="auth-card">
          <div className="card-top-icon">✦</div>
          <p className="card-kicker">WELCOME BACK</p>
          <h2>Sign in to explore</h2>
          <p className="card-description">
            Your next adventure is just one step away.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="username">Username</label>
            <input
              id="username"
              autoComplete="username"
              placeholder="Enter your username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />

            <label htmlFor="password">Password</label>
            <div className="password-wrap">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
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

            {error && <p className="auth-error">{error}</p>}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing you in..." : "Sign in →"}
            </button>
          </form>

          <p className="auth-switch">
            New to Roam Route? <Link href="/signup">Create an account</Link>
          </p>
          <p className="secure-note">
            ✧ Made for curious souls and open roads
          </p>
        </div>
      </section>
    </main>
  );
}
