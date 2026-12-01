// import { formatRupiah } from "../lib/utils";

// export default function AccountsPage() {
//   const coaData = [
//     { code: "1", name: "AKTIVA", pos: "-", isHeader: true, level: 0 },
//     { code: "10", name: "AKTIVA LANCAR", pos: "-", isHeader: true, level: 1 },
//     { code: "100", name: "KAS", pos: "-", isHeader: true, level: 2 },
//     { code: "101", name: "Kas Kecil", pos: "D", debit: 5000000, kredit: 0, sisa: 5000000, level: 3 },
//     { code: "102", name: "Kas Utama", pos: "D", debit: 120000000, kredit: 0, sisa: 120000000, level: 3 },
//     { code: "103", name: "Kas Ko Rey", pos: "D", debit: 15000000, kredit: 0, sisa: 15000000, level: 3 },
//     { code: "110", name: "BANK", pos: "-", isHeader: true, level: 2 },
//     { code: "111", name: "BCA 5193336999", pos: "D", debit: 250000000, kredit: 0, sisa: 250000000, level: 3 },
//     { code: "112", name: "BRI 021102000141306", pos: "D", debit: 45000000, kredit: 0, sisa: 45000000, level: 3 },
//     { code: "113", name: "BRI 009601004488304", pos: "D", debit: 10000000, kredit: 0, sisa: 10000000, level: 3 },
//     { code: "114", name: "BRI BRITAMA 021101003124569", pos: "D", debit: 5000000, kredit: 0, sisa: 5000000, level: 3 },
//     { code: "120", name: "SURAT BERHARGA", pos: "-", isHeader: true, level: 2 },
//     { code: "121", name: "Deposito", pos: "D", debit: 500000000, kredit: 0, sisa: 500000000, level: 3 },
//     { code: "122", name: "Deposito Valas", pos: "D", debit: 0, kredit: 0, sisa: 0, level: 3 },
//     { code: "130", name: "PIUTANG USAHA", pos: "-", isHeader: true, level: 2 },
//   ];

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800">Chart of Accounts</h1>
//           <p className="text-slate-500 mt-1">Kelola master data akun keuangan</p>
//         </div>
//         <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm">
//           + Tambah Akun Baru
//         </button>
//       </div>

//       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-300 overflow-x-auto">
//         <div className="mb-6 text-center sm:text-left">
//           <h2 className="text-xl font-bold font-sans">PT. BERLIAN MANDIRI PERKASA</h2>
//           <p className="text-lg font-semibold mt-1">Chart of Account</p>
//         </div>

//         <table className="w-full text-sm border-collapse border border-slate-400 min-w-[800px]">
//           <thead className="bg-slate-200">
//             <tr>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-24">CoA</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center">Nama Account</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-16">Pos</th>
//               <th colSpan={2} className="border border-slate-400 p-2 text-center">Saldo</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-40">SISA SALDO</th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">D</th>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">K</th>
//             </tr>
//           </thead>
//           <tbody>
//             {coaData.map((acc, index) => (
//               <tr key={index} className="hover:bg-slate-50 transition-colors">
//                 <td className={`border border-slate-400 p-2 ${acc.isHeader ? 'font-bold' : ''}`}>
//                   {acc.code}
//                 </td>
//                 <td className={`border border-slate-400 p-2 ${acc.isHeader ? 'font-bold' : ''}`} 
//                     style={{ paddingLeft: `${(acc.level * 1.5) + 0.5}rem` }}>
//                   {acc.name}
//                 </td>
//                 <td className="border border-slate-400 p-2 text-center font-medium">
//                   {acc.pos}
//                 </td>
//                 <td className="border border-slate-400 p-2 text-right">
//                   {acc.debit !== undefined ? formatRupiah(acc.debit) : ""}
//                 </td>
//                 <td className="border border-slate-400 p-2 text-right">
//                   {acc.kredit !== undefined ? formatRupiah(acc.kredit) : ""}
//                 </td>
//                 <td className={`border border-slate-400 p-2 text-right ${acc.sisa && acc.sisa > 0 ? 'font-semibold text-blue-700' : ''}`}>
//                   {acc.sisa !== undefined ? formatRupiah(acc.sisa) : ""}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// // src/pages/Accounts.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { X, Loader2 } from "lucide-react";

// type Account = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: string;
//   level: number;
//   debit?: number;
//   kredit?: number;
//   sisa?: number;
// };

// export default function AccountsPage() {
//   const [coaData, setCoaData] = useState<Account[]>([]);
//   const [isLoading, setIsLoading] = useState(true);

