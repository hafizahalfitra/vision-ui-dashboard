"use client";

import { usePathname } from "next/navigation";
import { Search, User } from "lucide-react";

const routeNames: Record<string, string> = {
  "/": "Dashboard",
  "/tables": "Tables",
  "/billing": "Billing",
  "/profile": "Profile",
  "/login": "Sign In",
  "/register": "Sign Up",
};

export default function Navbar() {
  const pathname = usePathname();
  const pageName = routeNames[pathname] || "Dashboard";

  return (
    <nav
      id="main-navbar"
      className="flex justify-between items-center px-6 py-3 mb-6 sticky top-4 z-40 rounded-2xl bg-[#060b28]/50 backdrop-blur-xl border border-white/10 shadow-lg"
    >
      <div className="text-sm">
        <div className="flex items-center text-[10px] opacity-60 mb-1">
          <span className="text-gray-400">Pages</span>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-white">{pageName}</span>
        </div>
        <h6 className="font-bold text-white text-sm capitalize">{pageName}</h6>
      </div>

      <div className="flex items-center space-x-4">
        <div className="hidden md:flex bg-[#0f1535] border border-white/10 rounded-2xl px-4 py-2 items-center w-48">
          <Search size={12} className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Type here..."
            className="bg-transparent text-[11px] outline-none w-full text-white placeholder:text-gray-500"
          />
        </div>
        <button className="text-[11px] font-bold text-white hover:text-blue-400 transition-all flex items-center">
          <User size={12} className="mr-1.5" />
          Sign In
        </button>
      </div>
    </nav>
  );
}