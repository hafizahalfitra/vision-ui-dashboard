"use client";

import {
    CreditCard,
    Plus,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
    Trash2,
    Edit3,
    MoreHorizontal,
    Building2,
    FileText,
    AlertCircle,
} from "lucide-react";

/* ───────────── DATA ───────────── */
const invoices = [
    { date: "March, 01, 2020", id: "#MS-415646", price: "$180" },
    { date: "February, 10, 2021", id: "#RV-126749", price: "$250" },
    { date: "April, 05, 2020", id: "#QW-103578", price: "$120" },
    { date: "June, 25, 2019", id: "#MS-415646", price: "$180" },
    { date: "March, 01, 2019", id: "#AR-803481", price: "$300" },
];

const billingInfo = [
    {
        name: "Oliver Liam",
        company: "Viking Burrito",
        email: "oliver@burrito.com",
        vat: "FRB1235476",
    },
    {
        name: "Lucas Harper",
        company: "Stone Tech Zone",
        email: "lucas@stone-tech.com",
        vat: "FRB1235476",
    },
    {
        name: "Ethan James",
        company: "Fiber Notion",
        email: "ethan@fiber.com",
        vat: "FRB1235476",
    },
];

const newestTransactions = [
    {
        name: "Netflix",
        description: "27 March 2020, at 12:30 PM",
        value: "- $ 2,500",
        type: "error" as const,
    },
    {
        name: "Apple",
        description: "27 March 2020, at 04:30 AM",
        value: "+ $ 2,000",
        type: "success" as const,
    },
];

const yesterdayTransactions = [
    {
        name: "Stripe",
        description: "26 March 2020, at 13:45 PM",
        value: "+ $ 750",
        type: "success" as const,
    },
    {
        name: "HubSpot",
        description: "26 March 2020, at 12:30 PM",
        value: "+ $ 1,000",
        type: "success" as const,
    },
    {
        name: "HubSpot",
        description: "26 March 2020, at 08:30 AM",
        value: "+ $ 2,500",
        type: "success" as const,
    },
    {
        name: "Webflow",
        description: "26 March 2020, at 05:00 AM",
        value: "Pending",
        type: "pending" as const,
    },
];