//   // State untuk Modal Tambah Akun
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [formData, setFormData] = useState({
//     code: "",
//     name: "",
//     isHeader: false,
//     pos: "-",
//     level: 0,
//   });

//   const fetchAccounts = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const response = await api.get('/accounts');
//       setCoaData(response.data.data);
//     } catch (error) {
//       console.error("Gagal mengambil data CoA:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAccounts();
//   }, [fetchAccounts]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!formData.code || !formData.name) {
//       alert("Kode dan Nama Akun wajib diisi!");
//       return;
//     }

//     setIsSaving(true);
//     try {
//       await api.post('/accounts', formData);
//       setIsModalOpen(false);
//       setFormData({ code: "", name: "", isHeader: false, pos: "-", level: 0 }); // Reset form
//       fetchAccounts(); // Refresh tabel
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Terjadi kesalahan saat menyimpan akun");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* --- HEADER --- */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800">Chart of Accounts</h1>
//           <p className="text-slate-500 mt-1">Kelola master data akun keuangan</p>
//         </div>
//         <button 
//           onClick={() => setIsModalOpen(true)}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
//         >
//           + Tambah Akun Baru
//         </button>
//       </div>

//       {/* --- TABEL COA --- */}
//       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-300 overflow-x-auto">
//         <div className="mb-6 text-center sm:text-left">
//           <h2 className="text-xl font-bold font-sans">PT. BERLIAN MANDIRI PERKASA</h2>
//           <p className="text-lg font-semibold mt-1">Chart of Account</p>
//         </div>

//         <table className="w-full text-sm border-collapse border border-slate-400 min-w-[800px]">
//           <thead className="bg-slate-200">
//             <tr>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-24">CoA</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center">Nama Account</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-16">Pos</th>
//               <th colSpan={2} className="border border-slate-400 p-2 text-center">Saldo</th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-40">SISA SALDO</th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">D</th>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">K</th>
//             </tr>
//           </thead>
//           <tbody>
//             {isLoading ? (
//               <tr><td colSpan={6} className="text-center p-4 text-slate-500">Memuat data dari database...</td></tr>
//             ) : coaData.length === 0 ? (
//               <tr><td colSpan={6} className="text-center p-4 text-slate-500">Belum ada data akun.</td></tr>
//             ) : (
//               coaData.map((acc, index) => (
//                 <tr key={index} className="hover:bg-slate-50 transition-colors">
//                   <td className={`border border-slate-400 p-2 ${acc.isHeader ? 'font-bold' : ''}`}>{acc.code}</td>
//                   <td className={`border border-slate-400 p-2 ${acc.isHeader ? 'font-bold' : ''}`} style={{ paddingLeft: `${(acc.level * 1.5) + 0.5}rem` }}>
//                     {acc.name}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-center font-medium">{acc.pos}</td>
//                   <td className="border border-slate-400 p-2 text-right">{acc.debit ? formatRupiah(acc.debit) : ""}</td>
//                   <td className="border border-slate-400 p-2 text-right">{acc.kredit ? formatRupiah(acc.kredit) : ""}</td>
//                   <td className={`border border-slate-400 p-2 text-right ${acc.sisa && acc.sisa > 0 ? 'font-semibold text-blue-700' : ''}`}>
//                     {acc.sisa ? formatRupiah(acc.sisa) : ""}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* --- MODAL TAMBAH AKUN --- */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200">
//               <h3 className="text-lg font-bold text-slate-800">Tambah Akun Baru</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700 transition-colors">
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-5 overflow-y-auto custom-scrollbar">
//               <div className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Kode Akun</label>
//                   <input type="text" required placeholder="Misal: 115"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                     value={formData.code} onChange={(e) => setFormData({...formData, code: e.target.value})}
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Akun</label>
//                   <input type="text" required placeholder="Misal: Bank BNI"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
//                     value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
//                   />
//                 </div>

//                 <div className="flex items-center gap-2 mt-2">
//                   <input type="checkbox" id="isHeader" className="w-4 h-4 text-blue-600 rounded border-gray-300"
//                     checked={formData.isHeader} onChange={(e) => setFormData({...formData, isHeader: e.target.checked})}
//                   />
//                   <label htmlFor="isHeader" className="text-sm font-medium text-slate-700 cursor-pointer">
//                     Akun Induk (Header)
//                   </label>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Pos Saldo</label>
//                     <select className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//                       value={formData.pos} onChange={(e) => setFormData({...formData, pos: e.target.value})}
//                     >
//                       <option value="-">- (Netral)</option>
//                       <option value="D">D (Debit)</option>
//                       <option value="K">K (Kredit)</option>
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Level Indentasi</label>
//                     <input type="number" min="0" max="10"
//                       className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
//                       value={formData.level} onChange={(e) => setFormData({...formData, level: parseInt(e.target.value) || 0})}
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-8 flex justify-end gap-3">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors">
//                   Batal
//                 </button>
//                 <button type="submit" disabled={isSaving} className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-5 py-2 rounded-lg text-sm font-medium flex items-center justify-center min-w-[100px] transition-colors">
//                   {isSaving ? <Loader2 size={16} className="animate-spin" /> : "Simpan"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/AccountPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import {
//   Book,
//   Printer,
//   Plus,
//   Search,
//   X,
//   Edit,
//   Trash2,
//   Save,
//   CheckCircle,
//   AlertCircle,
// } from "lucide-react";

// type AccountRow = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
//   debit: number | null;
//   kredit: number | null;
//   sisa: number;
// };

// type FormState = {
//   code: string;
//   name: string;
//   isHeader: boolean;
//   pos: "D" | "K" | "-";
//   level: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (val: number) =>
//   `Rp ${Math.round(val).toLocaleString("id-ID")}`;

// export default function AccountPage() {
//   const [accounts, setAccounts] = useState<AccountRow[]>([]);
//   const [grandTotalDebit, setGrandTotalDebit] = useState(0);
//   const [grandTotalKredit, setGrandTotalKredit] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");

//   // Notifikasi banner
//   const [feedback, setFeedback] = useState<{
//     type: "success" | "error";
//     message: string;
//   } | null>(null);

//   // Modal Tambah / Edit
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [saving, setSaving] = useState(false);
//   const [form, setForm] = useState<FormState>({
//     code: "",
//     name: "",
//     isHeader: false,
//     pos: "-",
//     level: 0,
//   });

//   const getAuthHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchAccounts = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/accounts`, {
//       // const res = await fetch("https://backend-mpm-accounting-system.vercel.app/api/accounts", {
//         headers: getAuthHeaders(),
//       });
//       if (!res.ok) throw new Error("Gagal mengambil data Chart of Accounts");
//       const json = await res.json();
//       setAccounts(json.data || []);
//       setGrandTotalDebit(Number(json.grandTotalDebit || 0));
//       setGrandTotalKredit(Number(json.grandTotalKredit || 0));
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : "Terjadi kesalahan",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAccounts();
//   }, [fetchAccounts]);

//   const openCreateModal = () => {
//     setForm({ code: "", name: "", isHeader: false, pos: "-", level: 0 });
//     setModalMode("create");
//   };

//   const openEditModal = (acc: AccountRow) => {
//     setForm({
//       code: acc.code,
//       name: acc.name,
//       isHeader: Boolean(acc.isHeader),
//       pos: acc.pos,
//       level: acc.level,
//     });
//     setModalMode("edit");
//   };

//   const closeModal = () => {
//     setModalMode(null);
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);
//     setFeedback(null);

//     try {
//       const isEdit = modalMode === "edit";
//       const url = isEdit
//         ? `${API_BASE}/accounts/${encodeURIComponent(form.code)}`
//         : `${API_BASE}/accounts`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: getAuthHeaders(),
//         body: JSON.stringify({
//           code: form.code.trim(),
//           name: form.name.trim(),
//           isHeader: form.isHeader,
//           pos: form.pos,
//           level: Number(form.level),
//         }),
//       });

//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || json.message || "Gagal menyimpan akun");
//       }

//       setFeedback({
//         type: "success",
//         message:
//           json.message ||
//           (isEdit ? "Akun berhasil diperbarui" : "Akun berhasil ditambahkan"),
//       });
//       closeModal();
//       await fetchAccounts();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : "Gagal menyimpan akun",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (acc: AccountRow) => {
//     const confirmed = window.confirm(
//       `Hapus akun [${acc.code}] ${acc.name} secara permanen?\n\nPerhatian: Akun yang sudah memiliki riwayat jurnal tidak dapat dihapus.`
//     );
//     if (!confirmed) return;

//     setFeedback(null);
//     try {
//       const res = await fetch(
//         `${API_BASE}/accounts/${encodeURIComponent(acc.code)}`,
//         {
//           method: "DELETE",
//           headers: getAuthHeaders(),
//         }
//       );
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || json.message || "Gagal menghapus akun");
//       }

