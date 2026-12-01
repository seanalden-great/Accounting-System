// // src/components/Header.tsx
// import { 
//   Plus, Receipt, Monitor, Search, 
//   Bell, Clock, Globe, User, ToggleLeft, PanelLeftClose
// } from "lucide-react";

// export default function Header() {
//   return (
//     <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-10">
//       {/* Kiri: Quick Actions */}
//       <div className="flex items-center gap-2">
//         <button className="flex items-center gap-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 px-3 py-1.5 rounded border border-transparent hover:border-slate-200 transition-colors text-sm font-medium">
//           <Plus size={16} className="text-blue-600" /> Jual
//         </button>
//         <button className="flex items-center gap-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 px-3 py-1.5 rounded border border-transparent hover:border-slate-200 transition-colors text-sm font-medium">
//           <Plus size={16} className="text-blue-600" /> Beli
//         </button>
//         <button className="flex items-center gap-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 px-3 py-1.5 rounded border border-transparent hover:border-slate-200 transition-colors text-sm font-medium">
//           <Receipt size={16} className="text-blue-600" /> Biaya
//         </button>
//         <button className="flex items-center gap-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 px-3 py-1.5 rounded border border-transparent hover:border-slate-200 transition-colors text-sm font-medium">
//           <Monitor size={16} className="text-blue-600" /> Kasir
//         </button>
//         <button className="flex items-center gap-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 px-3 py-1.5 rounded border border-transparent hover:border-slate-200 transition-colors text-sm font-medium">
//           <Search size={16} className="text-blue-600" /> Cari
//         </button>
//       </div>

//       {/* Kanan: Profil & Notifikasi */}
//       <div className="flex items-center gap-4">
//         <span className="text-xs font-bold text-slate-700 hidden md:block">
//           PT BERLIANMANDIRI PERKASA
//         </span>
        
//         <div className="flex items-center gap-3 text-slate-400 border-l border-slate-200 pl-4">
//           <button className="hover:text-blue-600 flex items-center gap-1 border border-slate-200 rounded px-1.5 py-0.5 text-xs font-semibold">
//             ID
//           </button>
//           <button className="hover:text-blue-600 relative">
//             <Clock size={18} />
//           </button>
//           <button className="hover:text-blue-600 relative">
//             <Bell size={18} />
//             <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
//           </button>
//           <button className="hover:text-blue-600">
//             <ToggleLeft size={20} className="text-slate-300" />
//           </button>
//           <button className="bg-slate-100 p-1.5 rounded-full text-slate-500 hover:bg-slate-200">
//             <User size={18} />
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }

// src/components/Header.tsx
// import { 
//   Plus, Receipt, Monitor, Search, 
//   Bell, Clock, User, ToggleLeft
// } from "lucide-react";

// export default function Header() {
//   return (
//     <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-10">
//       {/* Kiri: Quick Actions */}
//       <div className="flex items-center gap-2">
//       </div>

//       {/* Kanan: Profil & Notifikasi */}
//       <div className="flex items-center gap-4">
//         {/* Teks Perusahaan diubah ke text-orange-400 */}
//         <span className="text-xs font-bold text-red-500 hidden md:block">
//           PT MEKATATA PERKASA MAKMUR
//         </span>
        
//         <div className="flex items-center gap-3 text-slate-400 border-l border-slate-200 pl-4">
//           <button className="hover:text-blue-600 relative">
//             <Bell size={18} />
//             <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
//           </button>
//           <button className="bg-slate-100 p-1.5 rounded-full text-slate-500 hover:bg-slate-200">
//             <User size={18} />
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }

// // src/components/Header.tsx
// import { useState, useEffect, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   Bell,
//   User,
//   Moon,
//   Sun,
//   Globe,
//   Clock,
//   CheckCircle,
//   X,
// } from "lucide-react";

// export type AlertItem = {
//   id: number | string;
//   reference_no?: string;
//   contact_name: string;
//   due_date: string; // format: YYYY-MM-DD
//   total: number;
// };

// export type BankAccountOption = {
//   code: string;
//   name: string;
// };

// type QuickPayTarget = {
//   type: "po" | "so";
//   id: number | string;
//   ref: string;
//   amount: number;
//   isSales: boolean;
// };

// type HeaderProps = {
//   poAlerts?: AlertItem[];
//   soAlerts?: AlertItem[];
//   bankAccounts?: BankAccountOption[];
//   onQuickPaySubmit?: (payload: {
//     type: "po" | "so";
//     id: number | string;
//     payment_account: string;
//     due_date: string;
//   }) => Promise<void> | void;
// };

// export default function Header({
//   poAlerts = [],
//   soAlerts = [],
//   bankAccounts = [],
//   onQuickPaySubmit,
// }: HeaderProps) {
//   // --- STATE DARK / LIGHT MODE ---
//   const [isDark, setIsDark] = useState<boolean>(() => {
//     if (typeof window === "undefined") return false;
//     const saved = localStorage.getItem("color-theme");
//     if (saved) return saved === "dark";
//     return window.matchMedia("(prefers-color-scheme: dark)").matches;
//   });

//   // --- STATE BAHASA ---
//   const [locale, setLocale] = useState<"id" | "en">(() => {
//     if (typeof window === "undefined") return "id";
//     return (localStorage.getItem("app-locale") as "id" | "en") || "id";
//   });

