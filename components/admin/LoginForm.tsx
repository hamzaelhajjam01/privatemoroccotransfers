"use client";

import { useRef, useState } from "react";

/** Staff sign-in card for /admin/login. Posts to /api/admin-session. */
export default function LoginForm({ next }: { next: string }) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [state, setState] = useState<"idle" | "busy" | "ok">("idle");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const card = useRef<HTMLDivElement>(null);

  function shake() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    card.current?.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "translateX(-4px)" }, { transform: "translateX(0)" }],
      { duration: 320, easing: "ease-out" }
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!password) {
      setError("Enter your password.");
      input.current?.focus();
      return;
    }
    setState("busy");
    setError("");
    try {
      const res = await fetch("/api/admin-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, remember }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setState("ok");
        window.location.replace(next);
        return;
      }
      setState("idle");
      if (data.error === "locked") setError(`Too many tries. Wait ${data.minutes} minute${data.minutes > 1 ? "s" : ""} and try again.`);
      else if (data.error === "not_set_up") setError("Sign-in is not set up yet. Ask the owner to set the staff password.");
      else if (data.error === "wrong") setError(data.left > 0 && data.left <= 3 ? `Wrong password. ${data.left} ${data.left > 1 ? "tries" : "try"} left.` : "Wrong password.");
      else setError("Something went wrong. Try again.");
      setPassword("");
      shake();
      input.current?.focus();
    } catch {
      setState("idle");
      setError("No connection. Check your internet and try again.");
    }
  }

  return (
    <div className="lg-card" ref={card}>
      <img className="lg-logo" src="/brand/logo-black.svg" alt="Private Morocco Transfers" width={190} height={36} />
      <h1>Staff sign-in</h1>
      <p className="lg-sub">Quote maker for the booking team.</p>

      <form onSubmit={submit} noValidate>
        <label className="lg-label" htmlFor="lg-pass">Password</label>
        <div className={`lg-pass${error ? " err" : ""}`}>
          <svg className="lg-lock" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg>
          <input
            id="lg-pass"
            ref={input}
            type={show ? "text" : "password"}
            autoComplete="current-password"
            autoFocus
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError("");
            }}
            aria-invalid={!!error}
            aria-describedby={error ? "lg-err" : undefined}
          />
          <button type="button" className="lg-eye" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}>
            {show ? (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A9.8 9.8 0 0 1 12 5c5 0 9 5 9 7a10.7 10.7 0 0 1-2.4 3.3M6.1 6.1C4 7.5 3 9.6 3 12c0 2 4 7 9 7 1.6 0 3.1-.4 4.4-1.1" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 12c0-2 4-7 9-7s9 5 9 7-4 7-9 7-9-5-9-7z" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg>
            )}
          </button>
        </div>
        {error && <p className="lg-err" id="lg-err" role="alert">{error}</p>}

        <label className="lg-remember">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          <span>Keep me signed in for 30 days</span>
        </label>

        <button type="submit" className="lg-btn" disabled={state !== "idle"}>
          {state === "busy" ? <span className="lg-spin" aria-label="Signing in" /> : state === "ok" ? "Opening…" : "Sign in"}
        </button>
      </form>

      <p className="lg-help">Forgot the password? Ask the owner on WhatsApp.</p>
    </div>
  );
}