//       setFeedback({
//         type: "success",
//         message: json.message || "Akun berhasil dihapus",
//       });
//       await fetchAccounts();
//     } catch (err) {
//       setFeedback({
//         type: "error",
//         message: err instanceof Error ? err.message : "Gagal menghapus akun",
//       });
//     }
//   };

//   // --- EKSPOR EXCEL (.xls) & CETAK PDF / LAYAR ---
//   const buildExportHtml = (type: "internal" | "pajak", forPrint: boolean) => {
//     const reportName =
//       type === "pajak"
//         ? "CHART OF ACCOUNTS (PAJAK)"
//         : "CHART OF ACCOUNTS (INTERNAL)";
//     const isBalanced =
//       Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//     const statusText = isBalanced ? "SEIMBANG (BALANCE)" : "TIDAK SEIMBANG";
//     const statusColor = isBalanced ? "#10b981" : "#ef4444";

//     const rowsHtml = accounts
//       .map((acc) => {
//         const fw = acc.isHeader ? "font-weight:bold;" : "font-weight:normal;";
//         const indent = `${acc.level * 15}px`;
//         const debit = acc.debit && acc.debit > 0 ? formatRp(acc.debit) : "";
//         const kredit = acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : "";
//         const balColor = acc.sisa < 0 ? "#dc2626" : "#1d4ed8";
//         let balStr = "";
//         if (acc.sisa > 0) balStr = formatRp(acc.sisa);
//         else if (acc.sisa < 0) balStr = `(${formatRp(Math.abs(acc.sisa))})`;

//         return `<tr>
//           <td style="padding:6px; text-align:center; ${fw}">${acc.code}</td>
//           <td style="padding:6px; padding-left:${indent}; ${fw}">${acc.name}</td>
//           <td style="padding:6px; text-align:center;">${acc.pos}</td>
//           <td style="padding:6px; text-align:right;">${debit}</td>
//           <td style="padding:6px; text-align:right;">${kredit}</td>
//           <td style="padding:6px; text-align:right; font-weight:bold; color:${balColor};">${balStr}</td>
//         </tr>`;
//       })
//       .join("");

//     return `<!DOCTYPE html>
// <html lang="id" ${!forPrint ? 'xmlns:x="urn:schemas-microsoft-com:office:excel"' : ""}>
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Chart of Accounts</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 12px; }
//     .header { text-align: center; margin-bottom: 20px; }
//     .title { font-size: 18px; font-weight: bold; }
//     .subtitle { font-size: 14px; font-weight: bold; margin-top: 4px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 12px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     .grand-total { background-color: #1e293b; color: white; font-weight: bold; }
//     @media print { .no-print { display: none; } }
//   </style>
// </head>
// <body ${forPrint ? 'onload="window.print()"' : ""}>
//   ${forPrint ? '<button class="no-print" onclick="window.print()" style="padding:8px 14px; margin-bottom:16px; cursor:pointer;">🖨️ Cetak Dokumen</button>' : ""}
//   <div class="header">
//     <div class="title">PT. MEKATATA PERKASA MAKMUR</div>
//     <div class="subtitle">${reportName}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th rowspan="2" style="width:80px;">CoA</th>
//         <th rowspan="2">Nama Account</th>
//         <th rowspan="2" style="width:50px;">Pos</th>
//         <th colspan="2">Saldo</th>
//         <th rowspan="2" style="width:130px;">SISA SALDO</th>
//       </tr>
//       <tr>
//         <th style="width:120px;">D</th>
//         <th style="width:120px;">K</th>
//       </tr>
//     </thead>
//     <tbody>${rowsHtml}</tbody>
//     <tfoot>
//       <tr class="grand-total">
//         <td colspan="3" style="text-align:right;">TOTAL NERACA SALDO (MUTASI DETAIL)</td>
//         <td style="text-align:right;">${formatRp(grandTotalDebit)}</td>
//         <td style="text-align:right;">${formatRp(grandTotalKredit)}</td>
//         <td style="text-align:center; color:${statusColor};">${statusText}</td>
//       </tr>
//     </tfoot>
//   </table>
// </body>
// </html>`;
//   };