//   // --- STATE MODAL QUICK PAY ---
//   const [quickPayTarget, setQuickPayTarget] = useState<QuickPayTarget | null>(
//     null
//   );
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(
//     () => new Date().toISOString().split("T")[0]
//   );
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   useEffect(() => {
//     if (isDark) {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("color-theme", "dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("color-theme", "light");
//     }
//   }, [isDark]);

//   const handleLocaleChange = (lang: "id" | "en") => {
//     setLocale(lang);
//     localStorage.setItem("app-locale", lang);
//   };

//   // --- PENGELOMPOKAN NOTIFIKASI JATUH TEMPO (Sama seperti app.blade.php) ---
//   const todayStr = new Date().toISOString().split("T")[0];

//   const poOverdue = poAlerts.filter((i) => i.due_date < todayStr);
//   const poToday = poAlerts.filter((i) => i.due_date === todayStr);
//   const poUpcoming = poAlerts.filter((i) => i.due_date > todayStr);

//   const soOverdue = soAlerts.filter((i) => i.due_date < todayStr);
//   const soToday = soAlerts.filter((i) => i.due_date === todayStr);
//   const soUpcoming = soAlerts.filter((i) => i.due_date > todayStr);

//   const totalAlertGlobal = poAlerts.length + soAlerts.length;

//   const formatDateId = (dateStr: string) => {
//     const parsed = new Date(dateStr);
//     if (Number.isNaN(parsed.getTime())) return dateStr;
//     return parsed.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const openQuickPay = (
//     type: "po" | "so",
//     id: number | string,
//     ref: string,
//     amount: number,
//     isSales: boolean
//   ) => {
//     setPaymentAccount("");
//     setPaymentDate(new Date().toISOString().split("T")[0]);
//     setQuickPayTarget({ type, id, ref, amount, isSales });
//   };

//   const closeQuickPay = () => {
//     setQuickPayTarget(null);
//   };

//   const handleSubmitQuickPay = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!quickPayTarget || !paymentAccount) return;

//     const confirmed = window.confirm(
//       "Dana akan langsung dicatat ke Jurnal Bank. Lanjutkan?"
//     );
//     if (!confirmed) return;

//     try {
//       setIsSubmitting(true);
//       if (onQuickPaySubmit) {
//         await onQuickPaySubmit({
//           type: quickPayTarget.type,
//           id: quickPayTarget.id,
//           payment_account: paymentAccount,
//           due_date: paymentDate,
//         });
//       }
//       closeQuickPay();
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       {/* WARNA DIBALIK: Gelap di mode default (bg-slate-900), Terang saat dark mode (dark:bg-white) */}
//       <header className="bg-slate-900 dark:bg-white h-16 border-b border-slate-800 dark:border-slate-200 flex items-center justify-between px-4 sticky top-0 z-10 shrink-0 transition-colors duration-300">
//         <div></div>

//         <div className="flex items-center gap-4">
//           <span className="text-xs font-bold text-red-500 hidden md:block">
//             PT MEKATATA PERKASA MAKMUR
//           </span>

//           <div className="flex items-center gap-3 text-slate-400 dark:text-slate-500 border-l border-slate-700 dark:border-slate-200 pl-4 transition-colors">
//             {/* TOMBOL TOGGLE DARK MODE / LIGHT MODE */}
//             <button
//               type="button"
//               onClick={() => setIsDark((prev) => !prev)}
//               title="Ganti Tema"
//               className="hover:text-amber-400 dark:hover:text-blue-600 relative p-1.5 transition-colors focus:outline-none"
//             >
//               {isDark ? <Moon size={18} /> : <Sun size={18} />}
//             </button>

//             {/* TOMBOL GANTI BAHASA */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-amber-400 dark:hover:text-blue-600 relative p-1.5 transition-colors font-bold text-xs flex items-center gap-1"
//               >
//                 <Globe size={16} />
//                 {locale.toUpperCase()}
//               </button>
//               <div className="absolute right-0 mt-2 w-32 bg-slate-800 dark:bg-white border border-slate-700 dark:border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                 <button
//                   type="button"
//                   onClick={() => handleLocaleChange("id")}
//                   className={`w-full text-left block px-4 py-2 text-sm text-slate-200 dark:text-slate-700 hover:bg-slate-700 dark:hover:bg-slate-100 ${
//                     locale === "id"
//                       ? "font-bold text-blue-400 dark:text-blue-600"
//                       : ""
//                   }`}
//                 >
//                   🇮🇩 Indonesia
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleLocaleChange("en")}
//                   className={`w-full text-left block px-4 py-2 text-sm text-slate-200 dark:text-slate-700 hover:bg-slate-700 dark:hover:bg-slate-100 ${
//                     locale === "en"
//                       ? "font-bold text-blue-400 dark:text-blue-600"
//                       : ""
//                   }`}
//                 >
//                   🇬🇧 English
//                 </button>
//               </div>
//             </div>

//             {/* DROPDOWN LONCENG NOTIFIKASI */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-blue-400 dark:hover:text-blue-600 relative p-1.5 transition-colors"
//               >
//                 <Bell size={18} />
//                 {totalAlertGlobal > 0 && (
//                   <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white border border-slate-900 dark:border-white">
//                     {totalAlertGlobal}
//                   </span>
//                 )}
//               </button>

//               {/* ISI DROPDOWN LONCENG (Warna Dibalik) */}
//               <div className="absolute right-0 mt-2 w-80 bg-slate-800 dark:bg-white border border-slate-700 dark:border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                 <div className="bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-3">
//                   <h4 className="font-bold text-slate-800 dark:text-white text-sm">
//                     Pusat Notifikasi Keuangan
//                   </h4>
//                 </div>

//                 <div className="max-h-80 overflow-y-auto custom-scrollbar p-0">
//                   {totalAlertGlobal > 0 ? (
//                     <>
//                       {/* OVERDUE LIST */}
//                       {(poOverdue.length > 0 || soOverdue.length > 0) && (
//                         <>
//                           <div className="bg-red-900/30 dark:bg-red-50 text-red-400 dark:text-red-800 text-xs font-black px-4 py-2 uppercase border-b border-red-900/40 dark:border-red-100">
//                             Lewat Tempo (Menunggak)
//                           </div>
//                           {poOverdue.map((po) => (
//                             <button
//                               key={`po-od-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-400 dark:text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soOverdue.map((so) => (
//                             <button
//                               key={`so-od-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-400 dark:text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}

//                       {/* TODAY LIST */}
//                       {(poToday.length > 0 || soToday.length > 0) && (
//                         <>
//                           <div className="bg-orange-900/30 dark:bg-orange-50 text-orange-400 dark:text-orange-800 text-xs font-black px-4 py-2 uppercase border-b border-t border-orange-900/40 dark:border-orange-100">
//                             Jatuh Tempo Hari Ini
//                           </div>
//                           {poToday.map((po) => (
//                             <button
//                               key={`po-td-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-400 dark:text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soToday.map((so) => (
//                             <button
//                               key={`so-td-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-400 dark:text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}

//                       {/* UPCOMING LIST */}
//                       {(poUpcoming.length > 0 || soUpcoming.length > 0) && (
//                         <>
//                           <div className="bg-yellow-900/30 dark:bg-yellow-50 text-yellow-400 dark:text-yellow-800 text-xs font-black px-4 py-2 uppercase border-b border-t border-yellow-900/40 dark:border-yellow-100">
//                             Mendekati H-7
//                           </div>
//                           {poUpcoming.map((po) => (
//                             <button
//                               key={`po-up-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-400 dark:text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} className="text-yellow-500" />{" "}
//                                 Jatuh Tempo: {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soUpcoming.map((so) => (
//                             <button
//                               key={`so-up-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-700 dark:border-slate-100 hover:bg-slate-700/50 dark:hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-400 dark:text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-100 dark:text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} className="text-yellow-500" />{" "}
//                                 Jatuh Tempo: {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}
//                     </>
//                   ) : (
//                     <div className="p-8 text-center text-slate-400 dark:text-slate-500 text-sm font-medium flex flex-col items-center">
//                       <CheckCircle size={32} className="text-emerald-400 mb-2" />
//                       Selamat! Tidak ada tagihan mendesak.
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* PROFIL */}
//             <Link
//               to="/profile"
//               title="Profil Saya"
//               className="bg-slate-800 dark:bg-slate-100 p-1.5 rounded-full text-slate-300 dark:text-slate-500 hover:bg-slate-700 dark:hover:bg-slate-200 transition-colors block"
//             >
//               <User size={18} />
//             </Link>
//           </div>
//         </div>
//       </header>

//       {/* ============================================== */}
//       {/* MODAL GLOBAL: QUICK PAY (WARNA DIBALIK)        */}
//       {/* ============================================== */}
//       {quickPayTarget && (
//         <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4 backdrop-blur-sm transition-all">
//           <div className="bg-slate-800 dark:bg-white rounded-xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 shadow-2xl transition-colors">
//             <div className="flex justify-between items-center p-5 border-b border-slate-700 dark:border-slate-200 bg-slate-900/50 dark:bg-slate-50">
//               <h3 className="text-lg font-bold text-white dark:text-slate-800">
//                 {quickPayTarget.isSales
//                   ? "Terima Pembayaran Piutang"
//                   : "Bayar Hutang Pemasok"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeQuickPay}
//                 className="text-slate-400 dark:text-slate-500 hover:text-red-400 dark:hover:text-red-500 bg-slate-700 dark:bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitQuickPay} className="p-6 space-y-4">
//               <div className="bg-slate-900/60 dark:bg-slate-50 border border-slate-700 dark:border-slate-200 p-4 rounded-lg text-center">
//                 <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
//                   Total Tagihan
//                 </p>
//                 <p className="text-2xl font-black text-white dark:text-slate-800">
//                   Rp {Math.round(quickPayTarget.amount).toLocaleString("id-ID")}
//                 </p>
//                 <p className="text-sm font-medium text-slate-400 dark:text-slate-600 mt-1">
//                   Ref:{" "}
//                   <b className="text-blue-400 dark:text-blue-700">
//                     {quickPayTarget.ref}
//                   </b>
//                 </p>
//               </div>

//               <div className="space-y-4 pt-2">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-300 dark:text-slate-700 mb-1">
//                     Pilih Rekening Transaksi
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-600 dark:border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-200 dark:text-slate-700 shadow-sm bg-slate-700 dark:bg-white"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Kas atau Bank --
//                     </option>
//                     {bankAccounts.map((bank) => (
//                       <option key={bank.code} value={bank.code}>
//                         [{bank.code}] {bank.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-300 dark:text-slate-700 mb-1">
//                     Tanggal Pelunasan
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-600 dark:border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-medium shadow-sm bg-slate-700 dark:bg-white text-slate-200 dark:text-slate-800"
//                   />
//                 </div>
//               </div>

//               <div className="mt-5 p-3 bg-blue-900/20 dark:bg-blue-50 border border-blue-800/30 dark:border-blue-100 rounded-lg text-xs text-blue-300 dark:text-blue-800 font-medium leading-relaxed">
//                 Transaksi ini akan memotong saldo tagihan dan langsung dicatat
//                 ke Jurnal Buku Besar Bank terpilih.
//               </div>

//               <div className="flex justify-end gap-3 mt-6 border-t border-slate-700 dark:border-slate-100 pt-4">
//                 <button
//                   type="button"
//                   onClick={closeQuickPay}
//                   className="px-5 py-2.5 text-slate-400 dark:text-slate-600 font-bold hover:bg-slate-700 dark:hover:bg-slate-100 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <CheckCircle size={16} />
//                   {isSubmitting ? "Memproses..." : "Lunasi"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// src/components/Header.tsx
// import { useState, useEffect, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import { Bell, User, Globe, Clock, CheckCircle, X } from "lucide-react";

// export type AlertItem = {
//   id: number | string;
//   reference_no?: string;
//   contact_name: string;
//   due_date: string; // format: YYYY-MM-DD
//   total: number;
// };

// export type BankAccountOption = {
//   code: string;
//   name: string;
// };

// type QuickPayTarget = {
//   type: "po" | "so";
//   id: number | string;
//   ref: string;
//   amount: number;
//   isSales: boolean;
// };

// type HeaderProps = {
//   poAlerts?: AlertItem[];
//   soAlerts?: AlertItem[];
//   bankAccounts?: BankAccountOption[];
//   onQuickPaySubmit?: (payload: {
//     type: "po" | "so";
//     id: number | string;
//     payment_account: string;
//     due_date: string;
//   }) => Promise<void> | void;
// };

// export default function Header({
//   poAlerts = [],
//   soAlerts = [],
//   bankAccounts = [],
//   onQuickPaySubmit,
// }: HeaderProps) {
//   // Pastikan sisa class dark mode dari sesi sebelumnya dibersihkan
//   useEffect(() => {
//     document.documentElement.classList.remove("dark");
//     localStorage.removeItem("color-theme");
//   }, []);

//   // --- STATE BAHASA ---
//   const [locale, setLocale] = useState<"id" | "en">(() => {
//     if (typeof window === "undefined") return "id";
//     return (localStorage.getItem("app-locale") as "id" | "en") || "id";
//   });

//   // --- STATE MODAL QUICK PAY ---
//   const [quickPayTarget, setQuickPayTarget] = useState<QuickPayTarget | null>(
//     null
//   );
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [paymentDate, setPaymentDate] = useState(
//     () => new Date().toISOString().split("T")[0]
//   );
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleLocaleChange = (lang: "id" | "en") => {
//     setLocale(lang);
//     localStorage.setItem("app-locale", lang);
//     window.dispatchEvent(new Event("app-locale-changed"));
//   };

//   // --- PENGELOMPOKAN NOTIFIKASI JATUH TEMPO (Sama seperti app.blade.php) ---
//   const todayStr = new Date().toISOString().split("T")[0];

//   const poOverdue = poAlerts.filter((i) => i.due_date < todayStr);
//   const poToday = poAlerts.filter((i) => i.due_date === todayStr);
//   const poUpcoming = poAlerts.filter((i) => i.due_date > todayStr);

//   const soOverdue = soAlerts.filter((i) => i.due_date < todayStr);
//   const soToday = soAlerts.filter((i) => i.due_date === todayStr);
//   const soUpcoming = soAlerts.filter((i) => i.due_date > todayStr);

//   const totalAlertGlobal = poAlerts.length + soAlerts.length;

//   const formatDateId = (dateStr: string) => {
//     const parsed = new Date(dateStr);
//     if (Number.isNaN(parsed.getTime())) return dateStr;
//     return parsed.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const openQuickPay = (
//     type: "po" | "so",
//     id: number | string,
//     ref: string,
//     amount: number,
//     isSales: boolean
//   ) => {
//     setPaymentAccount("");
//     setPaymentDate(new Date().toISOString().split("T")[0]);
//     setQuickPayTarget({ type, id, ref, amount, isSales });
//   };

//   const closeQuickPay = () => {
//     setQuickPayTarget(null);
//   };

//   const handleSubmitQuickPay = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!quickPayTarget || !paymentAccount) return;

//     const confirmed = window.confirm(
//       "Dana akan langsung dicatat ke Jurnal Bank. Lanjutkan?"
//     );
//     if (!confirmed) return;

//     try {
//       setIsSubmitting(true);
//       if (onQuickPaySubmit) {
//         await onQuickPaySubmit({
//           type: quickPayTarget.type,
//           id: quickPayTarget.id,
//           payment_account: paymentAccount,
//           due_date: paymentDate,
//         });
//       }
//       closeQuickPay();
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-4 sticky top-0 z-10 shrink-0 transition-colors duration-300">
//         <div></div>

//         <div className="flex items-center gap-4">
//           <span className="text-xs font-bold text-red-600 hidden md:block">
//             PT MEKATATA PERKASA MAKMUR
//           </span>

//           <div className="flex items-center gap-3 text-slate-500 border-l border-slate-200 pl-4 transition-colors">
//             {/* TOMBOL GANTI BAHASA */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-blue-600 relative p-1.5 transition-colors font-bold text-xs flex items-center gap-1"
//               >
//                 <Globe size={16} />
//                 {locale.toUpperCase()}
//               </button>
//               <div className="absolute right-0 mt-2 w-32 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                 <button
//                   type="button"
//                   onClick={() => handleLocaleChange("id")}
//                   className={`w-full text-left block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 ${
//                     locale === "id" ? "font-bold text-blue-600" : ""
//                   }`}
//                 >
//                   🇮🇩 Indonesia
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleLocaleChange("en")}
//                   className={`w-full text-left block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 ${
//                     locale === "en" ? "font-bold text-blue-600" : ""
//                   }`}
//                 >
//                   🇬🇧 English
//                 </button>
//               </div>
//             </div>

//             {/* DROPDOWN LONCENG NOTIFIKASI */}
//             <div className="relative group">
//               <button
//                 type="button"
//                 className="hover:text-blue-600 relative p-1.5 transition-colors"
//               >
//                 <Bell size={18} />
//                 {totalAlertGlobal > 0 && (
//                   <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white border border-white">
//                     {totalAlertGlobal}
//                   </span>
//                 )}
//               </button>

//               {/* ISI DROPDOWN LONCENG */}
//               <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
//                 <div className="bg-slate-50 border-b border-slate-200 p-3">
//                   <h4 className="font-bold text-slate-800 text-sm">
//                     Pusat Notifikasi Keuangan
//                   </h4>
//                 </div>

//                 <div className="max-h-80 overflow-y-auto custom-scrollbar p-0">
//                   {totalAlertGlobal > 0 ? (
//                     <>
//                       {/* OVERDUE LIST */}
//                       {(poOverdue.length > 0 || soOverdue.length > 0) && (
//                         <>
//                           <div className="bg-red-50 text-red-800 text-xs font-black px-4 py-2 uppercase border-b border-red-100">
//                             Lewat Tempo (Menunggak)
//                           </div>
//                           {poOverdue.map((po) => (
//                             <button
//                               key={`po-od-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soOverdue.map((so) => (
//                             <button
//                               key={`so-od-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}

//                       {/* TODAY LIST */}
//                       {(poToday.length > 0 || soToday.length > 0) && (
//                         <>
//                           <div className="bg-orange-50 text-orange-800 text-xs font-black px-4 py-2 uppercase border-b border-t border-orange-100">
//                             Jatuh Tempo Hari Ini
//                           </div>
//                           {poToday.map((po) => (
//                             <button
//                               key={`po-td-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soToday.map((so) => (
//                             <button
//                               key={`so-td-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} /> Tempo:{" "}
//                                 {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}

//                       {/* UPCOMING LIST */}
//                       {(poUpcoming.length > 0 || soUpcoming.length > 0) && (
//                         <>
//                           <div className="bg-yellow-50 text-yellow-800 text-xs font-black px-4 py-2 uppercase border-b border-t border-yellow-100">
//                             Mendekati H-7
//                           </div>
//                           {poUpcoming.map((po) => (
//                             <button
//                               key={`po-up-${po.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "po",
//                                   po.id,
//                                   po.reference_no || `PO #${po.id}`,
//                                   po.total,
//                                   false
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-red-600 mb-1">
//                                 Tagihan Pembelian (Hutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {po.reference_no || `PO #${po.id}`} -{" "}
//                                 {po.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} className="text-yellow-500" />{" "}
//                                 Jatuh Tempo: {formatDateId(po.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                           {soUpcoming.map((so) => (
//                             <button
//                               key={`so-up-${so.id}`}
//                               type="button"
//                               onClick={() =>
//                                 openQuickPay(
//                                   "so",
//                                   so.id,
//                                   so.reference_no || `SO #${so.id}`,
//                                   so.total,
//                                   true
//                                 )
//                               }
//                               className="w-full text-left block p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                             >
//                               <p className="text-xs font-bold text-blue-600 mb-1">
//                                 Tagihan Penjualan (Piutang)
//                               </p>
//                               <p className="text-sm font-semibold text-slate-800">
//                                 {so.reference_no || `SO #${so.id}`} -{" "}
//                                 {so.contact_name}
//                               </p>
//                               <p className="text-xs text-slate-500 font-bold mt-1 flex items-center gap-1">
//                                 <Clock size={12} className="text-yellow-500" />{" "}
//                                 Jatuh Tempo: {formatDateId(so.due_date)}
//                               </p>
//                             </button>
//                           ))}
//                         </>
//                       )}
//                     </>
//                   ) : (
//                     <div className="p-8 text-center text-slate-500 text-sm font-medium flex flex-col items-center">
//                       <CheckCircle size={32} className="text-emerald-500 mb-2" />
//                       Selamat! Tidak ada tagihan mendesak.
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* PROFIL */}
//             <Link
//               to="/profile"
//               title="Profil Saya"
//               className="bg-slate-100 p-1.5 rounded-full text-slate-600 hover:bg-slate-200 transition-colors block"
//             >
//               <User size={18} />
//             </Link>
//           </div>
//         </div>
//       </header>

//       {/* ============================================== */}
//       {/* MODAL GLOBAL: QUICK PAY                        */}
//       {/* ============================================== */}
//       {quickPayTarget && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4 backdrop-blur-sm transition-all">
//           <div className="bg-white rounded-xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600 shadow-2xl transition-colors">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {quickPayTarget.isSales
//                   ? "Terima Pembayaran Piutang"
//                   : "Bayar Hutang Pemasok"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeQuickPay}
//                 className="text-slate-500 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitQuickPay} className="p-6 space-y-4">
//               <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg text-center">
//                 <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
//                   Total Tagihan
//                 </p>
//                 <p className="text-2xl font-black text-slate-800">
//                   Rp {Math.round(quickPayTarget.amount).toLocaleString("id-ID")}
//                 </p>
//                 <p className="text-sm font-medium text-slate-600 mt-1">
//                   Ref:{" "}
//                   <b className="text-blue-700">{quickPayTarget.ref}</b>
//                 </p>
//               </div>

//               <div className="space-y-4 pt-2">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Pilih Rekening Transaksi
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-700 shadow-sm bg-white"
//                   >
//                     <option value="" disabled>
//                       -- Pilih Kas atau Bank --
//                     </option>
//                     {bankAccounts.map((bank) => (
//                       <option key={bank.code} value={bank.code}>
//                         [{bank.code}] {bank.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Tanggal Pelunasan
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={paymentDate}
//                     onChange={(e) => setPaymentDate(e.target.value)}
//                     className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-medium shadow-sm bg-white text-slate-800"
//                   />
//                 </div>
//               </div>

//               <div className="mt-5 p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-800 font-medium leading-relaxed">
//                 Transaksi ini akan memotong saldo tagihan dan langsung dicatat
//                 ke Jurnal Buku Besar Bank terpilih.
//               </div>

//               <div className="flex justify-end gap-3 mt-6 border-t border-slate-100 pt-4">
//                 <button
//                   type="button"
//                   onClick={closeQuickPay}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <CheckCircle size={16} />
//                   {isSubmitting ? "Memproses..." : "Lunasi"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// src/pages/Dashboard.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { formatRupiah } from "../lib/utils";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  Calendar,
  XOctagon,
  AlertCircle,
  Clock,
  TrendingUp,
  ShoppingBag,
  ShoppingCart,
  FileText,
  Archive,
  ArrowUpRight,
  ArrowDownRight,
  Shield,
  DollarSign,
  Activity,
  AlertTriangle,
  Award,
  Package,
  Star,
  Users,
  List,
  PieChart as PieChartIcon,
  X,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

type AlertRow = {
  id: number;
  reference_no: string;
  contact_name: string;
  due_date: string;
  total: number;
};

type BankDetail = {
  name: string;
  code: string;
  balance: number;
};

type LowStockRow = {
  id: number;
  name: string;
  sku: string;
  total_stock: number;
};

type TopProductRow = {
  product_sku: string;
  product_name: string;
  total_qty: number;
};

type TopCustomerRow = {
  contact_id: number;
  contact_name: string;
  total_spent: number;
};

type RecentActivityRow = {
  id: number;
  reference_no: string;
  description: string;
  date: string;
};

type DashboardData = {
  pendapatanBulanIni: number;
  pengeluaranBulanIni: number;
  pembelianBulanIni: number;
  biayaBulanIni: number;
  labaBersih: number;
  totalKasBank: number;
  rekeningDetails: BankDetail[];
  piutangList: AlertRow[];
  totalPiutang: number;
  hutangList: AlertRow[];
  totalHutang: number;
  chartLabels: string[];
  chartInflows: number[];
  chartOutflows: number[];
  poOverdue: AlertRow[];
  poToday: AlertRow[];
  poUpcoming: AlertRow[];
  soOverdue: AlertRow[];
  soToday: AlertRow[];
  soUpcoming: AlertRow[];
  totalOverdue: number;
  totalToday: number;
  totalUpcoming: number;
  totalAlerts: number;
  topProducts: TopProductRow[];
  recentActivities: RecentActivityRow[];
  profitMargin: number;
  targetPenjualan: number;
  persentaseTarget: number;
  lowStocks: LowStockRow[];
  topCustomers: TopCustomerRow[];
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const BANK_COLORS = ["#0ea5e9", "#10b981", "#8b5cf6", "#f59e0b", "#ec4899", "#64748b"];

export default function Dashboard() {
  const { locale, t } = useLanguage();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeModal, setActiveModal] = useState<"overdue" | "today" | "upcoming" | null>(null);

  const dateLocale = locale === "id" ? "id-ID" : "en-GB";

  const formatShortDate = (dateStr: string, withYear = false) => {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString(dateLocale, {
      day: "2-digit",
      month: "short",
      ...(withYear ? { year: "numeric" } : {}),
    });
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE}/dashboard`, {
          headers: {
            Accept: "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        });
        if (!res.ok) throw new Error("Gagal memuat data dashboard");
        const json: DashboardData = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const currentMonthYear = new Date().toLocaleDateString(dateLocale, {
    month: "long",
    year: "numeric",
  });

  if (loading) {
    return (
      <div className="p-10 text-center text-slate-500 font-semibold animate-pulse">
        {t("dash.loading")}
      </div>
    );
  }

  const d: DashboardData = data || {
    pendapatanBulanIni: 0,
    pengeluaranBulanIni: 0,
    pembelianBulanIni: 0,
    biayaBulanIni: 0,
    labaBersih: 0,
    totalKasBank: 0,
    rekeningDetails: [],
    piutangList: [],
    totalPiutang: 0,
    hutangList: [],
    totalHutang: 0,
    chartLabels: [],
    chartInflows: [],
    chartOutflows: [],
    poOverdue: [],
    poToday: [],
    poUpcoming: [],
    soOverdue: [],
    soToday: [],
    soUpcoming: [],
    totalOverdue: 0,
    totalToday: 0,
    totalUpcoming: 0,
    totalAlerts: 0,
    topProducts: [],
    recentActivities: [],
    profitMargin: 0,
    targetPenjualan: 250000000,
    persentaseTarget: 0,
    lowStocks: [],
    topCustomers: [],
  };

  const cashInKey = t("dash.cashIn");
  const cashOutKey = t("dash.cashOut");
  const cashFlowData = d.chartLabels.map((label, idx) => ({
    name: label,
    [cashInKey]: d.chartInflows[idx] || 0,
    [cashOutKey]: d.chartOutflows[idx] || 0,
  }));

  const hasExpenseData = d.pembelianBulanIni > 0 || d.biayaBulanIni > 0;
  const expensePieData = hasExpenseData
    ? [
        { name: t("dash.poGoods"), value: d.pembelianBulanIni, color: "#f97316" },
        { name: t("dash.opExpense"), value: d.biayaBulanIni, color: "#e11d48" },
      ]
    : [{ name: t("dash.noExpenseMonth"), value: 1, color: "#cbd5e1" }];

  const hasBankData = d.rekeningDetails.length > 0;
  const bankPieData = hasBankData
    ? d.rekeningDetails.map((b, i) => ({
        name: b.name,
        value: Math.max(0, b.balance),
        color: BANK_COLORS[i % BANK_COLORS.length],
      }))
    : [{ name: t("dash.noBalance"), value: 1, color: "#cbd5e1" }];

  return (
    <div className="space-y-6 pb-10 text-slate-800">
      {/* ALERT 1: OVERDUE */}
      {d.totalOverdue > 0 && (
        <div
          onClick={() => setActiveModal("overdue")}
          className="cursor-pointer bg-red-50 border border-red-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-red-100 transition-all relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
            <Calendar className="w-32 h-32 -mr-6 -mt-6 text-red-600" />
          </div>
          <div className="p-3 bg-red-100 rounded-full text-red-600 shrink-0 relative z-10">
            <XOctagon className="w-6 h-6" />
          </div>
          <div className="flex-1 relative z-10">
            <h4 className="font-bold text-red-800 text-lg">
              {t("dash.alertOverdueTitle", { count: d.totalOverdue })}
            </h4>
            <p className="text-sm text-red-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
              {t("dash.alertOverdueDesc")}{" "}
              <span className="bg-red-200 text-red-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {t("dash.icsLink")}
              </span>
            </p>
          </div>
        </div>
      )}

      {/* ALERT 2: TODAY */}
      {d.totalToday > 0 && (
        <div
          onClick={() => setActiveModal("today")}
          className="cursor-pointer bg-orange-50 border border-orange-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-orange-100 transition-all relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
            <Calendar className="w-32 h-32 -mr-6 -mt-6 text-orange-600" />
          </div>
          <div className="p-3 bg-orange-100 rounded-full text-orange-600 shrink-0 relative z-10">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="flex-1 relative z-10">
            <h4 className="font-bold text-orange-800 text-lg">
              {t("dash.alertTodayTitle", { count: d.totalToday })}
            </h4>
            <p className="text-sm text-orange-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
              {t("dash.alertTodayPrefix")}{" "}
              <span className="bg-orange-200 text-orange-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {t("dash.icsCalendar")}
              </span>
              {t("dash.alertTodaySuffix")}
            </p>
          </div>
        </div>
      )}

      {/* ALERT 3: UPCOMING (H-7) */}
      {d.totalUpcoming > 0 && (
        <div
          onClick={() => setActiveModal("upcoming")}
          className="cursor-pointer bg-blue-50 border border-blue-200 p-5 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-md hover:bg-blue-100 transition-all relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
            <Calendar className="w-32 h-32 -mr-6 -mt-6 text-blue-600" />
          </div>
          <div className="p-3 bg-blue-100 rounded-full text-blue-600 shrink-0 relative z-10">
            <Clock className="w-6 h-6" />
          </div>
          <div className="flex-1 relative z-10">
            <h4 className="font-bold text-blue-800 text-lg">
              {t("dash.alertUpcomingTitle", { count: d.totalUpcoming })}
            </h4>
            <p className="text-sm text-blue-700 mt-1 font-medium flex items-center gap-1 flex-wrap">
              {t("dash.alertUpcomingPrefix")}{" "}
              <span className="bg-blue-200 text-blue-800 px-1.5 py-0.5 rounded text-[10px] font-bold inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {t("dash.icsSubscribe")}
              </span>
            </p>
          </div>
        </div>
      )}

      {/* HEADER DASHBOARD */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">{t("dash.title")}</h2>
          <p className="text-slate-500 mt-1">
            {t("dash.subtitle", { month: currentMonthYear })}
          </p>
        </div>

        <a
          href="/calendar/feed.ics"
          target="_blank"
          rel="noreferrer"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" /> {t("dash.getIcs")}
        </a>
      </div>

      {/* KPI PROGRESS BAR & PROFIT MARGIN */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 my-2">
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-center">
          <div className="flex justify-between items-end mb-3">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {t("dash.salesTarget")}
              </p>
              <h4 className="text-lg font-black text-slate-800 mt-1">
                {formatRupiah(d.pendapatanBulanIni)}{" "}
                <span className="text-sm font-medium text-slate-400">
                  / {formatRupiah(d.targetPenjualan)}
                </span>
              </h4>
            </div>
            <span className="text-xl font-black text-blue-600">
              {d.persentaseTarget}%
            </span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-3.5 mb-1 overflow-hidden border border-slate-200">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3.5 rounded-full transition-all duration-1000 ease-out relative"
              style={{ width: `${d.persentaseTarget}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl shadow-sm border border-indigo-700 p-5 flex flex-col justify-center text-white relative overflow-hidden">
          <TrendingUp className="absolute -right-4 -bottom-4 w-24 h-24 opacity-10" />
          <p className="text-xs font-bold text-indigo-100 uppercase tracking-wider mb-1 relative z-10">
            {t("dash.netProfitMargin")}
          </p>
          <div className="flex items-end gap-2 relative z-10">
            <h3 className="text-4xl font-black text-white">
              {d.profitMargin}
              <span className="text-2xl">%</span>
            </h3>
          </div>
          <p className="text-[10px] text-indigo-100 mt-2 relative z-10 font-medium">
            {t("dash.healthyRatio")}
          </p>
        </div>
      </div>

      {/* AKSES CEPAT */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-2">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
          {t("dash.quickActions")}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Link
            to="/sales/order"
            className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-indigo-100 shadow-sm hover:shadow"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-xs font-bold text-center">{t("dash.createSO")}</span>
          </Link>
          <Link
            to="/purchase/order"
            className="bg-orange-50 hover:bg-orange-100 text-orange-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-orange-100 shadow-sm hover:shadow"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="text-xs font-bold text-center">{t("dash.createPO")}</span>
          </Link>
          <Link
            to="/expenses"
            className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-emerald-100 shadow-sm hover:shadow"
          >
            <FileText className="w-5 h-5" />
            <span className="text-xs font-bold text-center">{t("dash.recordExpense")}</span>
          </Link>
          <Link
            to="/inventory"
            className="bg-teal-50 hover:bg-teal-100 text-teal-700 p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors border border-teal-100 shadow-sm hover:shadow"
          >
            <Archive className="w-5 h-5" />
            <span className="text-xs font-bold text-center">{t("dash.stockMutation")}</span>
          </Link>
        </div>
      </div>

      {/* KARTU RINGKASAN ATAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5">
            <ArrowUpRight className="w-32 h-32 text-slate-800" />
          </div>
          <p className="text-sm text-slate-500 font-semibold mb-2 relative z-10">
            {t("dash.totalRevenue")}
          </p>
          <h3 className="text-2xl font-bold text-green-600 relative z-10">
            {formatRupiah(d.pendapatanBulanIni)}
          </h3>
          <p className="text-xs text-slate-400 mt-2 relative z-10">{t("dash.salesThisMonth")}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5">
            <ArrowDownRight className="w-32 h-32 text-slate-800" />
          </div>
          <p className="text-sm text-slate-500 font-semibold mb-2 relative z-10">
            {t("dash.totalExpense")}
          </p>
          <h3 className="text-2xl font-bold text-red-600 relative z-10">
            {formatRupiah(d.pengeluaranBulanIni)}
          </h3>
          <p className="text-xs text-slate-400 mt-2 relative z-10">{t("dash.purchaseAndOp")}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500 font-semibold mb-2">{t("dash.estNetProfit")}</p>
          <h3 className={`text-2xl font-bold ${d.labaBersih >= 0 ? "text-blue-600" : "text-red-600"}`}>
            {formatRupiah(d.labaBersih)}
          </h3>
          <p className="text-xs text-slate-400 mt-2">{t("dash.currentPeriod")}</p>
        </div>

        <div className="p-6 rounded-xl shadow-sm border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 opacity-10">
            <Shield className="w-40 h-40" />
          </div>
          <p className="text-sm text-slate-300 font-semibold mb-2 flex items-center gap-2 relative z-10">
            <DollarSign className="w-4 h-4" /> {t("dash.cashBankBalance")}
          </p>
          <h3 className="text-2xl font-bold text-white relative z-10">
            {formatRupiah(d.totalKasBank)}
          </h3>
          <p className="text-xs text-slate-400 mt-2 relative z-10">{t("dash.activeLiquid")}</p>
        </div>
      </div>

      {/* BAGIAN TENGAH: GRAFIK ARUS KAS & SIDE CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800">
            <Activity className="w-5 h-5 text-blue-600" /> {t("dash.cashFlow6M")}
          </h3>
          <div className="relative w-full h-72 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashFlowData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  tickFormatter={(v) => (v >= 1000000 ? `Rp ${v / 1000000}M` : formatRupiah(v))}
                />
                <Tooltip formatter={(v: any) => formatRupiah(Number(v))} />
                <Legend iconType="circle" />
                <Bar dataKey={cashInKey} fill="#22c55e" radius={[4, 4, 0, 0]} maxBarSize={35} />
                <Bar dataKey={cashOutKey} fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={35} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SISI KANAN */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-blue-50/70">
              <span className="text-blue-800 font-bold text-sm flex items-center gap-2">
                <FileText className="w-4 h-4" /> {t("dash.receivables")}
              </span>
              <span className="font-bold text-blue-700">{formatRupiah(d.totalPiutang)}</span>
            </div>
            <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
              {d.piutangList.length > 0 ? (
                d.piutangList.map((p) => (
                  <div key={p.id} className="p-3 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center px-4 transition-colors">
                    <div className="overflow-hidden pr-2">
                      <p className="font-semibold text-slate-700 text-xs truncate">{p.contact_name}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                        {p.reference_no}
                        <span className="text-slate-300 mx-1">|</span>
                        <span className="text-red-500 font-semibold">
                          {t("header.dueLabel")} {formatShortDate(p.due_date)}
                        </span>
                      </p>
                    </div>
                    <p className="font-bold text-slate-800 text-xs shrink-0">{formatRupiah(p.total)}</p>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-slate-400 font-medium">{t("dash.noReceivables")}</div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-red-50/70">
              <span className="text-red-800 font-bold text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" /> {t("dash.payables")}
              </span>
              <span className="font-bold text-red-600">{formatRupiah(d.totalHutang)}</span>
            </div>
            <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
              {d.hutangList.length > 0 ? (
                d.hutangList.map((h) => (
                  <div key={h.id} className="p-3 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center px-4 transition-colors">
                    <div className="overflow-hidden pr-2">
                      <p className="font-semibold text-slate-700 text-xs truncate">{h.contact_name}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                        {h.reference_no}
                        <span className="text-slate-300 mx-1">|</span>
                        <span className="text-red-500 font-semibold">
                          {t("header.dueLabel")} {formatShortDate(h.due_date)}
                        </span>
                      </p>
                    </div>
                    <p className="font-bold text-slate-800 text-xs shrink-0">{formatRupiah(h.total)}</p>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-slate-400 font-medium">{t("dash.noPayables")}</div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col max-h-[16rem]">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-amber-50/70">
              <span className="text-amber-800 font-bold text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> {t("dash.lowStockAlert")}
              </span>
            </div>
            <div className="overflow-y-auto custom-scrollbar flex-1 bg-white">
              {d.lowStocks.length > 0 ? (
                d.lowStocks.map((ls) => (
                  <div key={ls.id} className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex justify-between items-center transition-colors">
                    <div className="overflow-hidden pr-2">
                      <p className="font-semibold text-slate-700 text-xs truncate" title={ls.name}>{ls.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{ls.sku}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-black text-rose-600 text-sm">{ls.total_stock ?? 0}</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase">{t("dash.remaining")}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-xs text-slate-400 font-medium">{t("dash.stockSafe")}</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* BAGIAN BAWAH */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
              <Award className="w-4 h-4 text-amber-500" /> {t("dash.topProducts")}
            </h3>
          </div>
          <div className="flex-1 bg-white">
            {d.topProducts.length > 0 ? (
              d.topProducts.map((tp, idx) => (
                <div key={tp.product_sku} className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex items-center gap-3 transition-colors">
                  <div className="w-6 h-6 rounded bg-gradient-to-br from-amber-200 to-amber-400 text-amber-900 flex items-center justify-center font-black text-xs shrink-0 shadow-sm">
                    {idx + 1}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="font-semibold text-slate-700 text-xs truncate">{tp.product_name || tp.product_sku}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">SKU: {tp.product_sku}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-black text-slate-800 text-sm">{tp.total_qty.toLocaleString("id-ID")}</p>
                    <p className="text-[9px] text-slate-400 uppercase font-bold">{t("dash.sold")}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 flex flex-col items-center justify-center text-center">
                <Package className="w-8 h-8 text-slate-300 mb-2" />
                <p className="text-xs text-slate-400 font-medium">{t("dash.noSalesData")}</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
              <Star className="w-4 h-4 text-yellow-500" /> {t("dash.topCustomers")}
            </h3>
          </div>
          <div className="flex-1 bg-white">
            {d.topCustomers.length > 0 ? (
              d.topCustomers.map((tc) => (
                <div key={tc.contact_id} className="p-3 px-4 border-b border-slate-100 hover:bg-slate-50 flex items-center gap-3 transition-colors">
                  <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 border border-blue-200 flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                    {(tc.contact_name || "U").charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="font-semibold text-slate-700 text-xs truncate">
                      {tc.contact_name || t("dash.generalCustomer")}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-black text-slate-800 text-sm">{formatRupiah(tc.total_spent)}</p>
                    <p className="text-[9px] text-slate-400 uppercase font-bold">{t("dash.totalSpent")}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 flex flex-col items-center justify-center text-center">
                <Users className="w-8 h-8 text-slate-300 mb-2" />
                <p className="text-xs text-slate-400 font-medium">{t("dash.noCustomerTx")}</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
              <List className="w-4 h-4 text-slate-600" /> {t("dash.journalHistory")}
            </h3>
            <Link to="/journals" className="text-[10px] font-bold text-blue-600 hover:underline">
              {t("dash.viewAll")}
            </Link>
          </div>
          <div className="flex-1 relative custom-scrollbar overflow-y-auto max-h-[350px] bg-white">
            <div className="absolute left-[27px] top-0 bottom-0 w-0.5 bg-slate-100" />
            {d.recentActivities.length > 0 ? (
              d.recentActivities.map((act, idx) => (
                <div key={act.id} className="p-3 px-4 hover:bg-slate-50 flex gap-4 items-start relative z-10 transition-colors">
                  <div className="mt-1 w-3 h-3 rounded-full bg-indigo-500 shrink-0 border-2 border-white shadow-sm ring-2 ring-indigo-100" />
                  <div className={`flex-1 pb-2 ${idx !== d.recentActivities.length - 1 ? "border-b border-slate-100" : ""}`}>
                    <p className="text-xs font-semibold text-slate-700 leading-snug">{act.description}</p>
                    <div className="flex gap-3 mt-1 items-center">
                      <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-bold font-mono">
                        {act.reference_no}
                      </span>
                      <span className="text-[9px] font-medium text-slate-400 flex items-center gap-1">
                        <Calendar className="w-2.5 h-2.5" /> {formatShortDate(act.date, true)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-xs text-slate-400">{t("dash.noJournal")}</div>
            )}
          </div>
        </div>
      </div>

      {/* DIAGRAM LINGKARAN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-all">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
            <PieChartIcon className="w-5 h-5 text-rose-600" /> {t("dash.expenseStructure")}
          </h3>
          <div className="w-full h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={expensePieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={2}>
                  {expensePieData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => (hasExpenseData ? formatRupiah(Number(v)) : t("dash.noData"))} />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-xs text-slate-400 mt-4">{t("dash.expenseDesc")}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col hover:shadow-md transition-all">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
            <PieChartIcon className="w-5 h-5 text-teal-600" /> {t("dash.bankLiquidity")}
          </h3>
          <div className="w-full h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={bankPieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={2}>
                  {bankPieData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => (hasBankData ? formatRupiah(Number(v)) : t("dash.noData"))} />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-xs text-slate-400 mt-4">{t("dash.bankDesc")}</p>
        </div>
      </div>

      {/* MODAL RINCIAN ALERT */}
      {activeModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh] border-t-4 ${
              activeModal === "overdue"
                ? "border-red-600"
                : activeModal === "today"
                ? "border-orange-500"
                : "border-blue-500"
            }`}
          >
            <div
              className={`flex justify-between items-center p-5 border-b ${
                activeModal === "overdue"
                  ? "border-red-200 bg-red-50 text-red-800"
                  : activeModal === "today"
                  ? "border-orange-200 bg-orange-50 text-orange-800"
                  : "border-blue-200 bg-blue-50 text-blue-800"
              }`}
            >
              <h3 className="text-lg font-bold flex items-center gap-2">
                {activeModal === "overdue" && <><XOctagon className="w-5 h-5" /> {t("dash.modalOverdue")}</>}
                {activeModal === "today" && <><AlertCircle className="w-5 h-5" /> {t("dash.modalToday")}</>}
                {activeModal === "upcoming" && <><Clock className="w-5 h-5" /> {t("dash.modalUpcoming")}</>}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-700 bg-white rounded-full p-1 shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto custom-scrollbar bg-slate-50 flex-1">
              {(activeModal === "overdue" ? d.poOverdue : activeModal === "today" ? d.poToday : d.poUpcoming).map((po) => (
                <Link
                  key={`po-${po.id}`}
                  to="/purchase/bill"
                  onClick={() => setActiveModal(null)}
                  className="block p-5 border-b border-slate-200 bg-white hover:bg-red-50 transition-colors"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
                        {t("dash.poLabel")}
                      </span>
                      <h4 className="text-base font-bold text-slate-800">
                        {po.reference_no || `PO #${po.id}`} - {po.contact_name}
                      </h4>
                      <p className="text-xs text-slate-500 font-bold mt-1">
                        {t("header.dueLabel")} {formatShortDate(po.due_date, true)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-slate-800">{formatRupiah(po.total)}</p>
                      <p className="text-xs font-bold text-blue-600 mt-1">{t("dash.payArrow")} &rarr;</p>
                    </div>
                  </div>
                </Link>
              ))}

              {(activeModal === "overdue" ? d.soOverdue : activeModal === "today" ? d.soToday : d.soUpcoming).map((so) => (
                <Link
                  key={`so-${so.id}`}
                  to="/sales/bill"
                  onClick={() => setActiveModal(null)}
                  className="block p-5 border-b border-slate-200 bg-white hover:bg-blue-50 transition-colors"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-[10px] font-bold uppercase tracking-wider mb-2 inline-block">
                        {t("dash.soLabel")}
                      </span>
                      <h4 className="text-base font-bold text-slate-800">
                        {so.reference_no || `SO #${so.id}`} - {so.contact_name}
                      </h4>
                      <p className="text-xs text-slate-500 font-bold mt-1">
                        {t("header.dueLabel")} {formatShortDate(so.due_date, true)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-slate-800">{formatRupiah(so.total)}</p>
                      <p className="text-xs font-bold text-blue-600 mt-1">{t("dash.collectArrow")} &rarr;</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}