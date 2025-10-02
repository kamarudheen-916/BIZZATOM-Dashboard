// src/pages/auth/AdminLogin.tsx
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/store";
import { login } from "@/store/authSlice";
import { useLocation, useNavigate } from "react-router-dom";
import { PATHS } from "@/config/paths";
import companyLogo from "@/assets/logo.svg";
import toast from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState("admin@gmail.com"); // for easier testing
  const [password, setPassword] = useState("qwerty123"); // for easier testing
  const location = useLocation();
  const from = (location.state as any)?.from || PATHS.dashboard; 
  const dispatch = useDispatch<AppDispatch>();
  const nav = useNavigate();
  const { status, error } = useSelector((s: RootState) => s.auth);
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await dispatch(login({ email, password }));
    if (login.fulfilled.match(res)) {
      nav(from, { replace: true }); // redirect to the page user intended to visit
      toast.success("Login successful");
    } else {
      toast.error(error || "Login failed");
    }
  };

  return (
    <main className="min-h-screen relative">
      {/* Background image with dark overlay */}
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: "url('/assets/login-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-gray-900/60" />

      {/* Centered card */}
      <section className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="rounded-2xl bg-white backdrop-blur border border-orange-100 shadow-xl">
            <div className="px-8 pt-8 text-center">
              {/* Company logo */}
              <div className="flex justify-center">
                <img
                  src={`${companyLogo}`}
                  alt="Company"
                  className="h-16 w-auto object-contain"
                />
              </div>

              <h1 className="mt-4 text-2xl font-semibold text-gray-900">
                Sign in to admin
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Enter credentials to access the dashboard
              </p>
            </div>

            <form onSubmit={onSubmit} className="px-8 pb-8 pt-6 space-y-5">
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                  placeholder="admin@example.com"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Password
                  </label>
                  {/* <a
                    href="/auth/forgot"
                    className="text-sm text-orange-600 hover:text-orange-500"
                  >
                    Forgot password?
                  </a> */}
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                  placeholder="••••••••"
                />
              </div>

              {/* <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 bg-white text-orange-600 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
              </div> */}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center rounded-lg bg-orange-600 px-4 py-2.5 text-white font-medium hover:bg-orange-500 focus:outline-none focus:ring-4 focus:ring-orange-500/30"
              >
                Log in to your account
              </button>

              {/* <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <a
                  href="/auth/register"
                  className="text-orange-600 hover:text-orange-500"
                >
                  Create one
                </a>
              </p> */}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