//   const handleExportExcel = (type: "internal" | "pajak") => {
//     const html = buildExportHtml(type, false);
//     const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `CoA_${type}.xls`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const handleExportPrint = (type: "internal" | "pajak") => {
//     const html = buildExportHtml(type, true);
//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(html);
//       win.document.close();
//     }
//   };

//   // --- FILTER PENCARIAN CEPAT ---
//   const filteredAccounts = accounts.filter((acc) => {
//     const q = searchQuery.trim().toLowerCase();
//     if (!q) return true;
//     return `${acc.code} ${acc.name}`.toLowerCase().includes(q);
//   });

//   const isBalanced =
//     Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
//   const selisih = Math.abs(grandTotalDebit - grandTotalKredit);

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* NOTIFIKASI FEEDBACK */}
//       {feedback && (
//         <div
//           className={`px-4 py-3 rounded-lg border font-medium shadow-sm flex items-center justify-between ${
//             feedback.type === "success"
//               ? "bg-green-100 border-green-400 text-green-800"
//               : "bg-red-100 border-red-400 text-red-800"
//           }`}
//         >
//           <div className="flex items-center gap-2 text-sm">
//             {feedback.type === "success" ? (
//               <CheckCircle className="w-5 h-5" />
//             ) : (
//               <AlertCircle className="w-5 h-5" />
//             )}
//             <span>{feedback.message}</span>
//           </div>
//           <button
//             type="button"
//             onClick={() => setFeedback(null)}
//             className="p-1 hover:opacity-70"
//           >
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Book className="w-7 h-7 text-blue-600" /> Chart of Accounts
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola master data akun keuangan
//           </p>
//         </div>

//         <div className="flex items-center gap-3 w-full sm:w-auto">
//           {/* Dropdown Ekspor Laporan CoA */}
//           <div className="relative group z-20">
//             <button
//               type="button"
//               className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Laporan CoA
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 font-bold text-xs text-slate-500 uppercase">
//                 Lap. Internal (Asli)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("internal")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("internal")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b border-slate-200"
//               >
//                 Cetak PDF / Layar
//               </button>

//               <div className="px-3 py-2 bg-purple-50 border-b border-slate-200 font-bold text-xs text-purple-600 uppercase">
//                 Lap. Pajak (Tax)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("pajak")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("pajak")}
//                 className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Cetak PDF / Layar
//               </button>
//             </div>
//           </div>

//           {/* Tombol Tambah Akun */}
//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-sm transition-colors flex items-center gap-2 text-sm"
//           >
//             <Plus className="w-4 h-4" /> Tambah Akun
//           </button>
//         </div>
//       </div>

//       {/* TABEL COA */}
//       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-300 overflow-x-auto">
//         <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
//           <div className="text-center sm:text-left">
//             <h2 className="text-xl font-bold text-slate-800">
//               PT. MEKATATA PERKASA MAKMUR
//             </h2>
//             <p className="text-lg font-semibold mt-1 text-slate-700">
//               Chart of Account
//             </p>
//           </div>

//           {/* Pencarian Cepat */}
//           <div className="relative w-full sm:w-72">
//             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
//               <Search className="w-4 h-4" />
//             </div>
//             <input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Cari kode atau nama akun..."
//               className="w-full pl-9 pr-8 py-2 border border-slate-300 bg-slate-50 text-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
//             />
//             {searchQuery && (
//               <button
//                 type="button"
//                 onClick={() => setSearchQuery("")}
//                 className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </div>

//         <table className="w-full text-sm border-collapse border border-slate-400 min-w-[900px]">
//           <thead className="bg-slate-200 text-slate-800">
//             <tr>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-24">
//                 CoA
//               </th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center">
//                 Nama Account
//               </th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-16">
//                 Pos
//               </th>
//               <th colSpan={2} className="border border-slate-400 p-2 text-center">
//                 Saldo
//               </th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-40">
//                 SISA SALDO
//               </th>
//               <th rowSpan={2} className="border border-slate-400 p-2 text-center w-24">
//                 Aksi
//               </th>
//             </tr>
//             <tr>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">
//                 D
//               </th>
//               <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">
//                 K
//               </th>
//             </tr>
//           </thead>

