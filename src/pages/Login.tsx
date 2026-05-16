import { useState } from "react";
import LoginRight from "../assets/LoginRight.png"

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex items-center justify-center px-4 py-10">
      <div className="relative w-full max-w-6xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl">
        <div className="pointer-events-none absolute -top-20 -left-20 h-60 w-60 rounded-full bg-indigo-200 opacity-50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-violet-200 opacity-50 blur-3xl" />

        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
          <div className="relative overflow-hidden bg-slate-50 p-10">
            <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-indigo-100 opacity-70 blur-3xl" />
            <div className="relative z-10 text-center">
              <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-indigo-600 text-white shadow-lg shadow-indigo-200/40">
                ✨
              </div>
              <h1 className="text-3xl font-semibold text-slate-900">Master Your Craft</h1>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Join the elite community of trainers driving educational excellence.
              </p>
            </div>
            <div className="mt-10 flex justify-center">
              <img
                src={LoginRight}
                alt="design"
                className="w-full max-w-[380px] rounded-[24px] shadow-2xl"
              />
            </div>
          </div>

          <div className="p-10">
            <h2 className="text-3xl font-semibold text-slate-900">Welcome back</h2>
            <p className="mt-3 text-sm text-slate-500">
              Login to your trainer account to manage your students.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="text-sm font-medium text-slate-700">Email address</label>
                <div className="mt-3 flex items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <span className="text-slate-400">📧</span>
                  <input
                    type="email"
                    className="w-full border-0 bg-transparent p-0 text-sm outline-none"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-700">Password</label>
                  <a href="#" className="text-sm font-semibold text-indigo-600 hover:underline">
                    Forgot password?
                  </a>
                </div>
                <div className="mt-3 flex items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <span className="text-slate-400">🔒</span>
                  <input
                    type="password"
                    className="w-full border-0 bg-transparent p-0 text-sm outline-none"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-3xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Login →
              </button>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-xs uppercase tracking-[0.18em] text-slate-400">or</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              <button
                type="button"
                className="w-full rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                <img
                  src="https://www.svgrepo.com/show/355037/google.svg"
                  className="mr-2 h-5 w-5"
                  alt="google"
                />
                Continue with Google
              </button>

              <p className="text-center text-sm text-slate-500">
                New to BravIQ?{' '}
                <button type="button" className="font-semibold text-indigo-600">
                  Create an account
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}