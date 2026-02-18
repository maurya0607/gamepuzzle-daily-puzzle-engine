"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const cookieUser = document.cookie
      .split("; ")
      .find((row) => row.startsWith("user="));

    if (cookieUser) {
      try {
        const value = decodeURIComponent(cookieUser.split("=")[1]);
        setUser(JSON.parse(value));
      } catch {
        setUser(null);
      }
    }
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    document.cookie = "user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    window.location.href = "/login";
  };

  const navStyle = (path) =>
    `block px-3 py-2 rounded-lg transition ${pathname === path
      ? "bg-white text-blue-700 font-semibold"
      : "hover:bg-white/20"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-blue-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

         
        <Link href="/" className="flex items-center gap-5">
          <img src="/bluestock-logo.png" className="h-10" />

          {/* Hide on mobile, show on tablet+ */}
          <span className="hidden sm:block text-xl font-bold">
            Bluestock Puzzle
          </span>
        </Link>


        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-4">
          {!user ? (
            <>
              <Link href="/login" className={navStyle("/login")}>Login</Link>
              <Link href="/register" className={navStyle("/register")}>Register</Link>
            </>
          ) : (
            <>
              <Link href="/" className={navStyle("/")}>Home</Link>
              <Link href="/puzzle-game" className={navStyle("/puzzle-game")}>Puzzle Game</Link>
              <Link href="/dashboard" className={navStyle("/dashboard")}>Dashboard</Link>
              <Link href="/leaderboard" className={navStyle("/leaderboard")}>Leaderboard</Link>

              <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded-lg">
                Logout
              </button>
            </>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button className="md:hidden flex flex-col gap-1" onClick={() => setOpen(!open)}>
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
          <span className="w-6 h-0.5 bg-white"></span>
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-blue-800 px-6 py-4 space-y-2">
          {!user ? (
            <>
              <Link href="/login" className={navStyle("/login")}>Login</Link>
              <Link href="/register" className={navStyle("/register")}>Register</Link>
            </>
          ) : (
            <>
              <Link href="/" className={navStyle("/")}>Home</Link>
              <Link href="/puzzle-game" className={navStyle("/puzzle-game")}>Puzzle Game</Link>
              <Link href="/dashboard" className={navStyle("/dashboard")}>Dashboard</Link>
              <Link href="/leaderboard" className={navStyle("/leaderboard")}>Leaderboard</Link>

              <button onClick={handleLogout} className="w-full bg-red-500 px-4 py-2 rounded-lg">
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