//           <tbody className="text-slate-800 bg-white">
//             {loading ? (
//               <tr>
//                 <td colSpan={7} className="text-center p-8 text-slate-500 font-medium animate-pulse">
//                   Memuat data Chart of Accounts...
//                 </td>
//               </tr>
//             ) : filteredAccounts.length > 0 ? (
//               filteredAccounts.map((acc) => (
//                 <tr key={acc.code} className="hover:bg-slate-50 transition-colors">
//                   <td
//                     className={`border border-slate-400 p-2 ${
//                       acc.isHeader ? "font-bold" : ""
//                     }`}
//                   >
//                     {acc.code}
//                   </td>
//                   <td
//                     className={`border border-slate-400 p-2 ${
//                       acc.isHeader ? "font-bold text-slate-900" : ""
//                     }`}
//                     style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
//                   >
//                     {acc.name}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-center font-medium">
//                     {acc.pos}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-right font-medium text-slate-700">
//                     {acc.debit && acc.debit > 0 ? formatRp(acc.debit) : ""}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-right font-medium text-slate-700">
//                     {acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : ""}
//                   </td>
//                   <td
//                     className={`border border-slate-400 p-2 text-right ${
//                       acc.sisa > 0
//                         ? "font-black text-blue-700"
//                         : acc.sisa < 0
//                         ? "font-black text-red-600"
//                         : "font-bold text-slate-500"
//                     }`}
//                   >
//                     {acc.sisa > 0
//                       ? formatRp(acc.sisa)
//                       : acc.sisa < 0
//                       ? `(${formatRp(Math.abs(acc.sisa))})`
//                       : "-"}
//                   </td>
//                   <td className="border border-slate-400 p-2 text-center">
//                     <div className="flex items-center justify-center gap-2">
//                       <button
//                         type="button"
//                         onClick={() => openEditModal(acc)}
//                         title="Edit Akun"
//                         className="text-blue-600 hover:bg-blue-100 p-2 rounded-lg transition-colors border border-transparent hover:border-blue-200 shadow-sm"
//                       >
//                         <Edit className="w-4 h-4" />
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() => handleDelete(acc)}
//                         title="Hapus Akun"
//                         className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors border border-transparent hover:border-red-200 shadow-sm"
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan={7} className="text-center p-8 text-slate-500 font-medium">
//                   {accounts.length === 0
//                     ? "Belum ada data akun. Silakan tambah data."
//                     : "Akun tidak ditemukan untuk kata kunci tersebut."}
//                 </td>
//               </tr>
//             )}
//           </tbody>

//           {/* BARIS TOTAL NERACA SALDO */}
//           {accounts.length > 0 && (
//             <tfoot className="bg-slate-800 text-white font-bold border-t-4 border-slate-600">
//               <tr>
//                 <td
//                   colSpan={3}
//                   className="border border-slate-600 p-4 text-right uppercase tracking-wider"
//                 >
//                   TOTAL NERACA SALDO (MUTASI DETAIL)
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalDebit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
//                   {formatRp(grandTotalKredit)}
//                 </td>
//                 <td className="border border-slate-600 p-4 text-center">
//                   {isBalanced ? (
//                     <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-extrabold tracking-wide shadow-sm">
//                       SEIMBANG (BALANCE)
//                     </span>
//                   ) : (
//                     <span
//                       className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-extrabold shadow-sm"
//                       title={`Selisih: ${formatRp(selisih)}`}
//                     >
//                       TIDAK SEIMBANG
//                     </span>
//                   )}
//                 </td>
//                 <td className="border border-slate-600 p-3"></td>
//               </tr>
//             </tfoot>
//           )}
//         </table>
//       </div>

//       {/* MODAL TAMBAH / EDIT AKUN */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={closeModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh] border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit" ? "Edit Data Akun" : "Tambah Akun CoA Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Kode Akun (CoA)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   readOnly={modalMode === "edit"}
//                   value={form.code}
//                   onChange={(e) => setForm({ ...form, code: e.target.value })}
//                   placeholder="Misal: 115"
//                   className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-mono text-slate-800 bg-slate-50 read-only:bg-slate-200 read-only:text-slate-500 read-only:cursor-not-allowed"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Akun
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                   placeholder="Misal: Bank BNI"
//                   className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-slate-800"
//                 />
//               </div>

//               <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
//                 <input
//                   type="checkbox"
//                   id="inputIsHeader"
//                   checked={form.isHeader}
//                   onChange={(e) => setForm({ ...form, isHeader: e.target.checked })}
//                   className="w-5 h-5 text-blue-600 bg-white border-gray-300 rounded cursor-pointer focus:ring-blue-500"
//                 />
//                 <label
//                   htmlFor="inputIsHeader"
//                   className="text-sm font-bold text-slate-700 cursor-pointer"
//                 >
//                   Jadikan Sebagai Akun Induk (Header)
//                 </label>
//               </div>

//               <div className="grid grid-cols-2 gap-5">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Pos Saldo
//                   </label>
//                   <select
//                     value={form.pos}
//                     onChange={(e) =>
//                       setForm({ ...form, pos: e.target.value as "D" | "K" | "-" })
//                     }
//                     className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-slate-700"
//                   >
//                     <option value="-">- (Netral)</option>
//                     <option value="D">D (Debit)</option>
//                     <option value="K">K (Kredit)</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Level Indentasi
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={10}
//                     value={form.level}
//                     onChange={(e) =>
//                       setForm({ ...form, level: Number(e.target.value) })
//                     }
//                     className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-center text-slate-700"
//                   />
//                 </div>
//               </div>

