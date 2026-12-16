"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Flower2 } from "lucide-react";

/**
 * Demo sign-in. Sets the `petalnest_auth` cookie the proxy checks for
 * protected routes. Replace with Firebase Auth (and verify the session
 * server-side) before launch — a client-set cookie is not real auth.
 */
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const signIn = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters (demo rule).");
      return;
    }
    document.cookie = "petalnest_auth=1; path=/; max-age=604800; samesite=lax";
    router.push("/");
    router.refresh();
  };

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-petal px-4 py-12">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blush/80 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-gold/30 blur-3xl" />
      <div className="relative w-full max-w-md rounded-[2rem] bg-white p-8 shadow-bloom ring-1 ring-blush/60">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 hover:text-rose">
          <ArrowLeft className="h-4 w-4" /> Back to shop
        </Link>
        <div className="mt-6 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-rose text-white shadow-bloom">
            <Flower2 className="h-7 w-7" />
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-wine">Welcome back</h1>
          <p className="mt-1 text-sm text-ink/60">Sign in to track orders and save favourites.</p>
        </div>
        <form onSubmit={signIn} className="mt-7 space-y-4" noValidate>
          <div>
            <label htmlFor="email" className="text-sm font-semibold text-wine">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-2xl border border-blush bg-petal/60 px-4 py-3 outline-none transition focus:border-rose focus:bg-white focus:ring-2 focus:ring-rose/20"
            />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-semibold text-wine">Password</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-2xl border border-blush bg-petal/60 px-4 py-3 outline-none transition focus:border-rose focus:bg-white focus:ring-2 focus:ring-rose/20"
            />
          </div>
          {error && (
            <p role="alert" className="rounded-2xl bg-blush/60 px-4 py-3 text-sm font-medium text-wine">
              {error}
            </p>
          )}
          <button className="w-full rounded-full bg-rose py-3.5 font-semibold text-white transition hover:bg-wine">
            Sign in
          </button>
          <p className="text-center text-xs leading-relaxed text-ink/50">
            Demo sign-in — any email and a 6+ character password works.
            Wire up Firebase Auth before launch.
          </p>
        </form>
      </div>
    </div>
  );
}
