// // src/pages/SalesInvoicePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { FileText, PlusCircle, DollarSign, Eye, CheckCircle, X } from "lucide-react";

// type Sale = {
//   id: number;
//   reference_no: string;
//   status: string;
//   total: number;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items?: { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product?: { name: string } }[];
// };
// type Bank = { id: string; code?: string; nama: string; name?: string };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesInvoicePage() {
//   const [unpaid, setUnpaid] = useState<Sale[]>([]);
//   const [paid, setPaid] = useState<Sale[]>([]);
//   const [banks, setBanks] = useState<Bank[]>([]);
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState(true);

//   const [showPayModal, setShowPayModal] = useState(false);
//   const [selectedSoId, setSelectedSoId] = useState("");
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [detailSale, setDetailSale] = useState<Sale | null>(null);

//   const authHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     try {
//       const [uRes, pRes, bRes] = await Promise.all([
//         fetch(`${API_BASE}/sales?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/sales?status=Tagihan`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/banks`, { headers: authHeaders() }),
//       ]);
//       setUnpaid((await uRes.json()).data || []);
//       setPaid((await pRes.json()).data || []);
//       setBanks((await bRes.json()).data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const openPayModal = (soId?: number) => {
//     setSelectedSoId(soId ? String(soId) : "");
//     setPaymentAccount("");
//     setShowPayModal(true);
//   };

//   const handleSubmitPayment = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId || !paymentAccount) return;
//     if (!window.confirm("Catat pelunasan dan jurnal penerimaan bank?")) return;

//     const res = await fetch(`${API_BASE}/sales/${selectedSoId}/invoice`, {
//       method: "PUT",
//       headers: authHeaders(),
//       body: JSON.stringify({ payment_account: paymentAccount }),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal memproses pembayaran");
//     alert(json.message);
//     setShowPayModal(false);
//     await fetchData();
//   };

//   const visibleUnpaid = filter === "all" || filter === "unpaid" ? unpaid : [];
//   const visiblePaid = filter === "all" || filter === "paid" ? paid : [];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <FileText className="text-rose-600 w-7 h-7" /> Invoice &amp; Penerimaan Dana
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola pelunasan piutang pelanggan dan pembukuan jurnal bank
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openPayModal()}
//           className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
//         >
//           <PlusCircle className="w-4 h-4" /> Terima Pembayaran
//         </button>
//       </div>