//               <div className="pt-5 flex justify-end gap-3 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors"
//                 >
//                   <Save className="w-4 h-4" />
//                   {saving ? "Menyimpan..." : "Simpan Akun"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/AccountPage.tsx
import { useEffect, useState, useCallback, type FormEvent } from "react";
import {
  Book,
  Printer,
  Plus,
  Search,
  X,
  Edit,
  Trash2,
  Save,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

type AccountRow = {
  code: string;
  name: string;
  isHeader: boolean;
  pos: "D" | "K" | "-";
  level: number;
  debit: number | null;
  kredit: number | null;
  sisa: number;
};

type FormState = {
  code: string;
  name: string;
  isHeader: boolean;
  pos: "D" | "K" | "-";
  level: number;
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";

const formatRp = (val: number) =>
  `Rp ${Math.round(val).toLocaleString("id-ID")}`;

export default function AccountPage() {
  const { locale, t } = useLanguage();
  const [accounts, setAccounts] = useState<AccountRow[]>([]);
  const [grandTotalDebit, setGrandTotalDebit] = useState(0);
  const [grandTotalKredit, setGrandTotalKredit] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<FormState>({
    code: "",
    name: "",
    isHeader: false,
    pos: "-",
    level: 0,
  });

  const getAuthHeaders = (): HeadersInit => {
    const token = localStorage.getItem("token");
    return {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const fetchAccounts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/accounts`, {
        headers: getAuthHeaders(),
      });
      if (!res.ok) throw new Error(t("account.errFetch"));
      const json = await res.json();
      setAccounts(json.data || []);
      setGrandTotalDebit(Number(json.grandTotalDebit || 0));
      setGrandTotalKredit(Number(json.grandTotalKredit || 0));
    } catch (err) {
      setFeedback({
        type: "error",
        message: err instanceof Error ? err.message : t("account.errGeneral"),
      });
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  const openCreateModal = () => {
    setForm({ code: "", name: "", isHeader: false, pos: "-", level: 0 });
    setModalMode("create");
  };

  const openEditModal = (acc: AccountRow) => {
    setForm({
      code: acc.code,
      name: acc.name,
      isHeader: Boolean(acc.isHeader),
      pos: acc.pos,
      level: acc.level,
    });
    setModalMode("edit");
  };

  const closeModal = () => {
    setModalMode(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const isEdit = modalMode === "edit";
      const url = isEdit
        ? `${API_BASE}/accounts/${encodeURIComponent(form.code)}`
        : `${API_BASE}/accounts`;

      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          code: form.code.trim(),
          name: form.name.trim(),
          isHeader: form.isHeader,
          pos: form.pos,
          level: Number(form.level),
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || json.message || t("account.errSave"));
      }

      setFeedback({
        type: "success",
        message:
          json.message ||
          (isEdit ? t("account.successUpdate") : t("account.successCreate")),
      });
      closeModal();
      await fetchAccounts();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err instanceof Error ? err.message : t("account.errSave"),
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (acc: AccountRow) => {
    const confirmed = window.confirm(
      t("account.confirmDelete", { code: acc.code, name: acc.name })
    );
    if (!confirmed) return;

    setFeedback(null);
    try {
      const res = await fetch(
        `${API_BASE}/accounts/${encodeURIComponent(acc.code)}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || json.message || t("account.errDelete"));
      }

      setFeedback({
        type: "success",
        message: json.message || t("account.successDelete"),
      });
      await fetchAccounts();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err instanceof Error ? err.message : t("account.errDelete"),
      });
    }
  };

  // --- EKSPOR EXCEL (.xls) & CETAK PDF / LAYAR ---
  const buildExportHtml = (type: "internal" | "pajak", forPrint: boolean) => {
    const reportName =
      type === "pajak"
        ? "CHART OF ACCOUNTS (PAJAK)"
        : "CHART OF ACCOUNTS (INTERNAL)";
    const isBalanced =
      Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
    const statusText = isBalanced
      ? t("account.balanced")
      : t("account.unbalanced");
    const statusColor = isBalanced ? "#10b981" : "#ef4444";

    const rowsHtml = accounts
      .map((acc) => {
        const fw = acc.isHeader ? "font-weight:bold;" : "font-weight:normal;";
        const indent = `${acc.level * 15}px`;
        const debit = acc.debit && acc.debit > 0 ? formatRp(acc.debit) : "";
        const kredit = acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : "";
        const balColor = acc.sisa < 0 ? "#dc2626" : "#1d4ed8";
        let balStr = "";
        if (acc.sisa > 0) balStr = formatRp(acc.sisa);
        else if (acc.sisa < 0) balStr = `(${formatRp(Math.abs(acc.sisa))})`;

        return `<tr>
          <td style="padding:6px; text-align:center; ${fw}">${acc.code}</td>
          <td style="padding:6px; padding-left:${indent}; ${fw}">${acc.name}</td>
          <td style="padding:6px; text-align:center;">${acc.pos}</td>
          <td style="padding:6px; text-align:right;">${debit}</td>
          <td style="padding:6px; text-align:right;">${kredit}</td>
          <td style="padding:6px; text-align:right; font-weight:bold; color:${balColor};">${balStr}</td>
        </tr>`;
      })
      .join("");

    return `<!DOCTYPE html>
<html lang="${locale}" ${!forPrint ? 'xmlns:x="urn:schemas-microsoft-com:office:excel"' : ""}>
<head>
  <meta charset="UTF-8" />
  <title>Cetak Chart of Accounts</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; font-size: 12px; }
    .header { text-align: center; margin-bottom: 20px; }
    .title { font-size: 18px; font-weight: bold; }
    .subtitle { font-size: 14px; font-weight: bold; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    th, td { border: 1px solid #333; padding: 6px; }
    th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
    .grand-total { background-color: #1e293b; color: white; font-weight: bold; }
    @media print { .no-print { display: none; } }
  </style>
</head>
<body ${forPrint ? 'onload="window.print()"' : ""}>
  ${forPrint ? '<button class="no-print" onclick="window.print()" style="padding:8px 14px; margin-bottom:16px; cursor:pointer;">🖨️ Cetak Dokumen</button>' : ""}
  <div class="header">
    <div class="title">PT. MEKATATA PERKASA MAKMUR</div>
    <div class="subtitle">${reportName}</div>
  </div>
  <table>
    <thead>
      <tr>
        <th rowspan="2" style="width:80px;">${t("account.colCoa")}</th>
        <th rowspan="2">${t("account.colName")}</th>
        <th rowspan="2" style="width:50px;">${t("account.colPos")}</th>
        <th colspan="2">${t("account.colBalance")}</th>
        <th rowspan="2" style="width:130px;">${t("account.colRemaining")}</th>
      </tr>
      <tr>
        <th style="width:120px;">D</th>
        <th style="width:120px;">K</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
    <tfoot>
      <tr class="grand-total">
        <td colspan="3" style="text-align:right;">${t("account.totalTrialBalance")}</td>
        <td style="text-align:right;">${formatRp(grandTotalDebit)}</td>
        <td style="text-align:right;">${formatRp(grandTotalKredit)}</td>
        <td style="text-align:center; color:${statusColor};">${statusText}</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`;
  };

  const handleExportExcel = (type: "internal" | "pajak") => {
    const html = buildExportHtml(type, false);
    const blob = new Blob([html], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CoA_${type}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPrint = (type: "internal" | "pajak") => {
    const html = buildExportHtml(type, true);
    const win = window.open("", "_blank");
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    }
  };

  const filteredAccounts = accounts.filter((acc) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return `${acc.code} ${acc.name}`.toLowerCase().includes(q);
  });

  const isBalanced =
    Math.round(grandTotalDebit * 100) === Math.round(grandTotalKredit * 100);
  const selisih = Math.abs(grandTotalDebit - grandTotalKredit);

  return (
    <div className="space-y-6 pb-10 relative text-slate-800">
      {/* NOTIFIKASI FEEDBACK */}
      {feedback && (
        <div
          className={`px-4 py-3 rounded-lg border font-medium shadow-sm flex items-center justify-between ${
            feedback.type === "success"
              ? "bg-green-100 border-green-400 text-green-800"
              : "bg-red-100 border-red-400 text-red-800"
          }`}
        >
          <div className="flex items-center gap-2 text-sm">
            {feedback.type === "success" ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="p-1 hover:opacity-70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <Book className="w-7 h-7 text-blue-600" /> {t("account.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("account.subtitle")}</p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Dropdown Ekspor Laporan CoA */}
          <div className="relative group z-20">
            <button
              type="button"
              className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center gap-2"
            >
              <Printer className="w-4 h-4" /> {t("account.exportBtn")}
            </button>
            <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
              <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 font-bold text-xs text-slate-500 uppercase">
                {t("expense.internalReport")}
              </div>
              <button
                type="button"
                onClick={() => handleExportExcel("internal")}
                className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
              >
                {t("product.downloadXls")}
              </button>
              <button
                type="button"
                onClick={() => handleExportPrint("internal")}
                className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b border-slate-200"
              >
                {t("expense.printPdf")}
              </button>

              <div className="px-3 py-2 bg-purple-50 border-b border-slate-200 font-bold text-xs text-purple-600 uppercase">
                {t("expense.taxReport")}
              </div>
              <button
                type="button"
                onClick={() => handleExportExcel("pajak")}
                className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
              >
                {t("product.downloadXls")}
              </button>
              <button
                type="button"
                onClick={() => handleExportPrint("pajak")}
                className="w-full text-left block px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
              >
                {t("expense.printPdf")}
              </button>
            </div>
          </div>

          {/* Tombol Tambah Akun */}
          <button
            type="button"
            onClick={openCreateModal}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-sm transition-colors flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" /> {t("account.addBtn")}
          </button>
        </div>
      </div>

      {/* TABEL COA */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-300 overflow-x-auto">
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-slate-800">
              PT. MEKATATA PERKASA MAKMUR
            </h2>
            <p className="text-lg font-semibold mt-1 text-slate-700">
              {t("account.tableSubtitle")}
            </p>
          </div>

          {/* Pencarian Cepat */}
          <div className="relative w-full sm:w-72">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("account.searchPlaceholder")}
              className="w-full pl-9 pr-8 py-2 border border-slate-300 bg-slate-50 text-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-red-500"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <table className="w-full text-sm border-collapse border border-slate-400 min-w-[900px]">
          <thead className="bg-slate-200 text-slate-800">
            <tr>
              <th
                rowSpan={2}
                className="border border-slate-400 p-2 text-center w-24"
              >
                {t("account.colCoa")}
              </th>
              <th
                rowSpan={2}
                className="border border-slate-400 p-2 text-center"
              >
                {t("account.colName")}
              </th>
              <th
                rowSpan={2}
                className="border border-slate-400 p-2 text-center w-16"
              >
                {t("account.colPos")}
              </th>
              <th
                colSpan={2}
                className="border border-slate-400 p-2 text-center"
              >
                {t("account.colBalance")}
              </th>
              <th
                rowSpan={2}
                className="border border-slate-400 p-2 text-center w-40"
              >
                {t("account.colRemaining")}
              </th>
              <th
                rowSpan={2}
                className="border border-slate-400 p-2 text-center w-24"
              >
                {t("account.colAction")}
              </th>
            </tr>
            <tr>
              <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">
                D
              </th>
              <th className="border border-slate-400 p-2 text-center w-36 bg-slate-100">
                K
              </th>
            </tr>
          </thead>

          <tbody className="text-slate-800 bg-white">
            {loading ? (
              <tr>
                <td
                  colSpan={7}
                  className="text-center p-8 text-slate-500 font-medium animate-pulse"
                >
                  {t("account.loading")}
                </td>
              </tr>
            ) : filteredAccounts.length > 0 ? (
              filteredAccounts.map((acc) => (
                <tr
                  key={acc.code}
                  className="hover:bg-slate-50 transition-colors"
                >
                  <td
                    className={`border border-slate-400 p-2 ${
                      acc.isHeader ? "font-bold" : ""
                    }`}
                  >
                    {acc.code}
                  </td>
                  <td
                    className={`border border-slate-400 p-2 ${
                      acc.isHeader ? "font-bold text-slate-900" : ""
                    }`}
                    style={{ paddingLeft: `${acc.level * 1.5 + 0.5}rem` }}
                  >
                    {acc.name}
                  </td>
                  <td className="border border-slate-400 p-2 text-center font-medium">
                    {acc.pos}
                  </td>
                  <td className="border border-slate-400 p-2 text-right font-medium text-slate-700">
                    {acc.debit && acc.debit > 0 ? formatRp(acc.debit) : ""}
                  </td>
                  <td className="border border-slate-400 p-2 text-right font-medium text-slate-700">
                    {acc.kredit && acc.kredit > 0 ? formatRp(acc.kredit) : ""}
                  </td>
                  <td
                    className={`border border-slate-400 p-2 text-right ${
                      acc.sisa > 0
                        ? "font-black text-blue-700"
                        : acc.sisa < 0
                        ? "font-black text-red-600"
                        : "font-bold text-slate-500"
                    }`}
                  >
                    {acc.sisa > 0
                      ? formatRp(acc.sisa)
                      : acc.sisa < 0
                      ? `(${formatRp(Math.abs(acc.sisa))})`
                      : "-"}
                  </td>
                  <td className="border border-slate-400 p-2 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(acc)}
                        title={t("account.editTitle")}
                        className="text-blue-600 hover:bg-blue-100 p-2 rounded-lg transition-colors border border-transparent hover:border-blue-200 shadow-sm"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(acc)}
                        title={t("account.deleteTitle")}
                        className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors border border-transparent hover:border-red-200 shadow-sm"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="text-center p-8 text-slate-500 font-medium"
                >
                  {accounts.length === 0
                    ? t("account.empty")
                    : t("account.notFound")}
                </td>
              </tr>
            )}
          </tbody>

          {/* BARIS TOTAL NERACA SALDO */}
          {accounts.length > 0 && (
            <tfoot className="bg-slate-800 text-white font-bold border-t-4 border-slate-600">
              <tr>
                <td
                  colSpan={3}
                  className="border border-slate-600 p-4 text-right uppercase tracking-wider"
                >
                  {t("account.totalTrialBalance")}
                </td>
                <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
                  {formatRp(grandTotalDebit)}
                </td>
                <td className="border border-slate-600 p-4 text-right text-emerald-400 text-lg">
                  {formatRp(grandTotalKredit)}
                </td>
                <td className="border border-slate-600 p-4 text-center">
                  {isBalanced ? (
                    <span className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-extrabold tracking-wide shadow-sm">
                      {t("account.balanced")}
                    </span>
                  ) : (
                    <span
                      className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-extrabold shadow-sm"
                      title={t("account.diffTooltip", {
                        amount: formatRp(selisih),
                      })}
                    >
                      {t("account.unbalanced")}
                    </span>
                  )}
                </td>
                <td className="border border-slate-600 p-3"></td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {/* MODAL TAMBAH / EDIT AKUN */}
      {modalMode && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh] border-t-4 border-blue-600"
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800">
                {modalMode === "edit"
                  ? t("account.modalEditTitle")
                  : t("account.modalCreateTitle")}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6 overflow-y-auto space-y-5"
            >
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("account.codeLabel")}
                </label>
                <input
                  type="text"
                  required
                  readOnly={modalMode === "edit"}
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value })}
                  placeholder={t("account.codePlaceholder")}
                  className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-mono text-slate-800 bg-slate-50 read-only:bg-slate-200 read-only:text-slate-500 read-only:cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("account.nameLabel")}
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={t("account.namePlaceholder")}
                  className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-slate-800"
                />
              </div>

              <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <input
                  type="checkbox"
                  id="inputIsHeader"
                  checked={form.isHeader}
                  onChange={(e) =>
                    setForm({ ...form, isHeader: e.target.checked })
                  }
                  className="w-5 h-5 text-blue-600 bg-white border-gray-300 rounded cursor-pointer focus:ring-blue-500"
                />
                <label
                  htmlFor="inputIsHeader"
                  className="text-sm font-bold text-slate-700 cursor-pointer"
                >
                  {t("account.isHeaderLabel")}
                </label>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t("account.posLabel")}
                  </label>
                  <select
                    value={form.pos}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        pos: e.target.value as "D" | "K" | "-",
                      })
                    }
                    className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-slate-700"
                  >
                    <option value="-">{t("expense.posNeutral")}</option>
                    <option value="D">{t("expense.posDebit")}</option>
                    <option value="K">{t("expense.posCredit")}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t("account.levelLabel")}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={form.level}
                    onChange={(e) =>
                      setForm({ ...form, level: Number(e.target.value) })
                    }
                    className="w-full border border-slate-300 bg-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-center text-slate-700"
                  />
                </div>
              </div>

              <div className="pt-5 flex justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
                >
                  {t("expense.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  {saving ? t("expense.saving") : t("account.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}