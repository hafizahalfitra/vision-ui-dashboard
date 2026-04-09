"use client";

import React from "react";
import {
  Wallet, Globe, FileText, ShoppingCart, Smile, Users,
  Target, MoreVertical, ArrowRight, TrendingUp, Bell, Plus, ShoppingBag, CreditCard, Key, CheckCircle2
} from "lucide-react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

// --- DATA DUMMY ---
const salesData = [
  { name: "Jan", sales: 200 }, { name: "Feb", sales: 450 }, { name: "Mar", sales: 300 },
  { name: "Apr", sales: 350 }, { name: "May", sales: 250 }, { name: "Jun", sales: 400 },
  { name: "Jul", sales: 320 }, { name: "Aug", sales: 380 }, { name: "Sep", sales: 280 },
  { name: "Oct", sales: 420 }, { name: "Nov", sales: 300 }, { name: "Dec", sales: 450 },
];

const activeUsersData = [
  { name: "M", users: 300 }, { name: "T", users: 200 }, { name: "W", users: 150 },
  { name: "T", users: 400 }, { name: "F", users: 250 }, { name: "S", users: 350 },
  { name: "S", users: 200 },
];

const stats = [
  { title: "Today's Money", amount: "$53,000", percentage: "+55%", icon: Wallet },
  { title: "Today's Users", amount: "2,300", percentage: "+3%", icon: Globe },
  { title: "New Clients", amount: "+3,462", percentage: "-2%", icon: FileText },
  { title: "Total Sales", amount: "$103,430", percentage: "+5%", icon: ShoppingCart },
];

