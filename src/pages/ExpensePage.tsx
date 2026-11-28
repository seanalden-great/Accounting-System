// // src/pages/Expenses.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { Receipt, Search, Plus, X, Loader2, Trash2 } from "lucide-react";

// type Account = { code: string; name: string; type: string; };
// type Expense = { 
//   id: number; date: string; reference_no: string; amount: number; description: string;
//   contact?: { name: string; }; account: Account; payment_account: Account;
// };

// export default function ExpensePage() {
//   const [expenses, setExpenses] = useState<Expense[]>([]);
//   const [expenseAccounts, setExpenseAccounts] = useState<Account[]>([]);
//   const [cashAccounts, setCashAccounts] = useState<Account[]>([]);
  
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [formData, setFormData] = useState({
//     date: new Date().toISOString().split('T')[0],
//     reference_no: "",
//     account_code: "",
//     payment_code: "",
//     amount: "",
//     description: ""
//   });

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [expRes, accRes] = await Promise.all([
//         api.get('/expenses'),
//         api.get('/accounts')
//       ]);
//       setExpenses(expRes.data.data || []);
      
//       const allAccs = accRes.data.data || [];
//       setExpenseAccounts(allAccs.filter((a: Account) => a.code.startsWith('6'))); // Akun Beban/Biaya
//       setCashAccounts(allAccs.filter((a: Account) => a.code.startsWith('111')));  // Akun Kas/Bank
//     } catch (error) {
//       console.error("Gagal mengambil data:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => { fetchData(); }, [fetchData]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSaving(true);
//     try {
//       await api.post('/expenses', {
//         ...formData,
//         amount: Number(formData.amount)
//       });
//       setIsModalOpen(false);
//       setFormData({ date: new Date().toISOString().split('T')[0], reference_no: "", account_code: "", payment_code: "", amount: "", description: "" });
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal menyimpan pengeluaran");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDelete = async (id: number) => {
//     if(!confirm("Yakin ingin menghapus catatan biaya ini? (Jurnal akuntansi tidak akan terhapus otomatis)")) return;
//     try {
//       await api.delete(`/expenses/${id}`);
//       fetchData();
//     } catch (error) {
//       alert("Gagal menghapus biaya");
//     }
//   };

//   const filteredExpenses = expenses.filter(e => 
//     e.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     e.account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     (e.reference_no && e.reference_no.toLowerCase().includes(searchTerm.toLowerCase()))
//   );

//   return (
//     <div className="space-y-6 pb-10">
//       <div className="flex justify-between items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Receipt className="text-orange-600" size={28} /> Pengeluaran Biaya
//           </h1>
//           <p className="text-slate-500 mt-1">Catat biaya operasional dan otomatis bayar dari Kas/Bank</p>
//         </div>
//         <button 
//           onClick={() => setIsModalOpen(true)}
//           className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Plus size={18} /> Catat Biaya
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari deskripsi atau akun..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <table className="w-full text-left border-collapse">
//           <thead className="bg-white border-b border-slate-200">
//             <tr>
//               <th className="p-4 text-sm font-semibold text-slate-600">Tanggal</th>
//               <th className="p-4 text-sm font-semibold text-slate-600">Akun Biaya</th>
//               <th className="p-4 text-sm font-semibold text-slate-600">Bayar Dari</th>
//               <th className="p-4 text-sm font-semibold text-slate-600">Deskripsi</th>
//               <th className="p-4 text-sm font-semibold text-slate-600 text-right">Nominal (Rp)</th>
//               <th className="p-4 text-sm font-semibold text-slate-600 text-center">Aksi</th>
//             </tr>
//           </thead>
//           <tbody>
//             {isLoading ? (
//               <tr><td colSpan={6} className="p-8 text-center text-slate-500">Memuat...</td></tr>
//             ) : filteredExpenses.length === 0 ? (
//               <tr><td colSpan={6} className="p-8 text-center text-slate-500">Belum ada catatan biaya.</td></tr>
//             ) : (
//               filteredExpenses.map((exp) => (
//                 <tr key={exp.id} className="border-b border-slate-50 hover:bg-slate-50">
//                   <td className="p-4 text-sm">{new Date(exp.date).toLocaleDateString('id-ID')}</td>
//                   <td className="p-4 text-sm font-bold text-slate-700">[{exp.account.code}] {exp.account.name}</td>
//                   <td className="p-4 text-sm text-slate-600">{exp.payment_account.name}</td>
//                   <td className="p-4 text-sm text-slate-800">{exp.description} <br/><span className="text-xs text-slate-400">{exp.reference_no}</span></td>
//                   <td className="p-4 text-sm font-bold text-red-600 text-right">{formatRupiah(exp.amount)}</td>
//                   <td className="p-4 text-center">
//                     <button onClick={() => handleDelete(exp.id)} className="text-slate-400 hover:text-red-500"><Trash2 size={18} /></button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Catat Pengeluaran Baru</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <form onSubmit={handleSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal</label>
//                   <input type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500"
//                     value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Nomor Referensi (Opsional)</label>
//                   <input type="text" placeholder="Cth: INV-PLN-12" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500"
//                     value={formData.reference_no} onChange={(e) => setFormData({...formData, reference_no: e.target.value})} />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4 bg-orange-50 p-4 rounded-lg border border-orange-100">
//                 <div>
//                   <label className="block text-sm font-bold text-orange-900 mb-1">Akun Biaya (Debit)</label>
//                   <select required className="w-full border border-orange-200 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500"
//                     value={formData.account_code} onChange={(e) => setFormData({...formData, account_code: e.target.value})}>
//                     <option value="" disabled>-- Pilih Beban --</option>
//                     {expenseAccounts.map(a => <option key={a.code} value={a.code}>[{a.code}] {a.name}</option>)}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">Bayar Dari Akun (Kredit)</label>
//                   <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500"
//                     value={formData.payment_code} onChange={(e) => setFormData({...formData, payment_code: e.target.value})}>
//                     <option value="" disabled>-- Pilih Kas/Bank --</option>
//                     {cashAccounts.map(a => <option key={a.code} value={a.code}>[{a.code}] {a.name}</option>)}
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Total Nominal Pengeluaran</label>
//                 <div className="relative">
//                   <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-500">Rp</span>
//                   <input type="number" required min="1" className="w-full pl-10 pr-4 py-3 border-2 border-slate-300 rounded-lg font-bold text-lg outline-none focus:border-orange-500"
//                     value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Deskripsi / Keterangan Singkat</label>
//                 <textarea required rows={2} placeholder="Cth: Pembayaran token listrik bulan Agustus" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-orange-500 resize-none"
//                   value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
//               </div>

//               <div className="flex justify-end gap-3 pt-4">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold">Batal</button>
//                 <button type="submit" disabled={isSaving} className="bg-orange-600 hover:bg-orange-700 disabled:bg-orange-300 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   {isSaving ? <Loader2 size={18} className="animate-spin" /> : "Simpan & Buat Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/ExpensePage.tsx
import { useEffect, useState, useCallback, type FormEvent } from "react";
import {
  FileText,
  Printer,
  Plus,
  Filter,
  X,
  Edit,
  Trash2,
  Save,
  Minus,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

type AccountOption = {
  code: string;
  name: string;
  isHeader?: boolean;
};

type Expense = {
  id: number;
  date: string;
  reference_no: string;
  kbd_no: string | null;
  contact_id: number | null;
  account_code: string;
  payment_code: string;
  amount: number;
  ppn_amount: number;
  pph_amount: number;
  description: string;
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

export default function ExpensePage() {
  const { user } = useAuth();

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [expenseAccounts, setExpenseAccounts] = useState<AccountOption[]>([]);
  const [paymentAccounts, setPaymentAccounts] = useState<AccountOption[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter tanggal
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Checkbox KBD
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  // Modal Tambah/Edit Biaya
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const [formDate, setFormDate] = useState(today);
  const [formRef, setFormRef] = useState("");
  const [formAccCode, setFormAccCode] = useState("");
  const [formPayCode, setFormPayCode] = useState("");
  const [formAmount, setFormAmount] = useState("");
  const [formPpn, setFormPpn] = useState("");
  const [formPph, setFormPph] = useState("");
  const [formDesc, setFormDesc] = useState("");

  // Modal Tambah Akun CoA Cepat
  const [showQuickAcc, setShowQuickAcc] = useState(false);
  const [qaCode, setQaCode] = useState("");
  const [qaName, setQaName] = useState("");
  const [qaIsHeader, setQaIsHeader] = useState(false);
  const [qaPos, setQaPos] = useState<"-" | "D" | "K">("D");
  const [qaLevel, setQaLevel] = useState(1);
  const [savingAcc, setSavingAcc] = useState(false);

  const authHeaders = (): HeadersInit => {
    const token = localStorage.getItem("token");
    return {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const fetchExpenses = useCallback(
    async (sd = startDate, ed = endDate) => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (sd) params.set("start_date", sd);
        if (ed) params.set("end_date", ed);
        const qs = params.toString() ? `?${params.toString()}` : "";

        const res = await fetch(`${API_BASE}/expenses${qs}`, {
          headers: authHeaders(),
        });
        const json = await res.json();
        setExpenses(json.data || []);
        setSelectedIds([]);
      } finally {
        setLoading(false);
      }
    },
    [startDate, endDate]
  );

  const fetchAccounts = useCallback(async () => {
    const res = await fetch(`${API_BASE}/accounts`, { headers: authHeaders() });
    const json = await res.json();
    const all: AccountOption[] = (json.data || []).filter(
      (a: AccountOption) => !a.isHeader
    );
    setExpenseAccounts(all.filter((a) => a.code.startsWith("7")));
    setPaymentAccounts(
      all.filter((a) => a.code.startsWith("10") || a.code.startsWith("11"))
    );
  }, []);

  useEffect(() => {
    fetchExpenses("", "");
    fetchAccounts();
  }, [fetchAccounts]);

  // --- CHECKBOX ---
  const isAllChecked =
    expenses.length > 0 && selectedIds.length === expenses.length;

  const toggleAll = (checked: boolean) => {
    setSelectedIds(checked ? expenses.map((e) => e.id) : []);
  };

  const toggleOne = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // --- MODAL BIAYA ---
  const openCreateModal = () => {
    setModalMode("create");
    setEditingId(null);
    setFormDate(today);
    setFormRef("");
    setFormAccCode("");
    setFormPayCode("");
    setFormAmount("");
    setFormPpn("");
    setFormPph("");
    setFormDesc("");
  };

  const openEditModal = (exp: Expense) => {
    setModalMode("edit");
    setEditingId(exp.id);
    setFormDate((exp.date || today).split("T")[0]);
    setFormRef(exp.reference_no || "");
    setFormAccCode(exp.account_code);
    setFormPayCode(exp.payment_code);
    setFormAmount(String(Math.floor(exp.amount || 0)));
    setFormPpn(exp.ppn_amount > 0 ? String(Math.floor(exp.ppn_amount)) : "");
    setFormPph(exp.pph_amount > 0 ? String(Math.floor(exp.pph_amount)) : "");
    setFormDesc(exp.description);
  };

  const handleSubmitExpense = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const isEdit = modalMode === "edit" && editingId !== null;
      const url = isEdit
        ? `${API_BASE}/expenses/${editingId}`
        : `${API_BASE}/expenses`;

      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          date: formDate,
          reference_no: formRef.trim(),
          account_code: formAccCode,
          payment_code: formPayCode,
          amount: Number(formAmount || 0),
          ppn_amount: Number(formPpn || 0),
          pph_amount: Number(formPph || 0),
          description: formDesc.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal menyimpan biaya");
      alert(json.message);
      setModalMode(null);
      await fetchExpenses();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (
      !window.confirm(
        "Yakin ingin menghapus catatan biaya ini secara permanen?"
      )
    )
      return;

    const res = await fetch(`${API_BASE}/expenses/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    const json = await res.json();
    if (!res.ok) return alert(json.error || "Gagal menghapus biaya");
    alert(json.message);
    await fetchExpenses();
  };

  // --- MODAL TAMBAH AKUN COA CEPAT ---
  const handleQuickAccountSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSavingAcc(true);
    try {
      const res = await fetch(`${API_BASE}/accounts`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          code: qaCode.trim(),
          name: qaName.trim(),
          isHeader: qaIsHeader,
          pos: qaPos,
          level: Number(qaLevel),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal menambah akun");

      await fetchAccounts();
      const firstChar = qaCode.trim().charAt(0);
      if (["6", "7", "8", "9"].includes(firstChar)) {
        setFormAccCode(qaCode.trim());
      } else {
        setFormPayCode(qaCode.trim());
      }
      setShowQuickAcc(false);
      setQaCode("");
      setQaName("");
      setQaIsHeader(false);
      setQaPos("D");
      setQaLevel(1);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Gagal menyimpan akun");
    } finally {
      setSavingAcc(false);
    }
  };

  // --- EKSPOR KBD (CSV / PRINT PDF) ---
  const handleExportKbd = async (
    format: "csv" | "print",
    type: "internal" | "pajak"
  ) => {
    if (selectedIds.length === 0) {
      alert("Silakan centang minimal 1 catatan biaya terlebih dahulu.");
      return;
    }

    const res = await fetch(`${API_BASE}/expenses/kbd`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ ids: selectedIds }),
    });
    const json = await res.json();
    if (!res.ok) return alert(json.error || "Gagal membuat KBD");

    const kbdNo: string = json.kbd_no;
    const total: number = Number(json.total || 0);
    const items: Expense[] = json.expenses || [];
    const creatorName = user?.full_name || "Admin";
    const dateStr = new Date().toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const reportTitle =
      type === "pajak" ? "ANGGARAN DANA (PAJAK)" : "ANGGARAN DANA (INTERNAL)";

    // Refresh tabel agar kolom No. KBD ikut terupdate
    await fetchExpenses();

    if (format === "csv") {
      const lines: string[] = [
        `"PT. MEKATATA PERKASA MAKMUR"`,
        `"${reportTitle}"`,
        `"No. ${kbdNo}"`,
        "",
        `"Keperluan :"`,
        ...items.map(
          (exp, i) => `${i + 1},"${exp.description.replace(/"/g, '""')}",Rp,${exp.amount}`
        ),
        "",
        `,TOTAL,Rp,${total}`,
        "",
        `"Surabaya, ${dateStr}"`,
        `Dibuat Oleh,Mengetahui,Menyetujui`,
        "",
        "",
        `"${creatorName}",Melisa,HARIJANTO`,
      ];
      const blob = new Blob([lines.join("\n")], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `KBD_${type}_${kbdNo.replace(/\//g, "_")}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }

    // Format Print HTML (Sama persis dengan kbd_print.blade.php)
    const rowsHtml = items
      .map((exp, idx) => {
        const netPaid = exp.amount + (exp.ppn_amount || 0) - (exp.pph_amount || 0);
        const taxNote =
          (exp.ppn_amount || 0) > 0 || (exp.pph_amount || 0) > 0
            ? `<div style="font-size:11px;color:#555;margin-top:3px;font-weight:normal;">
                (DPP: ${formatRp(exp.amount)}
                ${exp.ppn_amount > 0 ? ` | <span style="color:#059669;">+ PPN: ${formatRp(exp.ppn_amount)}</span>` : ""}
                ${exp.pph_amount > 0 ? ` | <span style="color:#e11d48;">- PPh: ${formatRp(exp.pph_amount)}</span>` : ""})
              </div>`
            : "";

        return `<tr>
          <td style="width:30px;text-align:center;padding:4px 0;vertical-align:top;">${idx + 1}</td>
          <td style="width:60%;padding:4px 0;vertical-align:top;">${exp.description}${taxNote}</td>
          <td style="width:30px;text-align:left;padding:4px 0;vertical-align:top;">Rp</td>
          <td style="width:120px;text-align:right;padding:4px 0;vertical-align:top;">${Math.round(netPaid).toLocaleString("id-ID")}</td>
        </tr>`;
      })
      .join("");

    const printHtml = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>${reportTitle}</title>
  <style>
    body { font-family: Arial, sans-serif; font-size: 14px; color: #000; background: #fff; margin: 0; padding: 20px 40px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 10px; }
    @media print { @page { margin: 15mm; size: A4 portrait; } }
  </style>
</head>
<body onload="window.print()">
  <div style="font-size:16px;font-weight:bold;margin-bottom:30px;">PT. MEKATATA PERKASA MAKMUR</div>
  <div style="text-align:center;font-weight:bold;margin-bottom:20px;">
    <div style="font-size:15px;">${reportTitle}</div>
    <div style="font-size:14px;margin-top:3px;">No. ${kbdNo}</div>
  </div>
  <div style="border-top:1.5px solid #000;margin-bottom:10px;"></div>
  <div style="font-weight:bold;margin-bottom:5px;">Keperluan :</div>
  <table>
    <tbody>
      ${rowsHtml}
      <tr><td colspan="4" style="height:15px;"></td></tr>
      <tr style="font-weight:bold;">
        <td colspan="2"></td>
        <td style="border-top:1.5px solid #000;border-bottom:1.5px solid #000;padding:4px 0;">Rp</td>
        <td style="border-top:1.5px solid #000;border-bottom:1.5px solid #000;padding:4px 0;text-align:right;">${Math.round(total).toLocaleString("id-ID")}</td>
      </tr>
    </tbody>
  </table>
  <div style="text-align:left;margin:30px 0 20px;">Surabaya, ${dateStr}</div>
  <table style="width:100%;text-align:center;margin-top:20px;">
    <tr>
      <td style="text-align:left;">Dibuat Oleh</td>
      <td style="text-align:center;">Mengetahui,</td>
      <td style="text-align:right;">Menyetujui,</td>
    </tr>
    <tr>
      <td style="text-align:left;padding-top:60px;font-weight:bold;">${creatorName}</td>
      <td style="text-align:center;padding-top:60px;font-weight:bold;">Melisa</td>
      <td style="text-align:right;padding-top:60px;font-weight:bold;">HARIJANTO</td>
    </tr>
  </table>
</body>
</html>`;

    const win = window.open("", "_blank");
    if (win) {
      win.document.open();
      win.document.write(printHtml);
      win.document.close();
    }
  };

  return (
    <div className="space-y-6 pb-10 relative text-slate-800">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <FileText className="text-orange-600 w-7 h-7" /> Pengeluaran Biaya
          </h1>
          <p className="text-slate-500 mt-1">
            Catat biaya operasional dan cetak Anggaran Dana (KBD)
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Dropdown Ekspor KBD */}
          <div className="relative group z-20">
            <button
              type="button"
              className="bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
            >
              <Printer className="w-4 h-4" /> Ekspor KBD Terpilih
            </button>
            <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
              <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-500 uppercase">
                Lap. Internal (Asli)
              </div>
              <button
                type="button"
                onClick={() => handleExportKbd("csv", "internal")}
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
              >
                Unduh Excel (CSV)
              </button>
              <button
                type="button"
                onClick={() => handleExportKbd("print", "internal")}
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b"
              >
                Cetak PDF / Layar
              </button>
              <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-600 uppercase">
                Lap. Pajak (Tax)
              </div>
              <button
                type="button"
                onClick={() => handleExportKbd("csv", "pajak")}
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
              >
                Unduh Excel (CSV)
              </button>
              <button
                type="button"
                onClick={() => handleExportKbd("print", "pajak")}
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
              >
                Cetak PDF / Layar
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Catat Biaya
          </button>
        </div>
      </div>

      {/* FILTER TANGGAL */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchExpenses(startDate, endDate);
          }}
          className="flex flex-col sm:flex-row flex-wrap items-end sm:items-center gap-4"
        >
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <label className="font-semibold text-slate-500 text-sm">Periode KBD:</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 text-sm font-medium"
            />
            <span className="text-slate-400 font-bold">-</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border border-slate-300 bg-white text-slate-800 rounded-lg p-2 text-sm font-medium"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2"
            >
              <Filter className="w-4 h-4" /> Filter
            </button>
            {(startDate || endDate) && (
              <button
                type="button"
                onClick={() => {
                  setStartDate("");
                  setEndDate("");
                  fetchExpenses("", "");
                }}
                title="Hapus Filter"
                className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2.5 rounded-lg font-bold text-sm"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </form>
      </div>

      {/* TABEL DAFTAR BIAYA */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 w-12 text-center">
                  <input
                    type="checkbox"
                    checked={isAllChecked}
                    onChange={(e) => toggleAll(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-orange-600 cursor-pointer"
                  />
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600">Tanggal</th>
                <th className="p-4 text-sm font-semibold text-slate-600">No. KBD</th>
                <th className="p-4 text-sm font-semibold text-slate-600">Deskripsi</th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-right">Nominal (Rp)</th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500 animate-pulse">
                    Memuat data biaya...
                  </td>
                </tr>
              ) : expenses.length > 0 ? (
                expenses.map((exp) => (
                  <tr key={exp.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 text-center">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(exp.id)}
                        onChange={() => toggleOne(exp.id)}
                        className="w-4 h-4 rounded border-slate-300 text-orange-600 cursor-pointer"
                      />
                    </td>
                    <td className="p-4 text-sm text-slate-700">
                      {new Date(exp.date).toLocaleDateString("id-ID")}
                    </td>
                    <td className="p-4 text-sm font-bold text-orange-700">
                      {exp.kbd_no || "-"}
                    </td>
                    <td className="p-4 text-sm text-slate-800 font-medium">
                      {exp.description}
                      {exp.reference_no && (
                        <span className="text-xs text-slate-400 block">{exp.reference_no}</span>
                      )}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-800 text-right">
                      {formatRp(exp.amount)}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditModal(exp)}
                          title="Edit Biaya"
                          className="text-blue-500 hover:bg-blue-100 p-2 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(exp.id)}
                          title="Hapus Biaya"
                          className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    Belum ada catatan biaya pada rentang waktu ini.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL CATAT / EDIT BIAYA */}
      {modalMode && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setModalMode(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border-t-4 border-orange-500"
          >
            <div className="flex justify-between items-center p-5 border-b bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">
                {modalMode === "edit" ? "Edit Data Pengeluaran" : "Catat Pengeluaran Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="text-slate-400 hover:text-red-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitExpense} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal</label>
                  <input
                    type="date"
                    required
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 bg-white text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Nomor Referensi Bon (Opsional)
                  </label>
                  <input
                    type="text"
                    value={formRef}
                    onChange={(e) => setFormRef(e.target.value)}
                    placeholder="Cth: INV-PLN-12"
                    className="w-full border border-slate-300 rounded-lg p-2.5 bg-white text-slate-800"
                  />
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-bold text-slate-700">Jurnal Akuntansi</label>
                  <button
                    type="button"
                    onClick={() => setShowQuickAcc(true)}
                    className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 bg-blue-50 px-2 py-1 rounded"
                  >
                    <Plus className="w-3 h-3" /> Tambah Akun CoA Baru
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-orange-50 p-4 rounded-lg border border-orange-100">
                  <div>
                    <label className="block text-sm font-bold text-orange-900 mb-1">
                      Akun Biaya (Debit)
                    </label>
                    <select
                      required
                      value={formAccCode}
                      onChange={(e) => setFormAccCode(e.target.value)}
                      className="w-full border border-orange-200 bg-white rounded-lg p-2.5 text-slate-800"
                    >
                      <option value="">-- Pilih Beban --</option>
                      {expenseAccounts.map((a) => (
                        <option key={a.code} value={a.code}>
                          [{a.code}] {a.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">
                      Bayar Dari Akun (Kredit)
                    </label>
                    <select
                      required
                      value={formPayCode}
                      onChange={(e) => setFormPayCode(e.target.value)}
                      className="w-full border border-slate-300 bg-white rounded-lg p-2.5 text-slate-800"
                    >
                      <option value="">-- Pilih Kas/Bank --</option>
                      {paymentAccounts.map((a) => (
                        <option key={a.code} value={a.code}>
                          [{a.code}] {a.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Total Nominal (DPP)
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={formAmount}
                    onChange={(e) => setFormAmount(e.target.value)}
                    placeholder="0"
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-center font-bold text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    <Plus className="w-3 h-3 inline text-emerald-600" /> PPN (Masukan)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formPpn}
                    onChange={(e) => setFormPpn(e.target.value)}
                    placeholder="0"
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-center font-bold text-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    <Minus className="w-3 h-3 inline text-rose-600" /> PPh (Potongan)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formPph}
                    onChange={(e) => setFormPph(e.target.value)}
                    placeholder="0"
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-center font-bold text-rose-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Deskripsi / Keterangan KBD
                </label>
                <textarea
                  required
                  rows={2}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Cth: XL (0817770299) atau BPJS Kesehatan..."
                  className="w-full border border-slate-300 rounded-lg p-2.5 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-5 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-orange-600 hover:bg-orange-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md"
                >
                  {saving ? "Menyimpan..." : "Simpan & Buat Jurnal"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL TAMBAH AKUN COA CEPAT */}
      {showQuickAcc && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
          onClick={() => setShowQuickAcc(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600"
          >
            <div className="flex justify-between items-center p-5 border-b bg-slate-50">
              <h3 className="font-bold text-slate-800">Tambah Akun CoA Baru</h3>
              <button
                type="button"
                onClick={() => setShowQuickAcc(false)}
                className="text-slate-400 hover:text-red-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleQuickAccountSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Kode Akun</label>
                <input
                  type="text"
                  required
                  value={qaCode}
                  onChange={(e) => setQaCode(e.target.value)}
                  placeholder="Misal: 706 atau 115"
                  className="w-full border border-slate-300 bg-slate-50 rounded-lg p-2.5 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Akun</label>
                <input
                  type="text"
                  required
                  value={qaName}
                  onChange={(e) => setQaName(e.target.value)}
                  placeholder="Misal: Biaya Langganan Server"
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-sm"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="qaIsHeader"
                  checked={qaIsHeader}
                  onChange={(e) => setQaIsHeader(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <label htmlFor="qaIsHeader" className="text-sm font-medium text-slate-700">
                  Jadikan Akun Induk (Header)
                </label>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Pos Saldo</label>
                  <select
                    value={qaPos}
                    onChange={(e) => setQaPos(e.target.value as "-" | "D" | "K")}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-sm"
                  >
                    <option value="-">- (Netral)</option>
                    <option value="D">D (Debit)</option>
                    <option value="K">K (Kredit)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Level Indentasi
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={qaLevel}
                    onChange={(e) => setQaLevel(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-sm text-center"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowQuickAcc(false)}
                  className="px-4 py-2 text-slate-600 font-bold text-sm hover:bg-slate-100 rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingAcc}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2"
                >
                  <Save className="w-4 h-4" /> {savingAcc ? "Menyimpan..." : "Simpan Akun"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}