//       {/* FILTER TAB */}
//       <div className="flex flex-wrap items-center gap-2">
//         {(
//           [
//             { key: "all", label: "Semua", count: unpaid.length + paid.length },
//             { key: "unpaid", label: "Belum Dibayar", count: unpaid.length },
//             { key: "paid", label: "Lunas", count: paid.length },
//           ] as const
//         ).map((tab) => (
//           <button
//             key={tab.key}
//             type="button"
//             onClick={() => setFilter(tab.key)}
//             className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
//               filter === tab.key
//                 ? "bg-rose-600 text-white shadow-sm"
//                 : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//             }`}
//           >
//             {tab.label}
//             <span className="px-2 py-0.5 text-xs rounded-full bg-black/10">{tab.count}</span>
//           </button>
//         ))}
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[800px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Pelanggan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Bank Penerima</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Tagihan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data tagihan...
//                   </td>
//                 </tr>
//               ) : visibleUnpaid.length === 0 && visiblePaid.length === 0 ? (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500">
//                     Tidak ada data tagihan untuk filter ini.
//                   </td>
//                 </tr>
//               ) : (
//                 <>
//                   {visibleUnpaid.map((so) => (
//                     <tr key={`u-${so.id}`} className="border-b bg-amber-50/40 hover:bg-amber-50">
//                       <td className="p-4 font-bold text-sm">{so.reference_no || `SO #${so.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-rose-700">{so.contact?.name || "-"}</td>
//                       <td className="p-4 text-sm italic text-slate-400">Menunggu Pembayaran</td>
//                       <td className="p-4 font-black text-sm text-amber-700 text-right">{formatRp(so.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">
//                           Belum Dibayar
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() => openPayModal(so.id)}
//                             className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" /> Bayar
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailSale(so)}
//                             className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                   {visiblePaid.map((inv) => (
//                     <tr key={`p-${inv.id}`} className="border-b hover:bg-slate-50">
//                       <td className="p-4 font-bold text-sm">{inv.reference_no || `SO #${inv.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-rose-700">{inv.contact?.name || "-"}</td>
//                       <td className="p-4 font-bold text-sm text-slate-600">
//                         {inv.payment_account?.name || "Tidak Tercatat"}
//                       </td>
//                       <td className="p-4 font-black text-sm text-right">{formatRp(inv.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-full text-xs font-bold">
//                           Lunas
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(inv)}
//                           className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL TERIMA PEMBAYARAN */}
//       {showPayModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowPayModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Terima Pembayaran Invoice Penjualan</h3>
//               <button type="button" onClick={() => setShowPayModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSubmitPayment} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-2">
//                   Pilih Pengiriman Barang (Piutang Menunggak)
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => setSelectedSoId(e.target.value)}
//                   className="w-full border border-rose-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">-- Pilih Dokumen Pengiriman Barang --</option>
//                   {unpaid.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name} - {formatRp(so.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-2">
//                   Simpan Dana ke Rekening (Kas/Bank)
//                 </label>
//                 <select
//                   required
//                   value={paymentAccount}
//                   onChange={(e) => setPaymentAccount(e.target.value)}
//                   className="w-full border border-slate-300 bg-slate-50 rounded-lg p-3 font-bold text-slate-800"
//                 >
//                   <option value="">-- Pilih Rekening Penerima --</option>
//                   {banks.map((b) => (
//                     <option key={b.code || b.id} value={b.code || b.id}>
//                       [{b.code || b.id}] {b.name || b.nama}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowPayModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <CheckCircle className="w-4 h-4" /> Terima Pembayaran &amp; Jurnal
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL */}
//       {detailSale && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailSale(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl w-full max-w-3xl overflow-hidden border-t-4 border-rose-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Rincian Tagihan: {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailSale(null)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">Produk</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">Qty</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">Harga Jual</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">Subtotal</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {(detailSale.items || []).map((it) => (
//                     <tr key={it.id} className="border-b">
//                       <td className="p-3 text-sm font-medium">{it.product?.name || it.product_sku}</td>
//                       <td className="p-3 text-sm text-center font-bold">{it.quantity}</td>
//                       <td className="p-3 text-sm text-right">{formatRp(it.price)}</td>
//                       <td className="p-3 text-sm text-right font-bold">{formatRp(it.sub_total)}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/SalesInvoicePage.tsx
import { useEffect, useState, useCallback, type FormEvent } from "react";
import { FileText, PlusCircle, DollarSign, Eye, CheckCircle, X } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

type Sale = {
  id: number;
  reference_no: string;
  status: string;
  total: number;
  contact?: { name: string };
  payment_account?: { name: string };
  items?: {
    id: number;
    product_sku: string;
    quantity: number;
    price: number;
    sub_total: number;
    product?: { name: string };
  }[];
};
type Bank = { id: string; code?: string; nama: string; name?: string };

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