const projects = [
  { name: "Chakra Soft UI Version", logo: "XD", budget: "$14,000", completion: 60, color: "text-pink-500" },
  { name: "Add Progress Track", logo: "A", budget: "$3,000", completion: 10, color: "text-blue-400" },
  { name: "Fix Platform Errors", logo: "S", budget: "Not set", completion: 100, color: "text-cyan-400" },
  { name: "Launch our Mobile App", logo: "M", budget: "$32,000", completion: 100, color: "text-green-400" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in pb-10">

      {/* --- SECTION 1: STATS GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="glass-card p-4 rounded-3xl flex justify-between items-center border border-white/10">
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{stat.title}</p>
              <div className="flex items-center space-x-2 mt-1">
                <h3 className="text-xl font-bold text-white tracking-tight">{stat.amount}</h3>
                <span className={`text-[11px] font-bold ${stat.percentage.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.percentage}
                </span>
              </div>
            </div>
            <div className="w-11 h-11 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <stat.icon size={20} className="text-white" />
            </div>
          </div>
        ))}
      </div>

      {/* --- SECTION 2: WELCOME, SATISFACTION, REFERRAL --- */}
      <div className="grid grid-cols-1 md:grid-cols-5 lg:grid-cols-3 gap-6">
        {/* Welcome Card */}
        <div className="relative group overflow-hidden rounded-3xl min-h-[360px] flex flex-col justify-end p-8 border border-white/10 md:col-span-3 lg:col-span-1">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: "url('/jelyfish.png')" }}
          ></div>
          <div className="absolute inset-0 bg-[#060b28]/70"></div>
          <div className="relative z-10">
            <p className="text-white/60 text-sm font-medium">Welcome back,</p>
            <h2 className="text-3xl font-bold text-white mt-1">Mark Johnson</h2>
            <p className="text-gray-300 text-sm mt-4 max-w-xs leading-relaxed">Glad to see you again! Ask me anything about your project progress.</p>
            <button className="mt-10 text-white text-xs font-bold flex items-center group hover:opacity-80 transition-all">
              Tap to record <ArrowRight size={14} className="ml-2 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Satisfaction Rate */}
        <div className="glass-card p-6 rounded-3xl border border-white/10 flex flex-col items-center justify-between md:col-span-2 lg:col-span-1 min-h-[360px]">
          <div className="w-full">
            <h2 className="text-lg font-bold text-white">Satisfaction Rate</h2>
            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">From all projects</p>
          </div>
          <div className="relative flex items-center justify-center">
            <Smile className="absolute text-blue-500 z-10" size={40} />
            <div className="w-44 h-44 rounded-full border-[10px] border-blue-600/10 flex items-center justify-center">
              <div className="absolute inset-0 border-[10px] border-blue-500 border-t-transparent border-r-transparent -rotate-45 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
              <div className="text-center mt-20">
                <p className="text-[10px] text-gray-400 font-bold">0%</p>
              </div>
            </div>
          </div>
          <div className="w-full bg-[#060b28] p-4 rounded-3xl border border-white/5 flex justify-between items-center">
            <span className="text-[10px] text-gray-500 font-bold uppercase">0%</span>
            <span className="text-2xl font-bold text-white">95%</span>
            <span className="text-[10px] text-gray-500 font-bold uppercase">100%</span>
          </div>
        </div>

        {/* REFERRAL TRACKING - UPDATED DESIGN */}
        <div className="glass-card p-6 rounded-3xl border border-white/10 flex flex-col md:col-span-5 lg:col-span-1 min-h-[360px]">
          <div className="flex justify-between items-center w-full mb-6">
            <h2 className="text-lg font-bold text-white">Referral Tracking</h2>
            <div className="bg-[#1a1f37] p-2 rounded-xl cursor-pointer hover:bg-white/5 transition-colors">
              <MoreVertical size={16} className="text-blue-500" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 flex-1">
            {/* Kolom Kiri: Info Cards */}
            <div className="space-y-4 flex flex-col justify-center">
              <div className="bg-[#0f1535] p-5 rounded-2xl border border-white/5 shadow-inner">
                <p className="text-[12px] text-gray-400 font-medium mb-1">Invited</p>
                <h5 className="text-xl font-bold text-white">145 people</h5>
              </div>

              <div className="bg-[#0f1535] p-5 rounded-2xl border border-white/5 shadow-inner">
                <p className="text-[12px] text-gray-400 font-medium mb-1">Bonus</p>
                <h5 className="text-xl font-bold text-white">1,465</h5>
              </div>
            </div>

            {/* Lingkaran Progres (Safety Score) */}
            <div className="relative flex flex-col items-center justify-center py-4">
              <div className="relative w-40 h-40 flex items-center justify-center">
                {/* SVG untuk Semicircle Gauge */}
                <svg className="w-full h-full transform -rotate-90">
                  {/* Background Circle (Track) */}
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-white/5"
                    strokeDasharray="440"
                    strokeDashoffset="110" // Membuat bentuk C
                    strokeLinecap="round"
                  />
                  {/* Progress Circle (Green Gradient Effect) */}
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="url(#greenGradient)"
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray="440"
                    strokeDashoffset="150" // Sesuaikan dengan nilai score (9.3/10)
                    strokeLinecap="round"
                    className="drop-shadow-[0_0_8px_rgba(34,197,94,0.4)]"
                  />
                  <defs>
                    <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#05cd99" />
                      <stop offset="100%" stopColor="#05cd99" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Teks di tengah Score */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-[12px] text-gray-400 font-bold uppercase tracking-widest">Safety</p>
                  <h2 className="text-4xl font-bold text-white leading-tight">9.3</h2>
                  <p className="text-[10px] text-gray-500 font-medium">Total Score</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- SECTION 3: CHARTS --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-white/10">
          <div className="mb-6">
            <h6 className="text-white font-bold text-sm">Sales overview</h6>
            <p className="text-[11px] text-gray-400"><span className="text-green-400 font-bold">(+5) more</span> in 2021</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3182ce" stopOpacity={0.3} /><stop offset="95%" stopColor="#3182ce" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#718096', fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#718096', fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f1535', border: 'none', borderRadius: '12px', color: '#fff' }} />
                <Area type="monotone" dataKey="sales" stroke="#3182ce" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-white/10 flex flex-col justify-between">
          <div className="h-[200px] bg-gradient-to-br from-blue-600 to-blue-400 rounded-2xl p-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activeUsersData}><Bar dataKey="users" fill="#fff" radius={[4, 4, 4, 4]} barSize={6} /></BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6">
            <h6 className="text-white font-bold text-sm">Active Users</h6>
            <p className="text-[11px] text-gray-400 mb-6 font-medium">(+23) than last week</p>
            <div className="grid grid-cols-4 gap-2">
              <MiniStat label="Users" value="32,984" progress={60} />
              <MiniStat label="Clicks" value="2,42m" progress={80} />
              <MiniStat label="Sales" value="2,400$" progress={40} />
              <MiniStat label="Items" value="320" progress={50} />
            </div>
          </div>
        </div>
      </div>

      {/* --- SECTION 4: PROJECTS & ORDERS --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-white/10">
          <div className="flex justify-between items-center mb-6 px-2">
            <div>
              <h6 className="text-white font-bold text-sm">Projects</h6>
              <div className="flex items-center text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-widest">
                <CheckCircle2 size={12} className="text-green-400 mr-1" /> 30 done this month
              </div>
            </div>
            <MoreVertical size={16} className="text-gray-500 cursor-pointer" />
          </div>
          <div className="overflow-x-auto px-2">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 text-[10px] uppercase font-bold border-b border-white/5 tracking-widest">
                  <th className="pb-4">Companies</th><th className="pb-4">Budget</th><th className="pb-4 text-right">Completion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {projects.map((p, i) => (
                  <tr key={i} className="group hover:bg-white/5 transition-all">
                    <td className="py-4 flex items-center space-x-3">
                      <div className={`w-7 h-7 rounded-lg bg-[#1a1f37] border border-white/10 flex items-center justify-center font-bold text-[10px] ${p.color}`}>{p.logo}</div>
                      <span className="text-xs font-bold text-white">{p.name}</span>
                    </td>
                    <td className="py-4 text-[11px] text-gray-400 font-bold">{p.budget}</td>
                    <td className="py-4">
                      <div className="flex flex-col items-end space-y-1">
                        <span className="text-[10px] font-bold text-blue-400">{p.completion}%</span>
                        <div className="w-32 bg-white/10 h-1 rounded-full overflow-hidden">
                          <div className="bg-blue-600 h-full rounded-full" style={{ width: `${p.completion}%` }}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-white/10">
          <h6 className="text-white font-bold text-sm">Orders overview</h6>
          <p className="text-[11px] text-gray-400 mb-6 font-medium"><span className="text-green-400 font-bold">+30%</span> this month</p>
          <div className="space-y-6 relative ml-2">
            <div className="absolute left-[9px] top-2 bottom-2 w-[1px] bg-white/10"></div>
            <OrderItem icon={<Bell size={12} />} title="$2400, Design changes" date="22 DEC 7:20 PM" color="text-blue-500" />
            <OrderItem icon={<Plus size={12} />} title="New order #1832412" date="21 DEC 11:21 PM" color="text-red-500" />
            <OrderItem icon={<ShoppingCart size={12} />} title="Server Payments for April" date="21 DEC 9:28 PM" color="text-cyan-400" />
            <OrderItem icon={<CreditCard size={12} />} title="New card added for order #4395133" date="20 DEC 3:52 PM" color="text-orange-400" />
            <OrderItem icon={<Key size={12} />} title="Unlock packages for Development" date="19 DEC 11:35 PM" color="text-purple-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---
function MiniStat({ label, value, progress }: any) {
  return (
    <div className="space-y-1">
      <p className="text-[9px] text-gray-500 font-bold uppercase">{label}</p>
      <p className="text-[11px] font-bold text-white">{value}</p>
      <div className="w-full bg-white/10 h-[3px] rounded-full overflow-hidden"><div className="bg-white h-full" style={{ width: `${progress}%` }}></div></div>
    </div>
  )
}

function OrderItem({ icon, title, date, color }: any) {
  return (
    <div className="flex items-start space-x-4 relative z-10">
      <div className={`${color} bg-[#060b28] p-1.5 rounded-full border border-current scale-75`}>{icon}</div>
      <div>
        <p className="text-xs font-bold text-white">{title}</p>
        <p className="text-[10px] text-gray-500 font-bold mt-0.5 tracking-tight">{date}</p>
      </div>
    </div>
  )
}