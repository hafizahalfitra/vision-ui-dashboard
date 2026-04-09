import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";


const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vision UI Dashboard",
  description: "Vision UI Dashboard - Next.js Migration",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* FontAwesome CDN for icons */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        />
      </head>
      <body
        className={`${jakarta.className} antialiased bg-[#060b28] text-white overflow-x-hidden`}
      >
        <div className="flex min-h-screen">
          {/* SIDEBAR */}
          <Sidebar />

          {/* MAIN CONTENT AREA */}
          <div className="flex-1 lg:ml-72 flex flex-col min-h-screen p-4 md:p-8">
            {/* TOP NAVIGATION */}
            <Navbar />

            {/* PAGE CONTENT */}
            <main className="flex-1">{children}</main>

            {/* FOOTER */}
            <footer className="mt-16 mb-8 flex flex-col md:flex-row justify-between items-center text-[11px] text-gray-500 border-t border-white/5 pt-6">
              <p>© 2026, Made with ❤️ by Vision UI Team</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-all">
                  Marketplace
                </a>
                <a href="#" className="hover:text-white transition-all">
                  License
                </a>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}