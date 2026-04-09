"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface NavLinkProps {
  href: string;
  icon: React.ElementType; // Menggunakan Lucide Icon
  children: React.ReactNode;
}

export default function NavLink({ href, icon: Icon, children }: NavLinkProps) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link 
      href={href} 
      className={`flex items-center space-x-3 p-3 rounded-2xl transition-all duration-300 no-underline ${
        active 
          ? "bg-[#1a1f37]/80 text-white shadow-lg shadow-black/20" 
          : "text-gray-400 hover:text-white hover:bg-white/5"
      }`}
    >
      {/* Box Ikon */}
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 ${
        active 
          ? "bg-blue-600 shadow-[0_0_15px_rgba(0,117,255,0.4)]" 
          : "bg-[#1a1f37] border border-white/10"
      }`}>
        <Icon 
          size={14} 
          className={active ? "text-white" : "text-blue-500"} 
        />
      </div>

      {/* Teks Menu */}
      <span className={`text-[11px] tracking-wide ${
        active ? "font-bold text-white" : "font-medium"
      }`}>
        {children}
      </span>
    </Link>
  );
}