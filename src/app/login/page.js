"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

   

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.success) {

      //  ADD THIS (IMPORTANT)
      document.cookie = `user=${encodeURIComponent(
        JSON.stringify(data.user)
      )}; path=/`;

      router.push("/");
      router.refresh();

    } else {
      alert(data.message || "Invalid credentials");
    }
  }


  return (
    <div className="min-h-screen flex">
      {/* LEFT SIDE */}
      <div
        className="hidden lg:flex w-1/2 relative bg-cover bg-center"
        style={{ backgroundImage: "url('/login-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-white p-16 flex flex-col justify-center">
          <h2 className="text-4xl font-bold mb-6">
            Solve a puzzle every day,<br /> and sharpen your mind.
          </h2>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-white px-8">
        <div className="w-full max-w-md">

           

          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome Back
            </h2>
            <img src="/img/hand.png" className="h-8 w-8" />
          </div>


          <p className="text-gray-600 mb-8">
            Login to continue your puzzle journey
          </p>

          <form onSubmit={handleLogin} className="space-y-6">

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-xl px-4 py-3
                           bg-white text-gray-900 placeholder-gray-400
                           focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-xl px-4 py-3
                           bg-white text-gray-900 placeholder-gray-400
                           focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-blue-700 hover:bg-blue-800
                         text-white py-3 rounded-xl font-semibold"
            >
              {loading ? "Logging in..." : "Login →"}
            </button>

          </form>

          <p className="text-sm text-gray-600 mt-6 text-center">
            Don’t have an account?{" "}
            <Link
              href="/register"
              className="text-blue-700 font-semibold hover:underline"
            >
              Register now
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}


