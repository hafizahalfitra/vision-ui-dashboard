"use client";
import React from "react";
import Link from "next/link";

export default function LoginPage() {
  return (
    /* fixed inset-0 z-[9999] memastikan halaman ini menutupi Sidebar/Navbar global dari layout utama */
    <div className="fixed inset-0 z-[9999] min-h-screen bg-[#020515] flex flex-col font-sans overflow-hidden">

      {/* NAVBAR ATAS (Floating Glassmorphism) */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-[1000px] z-20">
        <nav className="glass-container flex items-center justify-between px-8 py-4 rounded-2xl border border-white/10 backdrop-blur-xl bg-white/5 shadow-2xl">
          <span className="text-white text-[10px] font-extrabold uppercase tracking-[0.2em]">Vision UI Free</span>

          <div className="hidden md:flex items-center space-x-8">
            {/* Navigasi ke Dashboard Utama (src/app/page.tsx) */}
            <Link href="/" className="text-white text-[10px] uppercase font-bold tracking-widest hover:opacity-70 transition-all flex items-center gap-2">
              <i className="fas fa-chart-pie text-[12px]" /> Dashboard
            </Link>
            <Link href="/profile" className="text-white text-[10px] uppercase font-bold tracking-widest hover:opacity-70 transition-all flex items-center gap-2">
              <i className="fas fa-user text-[12px]" /> Profile
            </Link>
            <Link href="/register" className="text-white text-[10px] uppercase font-bold tracking-widest hover:opacity-70 transition-all flex items-center gap-2">
              <i className="fas fa-user-circle text-[12px]" /> Sign Up
            </Link>
            <Link href="/login" className="text-white text-[10px] uppercase font-bold tracking-widest hover:opacity-70 transition-all flex items-center gap-2">
              <i className="fas fa-key text-[12px]" /> Sign In
            </Link>
          </div>

          <button className="bg-[#0075ff] hover:bg-blue-500 text-white text-[10px] font-bold px-6 py-2.5 rounded-xl uppercase tracking-widest transition-all shadow-lg shadow-blue-500/20">
            Free Download
          </button>
        </nav>
      </div>

      <div className="flex flex-1 flex-col lg:flex-row h-full">
        {/* SISI KIRI: Background Futuristik (bg-login.png) */}
        <div className="hidden lg:flex lg:w-[48%] relative items-center justify-center h-full">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('/bg-login.png')`, 
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#020515]/20 via-transparent to-[#020515]/60" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
              <p className="text-white/60 uppercase tracking-[0.4em] text-[10px] mb-4 font-extrabold">
                Inspired by the future:
              </p>
              <h1 className="text-white text-4xl font-extrabold tracking-[0.2em] uppercase leading-tight drop-shadow-2xl">
                The Vision UI <br /> Dashboard
              </h1>
            </div>
          </div>
        </div>

        {/* SISI KANAN: Form Sign In */}
        <div className="flex-1 flex flex-col justify-center items-center px-6 py-20 lg:px-20 bg-[#020515] relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] -z-10" />

          <div className="w-full max-w-[360px] space-y-10">
            <div className="text-left space-y-2">
              <h2 className="text-white text-3xl font-bold tracking-tight">Nice to see you!</h2>
              <p className="text-gray-400 text-sm font-medium">Enter your email and password to sign in</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-white text-[11px] font-bold ml-1 uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-[#0f123b] border border-white/10 rounded-2xl px-4 py-4 text-white text-[13px] focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600 shadow-inner"
                />
              </div>

              <div className="space-y-2">
                <label className="text-white text-[11px] font-bold ml-1 uppercase tracking-wider">Password</label>
                <input
                  type="password"
                  placeholder="Your password"
                  className="w-full bg-[#0f123b] border border-white/10 rounded-2xl px-4 py-4 text-white text-[13px] focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-gray-600 shadow-inner"
                />
              </div>

              <div className="flex items-center gap-3 py-1">
                <label className="relative inline-flex items-center cursor-pointer group">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-10 h-5 bg-gray-700 rounded-full peer peer-checked:bg-blue-600 transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5 shadow-lg"></div>
                  <span className="ml-3 text-[11px] font-medium text-white tracking-wide">Remember me</span>
                </label>
              </div>

              {/* Tombol Sign In diarahkan ke Dashboard Utama (src/app/page.tsx) */}
              <Link 
                href="/" 
                className="w-full bg-[#0075ff] hover:bg-blue-500 text-white font-extrabold text-[11px] py-4 rounded-2xl shadow-xl shadow-blue-500/30 transition-all uppercase tracking-[0.2em] active:scale-95 text-center block"
              >
                Sign In
              </Link>
            </form>

            <div className="text-center">
              <p className="text-gray-500 text-xs font-medium">
                Don't have an account? <Link href="/signup" className="text-white font-bold hover:underline ml-1 transition-all">Sign up</Link>
              </p>
            </div>

            <div className="pt-12 text-center space-y-4">
              <p className="text-gray-600 text-[10px] uppercase tracking-[0.2em] font-bold leading-relaxed">
                © 2021, Made with ❤️ by Simmmple & Creative Tim for a better web
              </p>
              <div className="flex justify-center space-x-6">
                <a href="#" className="text-gray-500 text-[10px] uppercase font-bold tracking-widest hover:text-white transition-all">Marketplace</a>
                <a href="#" className="text-gray-500 text-[10px] uppercase font-bold tracking-widest hover:text-white transition-all">Blog</a>
                <a href="#" className="text-gray-500 text-[10px] uppercase font-bold tracking-widest hover:text-white transition-all">License</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}