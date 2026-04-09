"use client";

import { useState } from "react";
import {
    PenSquare,
    Settings,
    Box,
    MessageSquare,
    Plus,
    ArrowRight,
    Zap,
    Car,
    Leaf,
    BatteryCharging,
} from "lucide-react";

/* ══════════════════════════════════════════
   PROFILE PAGE — matches Vision UI Figma
   ══════════════════════════════════════════ */
export default function ProfilePage() {
    return (
        <div className="space-y-6 animate-fade-in pb-10">
            {/* ═══ HEADER CARD ═══ */}
            <HeaderCard />

            {/* ═══ ROW 1: Welcome + Car Informations + Profile Info ═══ */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-4">
                    <WelcomeCard />
                </div>
                <div className="xl:col-span-5">
                    <CarInformationsCard />
                </div>
                <div className="xl:col-span-3">
                    <ProfileInfoCard />
                </div>
            </div>

            {/* ═══ ROW 2: Platform Settings + Projects ═══ */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-3">
                    <PlatformSettingsCard />
                </div>
                <div className="xl:col-span-9">
                    <ProjectsSection />
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   HEADER CARD
   ═══════════════════════════════════════════════════════ */
function HeaderCard() {
    const [activeTab, setActiveTab] = useState(0);
    const tabs = [
        { icon: Box, label: "OVERVIEW" },
        { icon: MessageSquare, label: "TEAMS" },
        { icon: Settings, label: "PROJECTS" },
    ];

    return (
        <div id="profile-header" className="glass-card rounded-[20px] p-5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                {/* Avatar + Name */}
                <div className="flex items-center space-x-5">
                    <div className="relative">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-300 flex items-center justify-center text-white text-2xl font-bold shadow-xl">
                            S
                        </div>
                    </div>
                    <div>
                        <h5 className="text-white text-lg font-bold">Mark Johnson</h5>
                        <p className="text-gray-400 text-xs font-medium">
                            mark@simmmple.com
                        </p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 p-1 bg-[#0f1535]/60 rounded-2xl">
                    {tabs.map((tab, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveTab(i)}
                            className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-[10px] font-bold transition-all duration-300 ${activeTab === i
                                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                                : "text-gray-400 hover:text-white"
                                }`}
                        >
                            <tab.icon size={14} />
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   WELCOME CARD
   ═══════════════════════════════════════════════════════ */
function WelcomeCard() {
    return (
        <div
            id="profile-welcome"
            className="relative overflow-hidden rounded-[20px] p-7 min-h-[400px] flex flex-col justify-between"
            style={{
                backgroundImage: "url('/welcome-bg.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#060b28]/40" />

            <div className="relative z-10">
                <h2 className="text-white text-2xl font-bold mb-1">Welcome back!</h2>
                <p className="text-white/80 text-sm font-medium">
                    Nice to see you, Mark Johnson!
                </p>
            </div>

            <div className="relative z-10">
                <a
                    href="#"
                    className="text-white text-xs font-medium flex items-center hover:opacity-80 transition-all group"
                >
                    Tap to record
                    <ArrowRight
                        size={14}
                        className="ml-1.5 transition-transform group-hover:translate-x-1"
                    />
                </a>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   CAR INFORMATIONS CARD
   ═══════════════════════════════════════════════════════ */
function CarInformationsCard() {
    return (
        <div className="glass-card rounded-[20px] p-6 h-full flex flex-col">
            <div className="mb-6 shrink-0">
                <h6 className="text-white font-bold text-base mb-1">Car Informations</h6>
                <p className="text-gray-500 text-xs font-medium">Hello, Mark Johnson! Your Car is ready.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 flex-1 items-center">
                {/* Sisi Kiri: Circular Progress */}
                <div className="flex flex-col items-center justify-center lg:w-[35%] w-full shrink-0">
                    <div className="relative w-40 h-40 flex items-center justify-center">
                        {/* SVG Progress Anda */}
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,0.05)" strokeWidth="8" fill="transparent" />
                            <circle cx="80" cy="80" r="70" stroke="url(#carGradient)" strokeWidth="10" fill="transparent" strokeDasharray={440} strokeDashoffset={440 * (1 - 0.68)} strokeLinecap="round" />
                        </svg>
                        <div className="absolute flex flex-col items-center text-center">
                            <Zap size={20} className="text-green-400 mb-1" />
                            <h2 className="text-white text-3xl font-bold leading-none">68%</h2>
                            <p className="text-gray-500 text-[10px] uppercase font-bold mt-1 tracking-tighter">Current Load</p>
                        </div>
                    </div>
                    <div className="text-center mt-6">
                        <p className="text-white text-lg font-bold">0h 58 min</p>
                        <p className="text-gray-500 text-[10px]">Time to full charge</p>
                    </div>
                </div>

                {/* Sisi Rapi: Grid Kartu Statistik (Diberi ruang lebih lega) */}
                <div className="grid grid-cols-2 gap-3 lg:w-[65%] w-full self-center">
                    <StatMiniCard label="Battery Health" value="76%" icon={<BatteryCharging size={18} />} iconBg="bg-blue-600" />
                    <StatMiniCard label="Efficiency" value="+20%" icon={<Leaf size={18} />} iconBg="bg-green-600/20" isChart />
                    <StatMiniCard label="Consumption" value="163W/km" icon={<Zap size={18} />} iconBg="bg-blue-600" />
                    <StatMiniCard label="This Week" value="1.342km" icon={<Car size={18} />} iconBg="bg-blue-600/20" isChart />
                </div>
            </div>
        </div>
    );
}

function StatMiniCard({ label, value, icon, iconBg, isChart }: any) {
    return (
        <div className="glass-card bg-[#15193b]/60 rounded-[20px] p-4 flex items-center justify-between border border-white/5 shadow-xl min-h-[90px] w-full">
            {/* Sisi Kiri: Kontainer Teks (Diberi flex-1 agar teks punya ruang maksimal) */}
            <div className="flex flex-col flex-1 min-w-0 pr-2">
                <p className="text-gray-500 text-[8px] xl:text-[9px] font-bold uppercase tracking-widest leading-none mb-1 whitespace-nowrap overflow-hidden text-ellipsis">
                    {label}
                </p>
                <h3 className="text-white text-sm xl:text-base font-bold leading-tight break-words">
                    {value}
                </h3>

                {/* Chart kecil (Hanya muncul jika isChart true) */}
                {isChart && (
                    <div className="w-full h-4 mt-1">
                        <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="w-full h-full opacity-60">
                            <path
                                d="M0 25 Q 25 5, 50 20 T 100 10"
                                fill="none"
                                stroke="#22d3ee"
                                strokeWidth="4"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                )}
            </div>

            {/* Sisi Kanan: Kotak Ikon Lebih Kecil (Ukuran w-9 h-9) */}
            <div className={`shrink-0 w-9 h-9 flex items-center justify-center rounded-lg ${iconBg} text-white shadow-lg`}>
                {/* Mengecilkan icon Lucide di dalam kotak */}
                <div className="scale-75 flex items-center justify-center">
                    {icon}
                </div>
            </div>
        </div>
    );
}
/* ═══════════════════════════════════════════════════════
   PROFILE INFORMATIONS
   ═══════════════════════════════════════════════════════ */
function ProfileInfoCard() {
    return (
        <div
            id="profile-info"
            className="glass-card rounded-[20px] p-6 min-h-[400px] flex flex-col"
        >
            <div className="flex justify-between items-center mb-4">
                <h6 className="text-white font-bold text-base">
                    Profile Informations
                </h6>
                <PenSquare
                    size={14}
                    className="text-gray-400 cursor-pointer hover:text-white transition-all"
                />
            </div>
            <p className="text-gray-400 text-xs leading-relaxed mb-8">
                Hi, I&apos;m Mark Johnson, Decisions: If you can&apos;t decide, the
                answer is no. If two equally difficult paths, choose the one more
                painful in the short term (pain avoidance is creating an illusion of
                equality).
            </p>
            <div className="space-y-4 text-xs mt-auto">
                <div className="h-px bg-white/5 mb-4" />
                <p className="text-gray-500 font-medium">
                    Full Name:{" "}
                    <span className="text-white font-normal ml-2">Mark Johnson</span>
                </p>
                <p className="text-gray-500 font-medium">
                    Mobile:{" "}
                    <span className="text-white font-normal ml-2">
                        (44) 123 1234 123
                    </span>
                </p>
                <p className="text-gray-500 font-medium">
                    Email:{" "}
                    <span className="text-white font-normal ml-2">
                        mark@simmmple.com
                    </span>
                </p>
                <p className="text-gray-500 font-medium">
                    Location:{" "}
                    <span className="text-white font-normal ml-2">United States</span>
                </p>
                <div className="flex items-center space-x-4 pt-2">
                    <span className="text-gray-500 font-medium">Social Media:</span>
                    <a
                        href="#"
                        className="text-blue-500 hover:scale-110 transition-transform"
                    >
                        <i className="fab fa-facebook text-base" />
                    </a>
                    <a
                        href="#"
                        className="text-cyan-400 hover:scale-110 transition-transform"
                    >
                        <i className="fab fa-twitter text-base" />
                    </a>
                    <a
                        href="#"
                        className="text-pink-500 hover:scale-110 transition-transform"
                    >
                        <i className="fab fa-instagram text-base" />
                    </a>
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   PLATFORM SETTINGS
   ═══════════════════════════════════════════════════════ */
function PlatformSettingsCard() {
    return (
        <div
            id="profile-platform-settings"
            className="glass-card rounded-[20px] p-6 h-full"
        >
            <h6 className="text-white font-bold text-base capitalize mb-6">
                Platform Settings
            </h6>

            <div className="space-y-6">
                {/* ACCOUNT Section */}
                <div>
                    <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-5">
                        Account
                    </p>
                    <ToggleItem
                        label="Email me when someone follows me"
                        defaultChecked
                    />
                    <ToggleItem label="Email me when someone answers on my post" />
                    <ToggleItem
                        label="Email me when someone mentions me"
                        defaultChecked
                    />
                </div>

                {/* APPLICATION Section */}
                <div>
                    <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-5">
                        Application
                    </p>
                    <ToggleItem label="New launches and projects" />
                    <ToggleItem label="Monthly product updates" defaultChecked />
                    <ToggleItem label="Subscribe to newsletter" defaultChecked />
                    <ToggleItem label="Receive mails weekly" />
                </div>
            </div>
        </div>
    );
}

function ToggleItem({
    label,
    defaultChecked = false,
}: {
    label: string;
    defaultChecked?: boolean;
}) {
    const [checked, setChecked] = useState(defaultChecked);

    return (
        <div className="flex items-center space-x-3 mb-4 last:mb-0">
            <button
                onClick={() => setChecked(!checked)}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${checked ? "bg-blue-600" : "bg-[#1B1F3D]"
                    }`}
            >
                {/* Lingkaran Putih (Knob) */}
                <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${checked ? "translate-x-[18px]" : "translate-x-[2px]"
                        }`}
                />
            </button>

            {/* Label Text */}
            <span className="text-gray-400 text-[12px] font-normal leading-tight">
                {label}
            </span>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   PROJECTS SECTION
   ═══════════════════════════════════════════════════════ */

const projectImages = [
    "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
];

const projects = [
    {
        id: "#1",
        title: "Modern",
        desc: "As Uber works through a huge amount of internal management turmoil.",
        img: projectImages[0],
    },
    {
        id: "#2",
        title: "Scandinavian",
        desc: "Music is something that every person has his or her own specific opinion about.",
        img: projectImages[1],
    },
    {
        id: "#3",
        title: "Minimalist",
        desc: "Different people have different taste, and various types of music.",
        img: projectImages[2],
    },
];

// Ganti bagian ini di kode Anda
const teamAvatars = [
    "https://i.pravatar.cc/150?u=1",
    "https://i.pravatar.cc/150?u=2",
    "https://i.pravatar.cc/150?u=3",
    "https://i.pravatar.cc/150?u=4",
];
function ProjectsSection() {
    return (
        <div id="profile-projects" className="glass-card rounded-[20px] p-6">
            <div className="mb-6">
                <h6 className="text-white font-bold text-base">Projects</h6>
                <p className="text-gray-500 text-xs font-medium">
                    Architects design houses
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {projects.map((project, i) => (
                    <ProjectCard key={i} {...project} />
                ))}
            </div>
        </div>
    );
}

function ProjectCard({
    id,
    title,
    desc,
    img,
}: {
    id: string;
    title: string;
    desc: string;
    img: string;
}) {
    return (
        <div className="group flex flex-col h-full">
            {/* Image Container - Menggunakan aspect ratio tetap */}
            <div className="relative overflow-hidden rounded-[20px] mb-4 aspect-[16/9] bg-[#1a1f37]">
                <img
                    src={img}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b28]/60 to-transparent" />
            </div>

            {/* Content - Pembungkus Flex Grow agar tinggi konten seragam */}
            <div className="flex-1 flex flex-col">
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">
                    Project {id}
                </p>
                <h6 className="text-white text-sm font-bold mt-1 mb-2 capitalize">
                    {title}
                </h6>

                {/* Deskripsi dengan tinggi tetap (h-10) agar baris di bawahnya sejajar */}
                <p className="text-gray-400 text-[11px] leading-relaxed mb-6 line-clamp-2 h-8 overflow-hidden">
                    {desc}
                </p>

                {/* Action Row - Bagian Avatars & View All */}
                <div className="mt-auto flex justify-between items-center gap-2">
                    {/* Group Avatars */}
                    <div className="flex -space-x-2 shrink-0">
                        {teamAvatars.map((src, i) => (
                            <img
                                key={i}
                                src={src}
                                alt={`team-${i}`}
                                className="w-6 h-6 rounded-full border-2 border-[#0f1535] bg-gray-800"
                            />
                        ))}
                    </div>

                    {/* Button View All - Diberi shrink-0 agar tidak mengecil */}
                    <button className="shrink-0 text-white text-[10px] font-bold border border-white/20 px-4 py-1.5 rounded-xl hover:bg-white/10 active:scale-95 transition-all uppercase tracking-wide">
                        View All
                    </button>
                </div>
            </div>
        </div>
    );
}