"use client";
import { Home, Table, CreditCard, User, FileText, Rocket } from "lucide-react";
import NavLink from "./NavLink";

export default function Sidebar() {
  return (
    <aside className="w-64 fixed inset-y-0 left-0 m-4 rounded-3xl glass-card hidden lg:flex flex-col p-6 z-50 overflow-y-auto no-scrollbar">
      {/* Header / Logo */}
      <div className="relative mb-8 pt-2">
        <div className="text-center text-white tracking-[3px] text-[12px] font-bold uppercase">
          Vision UI Free
        </div>
        <div className="h-[1px] w-full mt-6 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      </div>

      {/* Main Menu */}
      <nav className="space-y-2">
        <NavLink href="/" icon={Home}>Dashboard</NavLink>
        <NavLink href="/tables" icon={Table}>Tables</NavLink>
        <NavLink href="/billing" icon={CreditCard}>Billing</NavLink>

        {/* Label Section */}
        <div className="pt-6 px-4 mb-2">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[2px] opacity-60">
            Account Pages
          </p>
        </div>

        <NavLink href="/profile" icon={User}>Profile</NavLink>
        <NavLink href="/login" icon={FileText}>Sign In</NavLink>
        <NavLink href="/register" icon={Rocket}>Sign Up</NavLink>
      </nav>

      {/* Optional: Card Upgrade di bagian bawah sidebar */}
      <div className="mt-auto pt-10">
        <div className="p-4 rounded-2xl bg-blue-600 bg-[url('https://demos.creative-tim.com/vision-ui-dashboard-react/static/media/white-curved.083e9894.jpg')] bg-cover relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-white font-bold text-xs">Need help?</p>
            <p className="text-white/80 text-[10px] mt-1">Please check our docs</p>    
            <button
              suppressHydrationWarning 
              className="w-full mt-4 py-2 bg-white text-black text-[10px] font-bold rounded-xl ..."
            >
              Documentation
            </button>

          </div>
        </div>
      </div>
    </aside>
  );
}