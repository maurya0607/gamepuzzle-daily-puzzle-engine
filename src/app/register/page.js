"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.success) {
      alert("Registered Successfully");
      router.push("/login");
    } else {
      alert(data.message);
    }
  }

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE (IMAGE SECTION) */}
      <div
        className="hidden lg:flex w-1/2 relative bg-cover bg-center"
        style={{
          backgroundImage: "url('/register-bg.jpg')" // add image in public folder
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-white p-16 flex flex-col justify-center">
          <h2 className="text-4xl font-bold mb-6 leading-snug">
            Join Bluestock Puzzle <br />
            and challenge your brain daily.
          </h2>

          <p className="text-lg opacity-80">
            Create your account and start solving today.
          </p>

          <div className="mt-12 text-sm opacity-70">
            Trusted by puzzle lovers worldwide
          </div>
        </div>
      </div>

      {/* RIGHT SIDE (FORM SECTION) */}
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-white px-8">

        <div className="w-full max-w-md">

           {/* 🚀 */}

          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Create Account
          </h2>
            <img src="/img/Rock.png" className="h-8 w-8" />
          </div>

          <p className="text-gray-600 mb-8">
            Start your puzzle journey today
          </p>

          <form onSubmit={handleRegister} className="space-y-6">

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                required
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-300 rounded-lg px-4 py-3
                     bg-white text-gray-900 placeholder-gray-400
                     focus:ring-2 focus:ring-blue-600
                     focus:border-blue-600
                     outline-none transition"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                required
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-3
                     bg-white text-gray-900 placeholder-gray-400
                     focus:ring-2 focus:ring-blue-600
                     focus:border-blue-600
                     outline-none transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                required
                type="password"
                placeholder="••••••••"
                className="w-full border border-gray-300 rounded-lg px-4 py-3
                     bg-white text-gray-900 placeholder-gray-400
                     focus:ring-2 focus:ring-blue-600
                     focus:border-blue-600
                     outline-none transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-blue-700 hover:bg-blue-800
                   text-white py-3 rounded-lg font-semibold
                   transition-all duration-300 disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Register →"}
            </button>

          </form>

          <p className="text-sm text-gray-600 mt-6 text-center">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-blue-700 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </div>


    </div>
  );
}