/* ───────────── PAGE ───────────── */
export default function BillingPage() {
    return (
        <div className="space-y-6 animate-fade-in pb-10">
            {/* ═══════ ROW 1 ═══════ */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* ─── LEFT COLUMN (8/12) ─── */}
                <div className="lg:col-span-8 space-y-6">
                    {/* Top sub-grid: MasterCard + Credit Balance */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                        {/* MASTER CARD */}
                        <MasterCardComponent />

                        {/* CREDIT BALANCE */}
                        <CreditBalanceCard />
                    </div>

                    {/* PAYMENT METHOD */}
                    <PaymentMethodCard />
                </div>

                {/* ─── RIGHT COLUMN (4/12) ─── */}
                <div className="lg:col-span-4">
                    <InvoicesCard />
                </div>
            </div>

            {/* ═══════ ROW 2 ═══════ */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* BILLING INFORMATION (7/12) */}
                <div className="md:col-span-7">
                    <BillingInformationCard />
                </div>

                {/* YOUR TRANSACTIONS (5/12) */}
                <div className="md:col-span-5">
                    <TransactionsCard />
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   MASTER CARD
   ═══════════════════════════════════════════════════════ */
function MasterCardComponent() {
    return (
        <div
            id="billing-mastercard"
            className="relative overflow-hidden rounded-[20px] p-6 min-h-[240px] flex flex-col justify-between"
            style={{
                background:
                    "linear-gradient(127.09deg, rgba(6, 11, 40, 0.94) 19.41%, rgba(10, 14, 35, 0.49) 76.65%)",
                backgroundImage: `linear-gradient(127.09deg, rgba(6, 11, 40, 0.94) 19.41%, rgba(10, 14, 35, 0.49) 76.65%), url("data:image/svg+xml,%3Csvg width='400' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%230075FF' stop-opacity='0.3'/%3E%3Cstop offset='100%25' stop-color='%23582CFF' stop-opacity='0.2'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23g)' width='400' height='300'/%3E%3Ccircle cx='350' cy='50' r='120' fill='%230075FF' opacity='0.08'/%3E%3Ccircle cx='80' cy='220' r='80' fill='%23582CFF' opacity='0.06'/%3E%3C/svg%3E")`,
                border: "1px solid rgba(255,255,255,0.1)",
            }}
        >
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-blue-500/10 blur-xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-purple-500/10 blur-xl" />

            {/* Top row: Chip + Wifi */}
            <div className="relative z-10 flex justify-between items-start">
                {/* Chip */}
                <div className="w-12 h-8 rounded-md bg-gradient-to-br from-amber-200 to-amber-400 opacity-80" />
                {/* Wifi / Contactless icon */}
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-white/70"
                >
                    <path
                        d="M12 18.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM12 12c3.04 0 5.5 2.46 5.5 5.5h-2A3.5 3.5 0 0012 14v-2zm0-4c5.52 0 10 4.48 10 10h-2a8 8 0 00-8-8V8z"
                        fill="currentColor"
                    />
                </svg>
            </div>

            {/* Card number */}
            <div className="relative z-10">
                <h4 className="text-white text-xl md:text-2xl tracking-[4px] font-semibold mb-5 font-mono">
                    7812 2139 0823 XXXX
                </h4>
                <div className="flex space-x-10">
                    <div>
                        <p className="text-white/50 text-[10px] uppercase font-bold tracking-wider">
                            VALID THRU
                        </p>
                        <p className="text-white text-sm font-bold">05/24</p>
                    </div>
                    <div>
                        <p className="text-white/50 text-[10px] uppercase font-bold tracking-wider">
                            CVV
                        </p>
                        <p className="text-white text-sm font-bold">09X</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   CREDIT BALANCE
   ═══════════════════════════════════════════════════════ */
function CreditBalanceCard() {
    return (
        <div
            id="billing-credit-balance"
            className="glass-card rounded-[20px] p-6 flex flex-col"
        >
            {/* Balance box with gradient background */}
            <div
                className="rounded-[18px] p-5 mb-6 flex flex-col"
                style={{
                    background:
                        "linear-gradient(127.09deg, rgba(6, 11, 40, 0.94) 19.41%, rgba(10, 14, 35, 0.49) 76.65%)",
                    border: "1px solid rgba(255,255,255,0.08)",
                }}
            >
                <div className="flex justify-between items-center mb-3">
                    <span className="text-white/60 text-xs font-medium">
                        Credit Balance
                    </span>
                    <MoreHorizontal size={18} className="text-white/60 cursor-pointer" />
                </div>
                <div className="flex justify-between items-center">
                    <h2 className="text-white text-3xl font-bold">$25,215</h2>
                    {/* Mini graph SVG */}
                    <svg
                        width="58"
                        height="20"
                        viewBox="0 0 58 20"
                        fill="none"
                        className="text-green-400"
                    >
                        <path
                            d="M1 17L10 12L18 15L28 5L38 10L48 3L57 8"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
            </div>

            {/* NEWEST label */}
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-3">
                NEWEST
            </p>

            {/* Recent item */}
            <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-[rgba(34,41,78,0.7)] flex items-center justify-center">
                        <Building2 size={18} className="text-green-400" />
                    </div>
                    <div>
                        <p className="text-white text-xs font-bold">Bill & Taxes</p>
                        <p className="text-gray-500 text-[10px]">Today, 16:36</p>
                    </div>
                </div>
                <span className="text-white text-xs font-bold">-$154.50</span>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   PAYMENT METHOD
   ═══════════════════════════════════════════════════════ */
function PaymentMethodCard() {
    return (
        <div id="billing-payment-method" className="glass-card rounded-[20px] p-6">
            <div className="flex justify-between items-center mb-6">
                <h6 className="text-white font-bold text-base">Payment Method</h6>
                <button className="bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold py-2.5 px-5 rounded-xl transition-all flex items-center shadow-lg shadow-blue-600/25 uppercase tracking-wide">
                    <Plus size={14} className="mr-2" /> Add a new card
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Mastercard */}
                <div className="border-2 border-gray-600/50 rounded-[20px] py-[22px] px-5 flex justify-between items-center hover:border-gray-500/50 transition-colors">
                    <div className="flex items-center space-x-4">
                        {/* Mastercard icon */}
                        <svg width="28" height="18" viewBox="0 0 28 18" fill="none">
                            <circle cx="10" cy="9" r="8" fill="#EB001B" />
                            <circle cx="18" cy="9" r="8" fill="#F79E1B" />
                            <path
                                d="M14 2.8a8 8 0 010 12.4 8 8 0 000-12.4z"
                                fill="#FF5F00"
                            />
                        </svg>
                        <span className="text-white text-xs font-medium">
                            7812 2139 0823 XXXX
                        </span>
                    </div>
                    <Edit3
                        size={14}
                        className="text-gray-400 cursor-pointer hover:text-white transition-colors"
                    />
                </div>

                {/* Visa */}
                <div className="border-2 border-gray-600/50 rounded-[20px] py-[22px] px-5 flex justify-between items-center hover:border-gray-500/50 transition-colors">
                    <div className="flex items-center space-x-4">
                        {/* Visa icon - FIXED VERSION */}
                        <svg
                            width="45" // Diperlebar agar tidak memotong huruf terakhir
                            height="20"
                            viewBox="0 0 45 20"
                            fill="none"
                            className="overflow-visible" // Memastikan jika ada sedikit offset tidak langsung terpotong
                        >
                            <text
                                x="2"
                                y="15"
                                fill="#1A1F71"
                                fontSize="16"
                                fontWeight="900"
                                fontStyle="italic"
                                fontFamily="Arial, sans-serif"
                                letterSpacing="-1"
                            >
                                VISA
                            </text>
                        </svg>
                        <span className="text-white text-xs font-medium">
                            7812 2139 0823 XXXX
                        </span>
                    </div>
                    <Edit3
                        size={14}
                        className="text-gray-400 cursor-pointer hover:text-white transition-colors"
                    />
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   INVOICES
   ═══════════════════════════════════════════════════════ */
function InvoicesCard() {
    return (
        <div
            id="billing-invoices"
            className="glass-card rounded-[20px] p-6 h-full flex flex-col"
        >
            <div className="flex justify-between items-center mb-7">
                <h6 className="text-white font-bold text-base">Invoices</h6>
                <button className="bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold py-2 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/25 uppercase tracking-wide">
                    View All
                </button>
            </div>
            <ul className="space-y-0 flex-1 flex flex-col justify-between">
                {invoices.map((inv, i) => (
                    <li
                        key={i}
                        className="flex justify-between items-center py-3"
                    >
                        <div>
                            <p className="text-white text-xs font-medium">{inv.date}</p>
                            <p className="text-gray-500 text-[10px] mt-0.5">{inv.id}</p>
                        </div>
                        <div className="flex items-center text-gray-400 hover:text-white cursor-pointer transition-all group">
                            <span className="text-xs font-medium mr-2">{inv.price}</span>
                            <FileText size={14} className="group-hover:text-white" />
                            <span className="text-[10px] font-medium ml-1">PDF</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   BILLING INFORMATION
   ═══════════════════════════════════════════════════════ */
function BillingInformationCard() {
    return (
        <div id="billing-information" className="glass-card rounded-[20px] p-6">
            <h6 className="text-white font-bold text-base mb-2">
                Billing Information
            </h6>
            <div className="space-y-5 mt-5">
                {billingInfo.map((user, i) => (
                    <div
                        key={i}
                        className="rounded-[20px] p-5 border border-white/5"
                        style={{
                            background:
                                "linear-gradient(127.09deg, rgba(6, 11, 40, 0.94) 19.41%, rgba(10, 14, 35, 0.49) 76.65%)",
                        }}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <h6 className="text-white text-sm font-bold capitalize">
                                {user.name}
                            </h6>
                            <div className="flex space-x-4">
                                <button className="flex items-center text-red-500 text-[10px] font-bold uppercase hover:text-red-400 transition-colors">
                                    <Trash2 size={12} className="mr-1" /> Delete
                                </button>
                                <button className="flex items-center text-white/60 text-[10px] font-bold uppercase hover:text-white transition-colors">
                                    <Edit3 size={12} className="mr-1" /> Edit
                                </button>
                            </div>
                        </div>
                        <div className="space-y-1.5 text-[11px]">
                            <p className="text-gray-500">
                                Company Name:{" "}
                                <span className="text-white/80 font-normal ml-2 capitalize">
                                    {user.company}
                                </span>
                            </p>
                            <p className="text-gray-500">
                                Email Address:{" "}
                                <span className="text-white/80 font-normal ml-2">
                                    {user.email}
                                </span>
                            </p>
                            <p className="text-gray-500">
                                VAT Number:{" "}
                                <span className="text-white/80 font-normal ml-2">
                                    {user.vat}
                                </span>
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   YOUR TRANSACTIONS
   ═══════════════════════════════════════════════════════ */
function TransactionsCard() {
    return (
        <div
            id="billing-transactions"
            className="glass-card rounded-[20px] p-6 h-full"
        >
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5">
                <h6 className="text-white font-bold text-base capitalize">
                    Your Transaction&apos;s
                </h6>
                <div className="flex items-center text-gray-500 text-[10px] font-medium mt-2 sm:mt-0">
                    <Calendar size={12} className="mr-1.5 text-white" /> 23 - 30 March
                    2020
                </div>
            </div>

            {/* NEWEST Section */}
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-4">
                Newest
            </p>
            <ul className="space-y-2 mb-5">
                {newestTransactions.map((tx, i) => (
                    <TransactionItem key={`new-${i}`} {...tx} />
                ))}
            </ul>

            {/* YESTERDAY Section */}
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-4">
                Yesterday
            </p>
            <ul className="space-y-2">
                {yesterdayTransactions.map((tx, i) => (
                    <TransactionItem key={`yest-${i}`} {...tx} />
                ))}
            </ul>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   TRANSACTION ITEM
   ═══════════════════════════════════════════════════════ */
function TransactionItem({
    name,
    description,
    value,
    type,
}: {
    name: string;
    description: string;
    value: string;
    type: "success" | "error" | "pending";
}) {
    const colorMap = {
        success: {
            border: "border-green-500",
            text: "text-green-500",
            icon: <ArrowUpRight size={14} />,
        },
        error: {
            border: "border-red-500",
            text: "text-red-500",
            icon: <ArrowDownRight size={14} />,
        },
        pending: {
            border: "border-gray-500",
            text: "text-gray-400",
            icon: <AlertCircle size={14} />,
        },
    };

    const c = colorMap[type];

    return (
        <li className="flex justify-between items-center py-2">
            <div className="flex items-center">
                <div
                    className={`w-9 h-9 rounded-full border-2 flex items-center justify-center mr-3 ${c.border} ${c.text}`}
                >
                    {c.icon}
                </div>
                <div>
                    <p className="text-white text-xs font-bold">{name}</p>
                    <p className="text-gray-500 text-[10px]">{description}</p>
                </div>
            </div>
            <span className={`text-xs font-bold ${c.text}`}>{value}</span>
        </li>
    );
}