export default function SalesInvoicePage() {
  const { t } = useLanguage();
  const [unpaid, setUnpaid] = useState<Sale[]>([]);
  const [paid, setPaid] = useState<Sale[]>([]);
  const [banks, setBanks] = useState<Bank[]>([]);
  const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
  const [loading, setLoading] = useState(true);

  const [showPayModal, setShowPayModal] = useState(false);
  const [selectedSoId, setSelectedSoId] = useState("");
  const [paymentAccount, setPaymentAccount] = useState("");
  const [detailSale, setDetailSale] = useState<Sale | null>(null);

  const authHeaders = (): HeadersInit => {
    const token = localStorage.getItem("token");
    return {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [uRes, pRes, bRes] = await Promise.all([
        fetch(`${API_BASE}/sales?status=Pengiriman`, { headers: authHeaders() }),
        fetch(`${API_BASE}/sales?status=Tagihan`, { headers: authHeaders() }),
        fetch(`${API_BASE}/banks`, { headers: authHeaders() }),
      ]);
      setUnpaid((await uRes.json()).data || []);
      setPaid((await pRes.json()).data || []);
      setBanks((await bRes.json()).data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const openPayModal = (soId?: number) => {
    setSelectedSoId(soId ? String(soId) : "");
    setPaymentAccount("");
    setShowPayModal(true);
  };

  const handleSubmitPayment = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSoId || !paymentAccount) return;
    if (!window.confirm(t("salesInvoice.confirmPayment"))) return;

    const res = await fetch(`${API_BASE}/sales/${selectedSoId}/invoice`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ payment_account: paymentAccount }),
    });
    const json = await res.json();
    if (!res.ok) return alert(json.error || t("salesInvoice.errPayment"));
    alert(json.message);
    setShowPayModal(false);
    await fetchData();
  };

  const visibleUnpaid = filter === "all" || filter === "unpaid" ? unpaid : [];
  const visiblePaid = filter === "all" || filter === "paid" ? paid : [];

  return (
    <div className="space-y-6 pb-10 text-slate-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <FileText className="text-rose-600 w-7 h-7" /> {t("salesInvoice.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("salesInvoice.subtitle")}</p>
        </div>
        <button
          type="button"
          onClick={() => openPayModal()}
          className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
        >
          <PlusCircle className="w-4 h-4" /> {t("salesInvoice.receiveBtn")}
        </button>
      </div>

      {/* FILTER TAB */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { key: "all", label: t("salesInvoice.filterAll"), count: unpaid.length + paid.length },
            { key: "unpaid", label: t("salesInvoice.filterUnpaid"), count: unpaid.length },
            { key: "paid", label: t("salesInvoice.filterPaid"), count: paid.length },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
              filter === tab.key
                ? "bg-rose-600 text-white shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {tab.label}
            <span className="px-2 py-0.5 text-xs rounded-full bg-black/10">{tab.count}</span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 text-sm font-semibold text-slate-600">{t("salesInvoice.colRefNo")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600">{t("salesInvoice.colCustomer")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600">{t("salesInvoice.colBank")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-right">{t("salesInvoice.colTotalBill")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("salesInvoice.colStatus")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("salesInvoice.colAction")}</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-slate-500 animate-pulse">
                    {t("salesInvoice.loading")}
                  </td>
                </tr>
              ) : visibleUnpaid.length === 0 && visiblePaid.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-slate-500">
                    {t("salesInvoice.empty")}
                  </td>
                </tr>
              ) : (
                <>
                  {visibleUnpaid.map((so) => (
                    <tr key={`u-${so.id}`} className="border-b bg-amber-50/40 hover:bg-amber-50">
                      <td className="p-4 font-bold text-sm">{so.reference_no || `SO #${so.id}`}</td>
                      <td className="p-4 font-bold text-sm text-rose-700">{so.contact?.name || "-"}</td>
                      <td className="p-4 text-sm italic text-slate-400">{t("salesInvoice.waitingPayment")}</td>
                      <td className="p-4 font-black text-sm text-amber-700 text-right">{formatRp(so.total)}</td>
                      <td className="p-4 text-center">
                        <span className="px-3 py-1 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">
                          {t("salesInvoice.statusUnpaid")}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openPayModal(so.id)}
                            className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
                          >
                            <DollarSign className="w-3.5 h-3.5" /> {t("salesInvoice.payBtn")}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDetailSale(so)}
                            className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {visiblePaid.map((inv) => (
                    <tr key={`p-${inv.id}`} className="border-b hover:bg-slate-50">
                      <td className="p-4 font-bold text-sm">{inv.reference_no || `SO #${inv.id}`}</td>
                      <td className="p-4 font-bold text-sm text-rose-700">{inv.contact?.name || "-"}</td>
                      <td className="p-4 font-bold text-sm text-slate-600">
                        {inv.payment_account?.name || t("salesInvoice.notRecorded")}
                      </td>
                      <td className="p-4 font-black text-sm text-right">{formatRp(inv.total)}</td>
                      <td className="p-4 text-center">
                        <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-full text-xs font-bold">
                          {t("salesInvoice.statusPaid")}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          type="button"
                          onClick={() => setDetailSale(inv)}
                          className="text-rose-600 hover:bg-rose-50 p-2 rounded-lg"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL TERIMA PEMBAYARAN */}
      {showPayModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowPayModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-rose-600 shadow-2xl"
          >
            <div className="flex justify-between items-center p-5 border-b bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">{t("salesInvoice.modalPayTitle")}</h3>
              <button
                type="button"
                onClick={() => setShowPayModal(false)}
                className="text-slate-400 hover:text-red-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitPayment} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  {t("salesInvoice.selectDeliveryLabel")}
                </label>
                <select
                  required
                  value={selectedSoId}
                  onChange={(e) => setSelectedSoId(e.target.value)}
                  className="w-full border border-rose-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
                >
                  <option value="">{t("salesInvoice.selectDeliveryPlaceholder")}</option>
                  {unpaid.map((so) => (
                    <option key={so.id} value={so.id}>
                      [{so.reference_no || `SO #${so.id}`}] {so.contact?.name} - {formatRp(so.total)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  {t("salesInvoice.selectBankLabel")}
                </label>
                <select
                  required
                  value={paymentAccount}
                  onChange={(e) => setPaymentAccount(e.target.value)}
                  className="w-full border border-slate-300 bg-slate-50 rounded-lg p-3 font-bold text-slate-800"
                >
                  <option value="">{t("salesInvoice.selectBankPlaceholder")}</option>
                  {banks.map((b) => (
                    <option key={b.code || b.id} value={b.code || b.id}>
                      [{b.code || b.id}] {b.name || b.nama}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowPayModal(false)}
                  className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  {t("salesInvoice.cancel")}
                </button>
                <button
                  type="submit"
                  className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" /> {t("salesInvoice.submitPayBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DETAIL */}
      {detailSale && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setDetailSale(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl w-full max-w-3xl overflow-hidden border-t-4 border-rose-600 shadow-2xl"
          >
            <div className="flex justify-between items-center p-5 border-b bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">
                {t("salesInvoice.modalDetailTitle")} {detailSale.reference_no || `#${detailSale.id}`}
              </h3>
              <button
                type="button"
                onClick={() => setDetailSale(null)}
                className="text-slate-400 hover:text-red-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <table className="w-full text-left border-collapse border rounded-lg">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="p-3 border-b text-sm font-semibold">{t("salesInvoice.colProduct")}</th>
                    <th className="p-3 border-b text-sm font-semibold text-center">{t("salesInvoice.colQty")}</th>
                    <th className="p-3 border-b text-sm font-semibold text-right">{t("salesInvoice.colSellPrice")}</th>
                    <th className="p-3 border-b text-sm font-semibold text-right">{t("salesInvoice.colSubtotal")}</th>
                  </tr>
                </thead>
                <tbody>
                  {(detailSale.items || []).map((it) => (
                    <tr key={it.id} className="border-b">
                      <td className="p-3 text-sm font-medium">{it.product?.name || it.product_sku}</td>
                      <td className="p-3 text-sm text-center font-bold">{it.quantity}</td>
                      <td className="p-3 text-sm text-right">{formatRp(it.price)}</td>
                      <td className="p-3 text-sm text-right font-bold">{formatRp(it.sub_total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}