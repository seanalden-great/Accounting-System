// // src/pages/PurchaseDelivery.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { 
//   CheckSquare, Search, Truck, X, Loader2, PackageCheck 
// } from "lucide-react";

// // Tipe Data
// type Supplier = { id: number; name: string; };
// type PurchaseItem = { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product: { name: string; unit: string; } };
// type Purchase = { id: number; date: string; reference_no: string; contact: Supplier; total: number; status: string; items: PurchaseItem[] };

// export default function PurchaseDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<Purchase[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<Purchase[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   // Modal State
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [selectedPO, setSelectedPO] = useState<Purchase | null>(null);

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [delRes, poRes] = await Promise.all([
//         api.get('/purchases?status=Pengiriman'), // Ambil riwayat penerimaan
//         api.get('/purchases?status=Pesanan')     // Ambil PO yang siap diterima
//       ]);
//       setDeliveries(delRes.data.data || []);
//       setPendingOrders(poRes.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectPO = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const poId = Number(e.target.value);
//     const po = pendingOrders.find(p => p.id === poId);
//     setSelectedPO(po || null);
//   };

//   const handleProcessDelivery = async () => {
//     if (!selectedPO) return;
    
//     setIsProcessing(true);
//     try {
//       await api.put(`/purchases/${selectedPO.id}/receive`);
//       alert("Barang berhasil diterima! Stok dan HPP Produk telah di-update secara otomatis.");
//       setIsModalOpen(false);
//       setSelectedPO(null);
//       fetchData(); // Refresh data
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal memproses penerimaan barang");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const filteredDeliveries = deliveries.filter(d => 
//     d.reference_no.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     d.contact.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="space-y-6 pb-10 relative">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Truck className="text-emerald-600" size={28} /> Pengiriman Pembelian
//           </h1>
//           <p className="text-slate-500 mt-1">Terima barang dari Supplier dan otomatis update stok & HPP</p>
//         </div>
//         <button 
//           onClick={() => { setSelectedPO(null); setIsModalOpen(true); }}
//           className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <CheckSquare size={18} /> Proses Penerimaan Barang
//         </button>
//       </div>

//       {/* TABEL RIWAYAT PENERIMAAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between gap-4">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari No. Referensi atau Supplier..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-16 text-center">ID</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tanggal PO</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi PO</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Pemasok</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : filteredDeliveries.length === 0 ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Belum ada barang yang diterima.</td></tr>
//               ) : (
//                 filteredDeliveries.map((del) => (
//                   <tr key={del.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm text-center font-bold text-slate-400">#{del.id}</td>
//                     <td className="p-4 text-sm text-slate-700">{new Date(del.date).toLocaleDateString('id-ID')}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{del.reference_no || '-'}</td>
//                     <td className="p-4 text-sm font-medium text-blue-700">{del.contact.name}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold flex items-center justify-center gap-1 w-max mx-auto">
//                         <PackageCheck size={14} /> Diterima
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL PROSES PENERIMAAN BARANG */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[95vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Proses Penerimaan Barang dari PO</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <div className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                
//                 {/* Pilih PO yang pending */}
//                 <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100">
//                   <label className="block text-sm font-bold text-blue-900 mb-2">Pilih Pesanan (PO) yang Datang</label>
//                   <select 
//                     className="w-full border border-blue-200 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white font-medium"
//                     value={selectedPO?.id || ""} onChange={handleSelectPO}
//                   >
//                     <option value="" disabled>-- Pilih Dokumen PO yang berstatus 'Pesanan' --</option>
//                     {pendingOrders.map(po => (
//                       <option key={po.id} value={po.id}>
//                         {po.reference_no ? `[${po.reference_no}] ` : `[PO #${po.id}] `} 
//                         - {po.contact.name} (Tgl: {new Date(po.date).toLocaleDateString('id-ID')})
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Detail Barang yang Akan Diterima */}
//                 {selectedPO && (
//                   <div>
//                     <h4 className="font-bold text-slate-800 mb-3 border-b pb-2">Rincian Barang yang akan masuk Gudang</h4>
//                     <table className="w-full text-left border-collapse border border-slate-300">
//                       <thead className="bg-slate-100">
//                         <tr>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold w-12 text-center">No</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold">SKU / Nama Produk</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-center">Kuantitas</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Harga Beli Baru</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {selectedPO.items.map((item, idx) => (
//                           <tr key={idx} className="bg-emerald-50/30">
//                             <td className="p-2 border border-slate-300 text-center text-sm">{idx + 1}</td>
//                             <td className="p-2 border border-slate-300 text-sm">
//                               <span className="font-mono font-bold text-slate-600 mr-2">[{item.product_sku}]</span>
//                               {item.product?.name || 'Unknown Product'}
//                             </td>
//                             <td className="p-2 border border-slate-300 text-center text-sm font-bold text-emerald-700">
//                               + {item.quantity} {item.product?.unit}
//                             </td>
//                             <td className="p-2 border border-slate-300 text-right text-sm">
//                               {formatRupiah(item.price)}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
                    
//                     <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800 flex gap-2">
//                       <div className="font-bold">Info Sistem:</div>
//                       <div>
//                         Menyelesaikan proses ini akan otomatis <b>menambah Stok Gudang</b> dan <b>memperbarui HPP (Harga Pokok)</b> produk menggunakan metode rata-rata (Moving Average).
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* FOOTER ACTION */}
//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3 shrink-0">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors">Batal</button>
//                 <button 
//                   onClick={handleProcessDelivery} 
//                   disabled={isProcessing || !selectedPO} 
//                   className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
//                 >
//                   {isProcessing ? <Loader2 size={18} className="animate-spin" /> : <><CheckSquare size={18} /> Proses & Simpan ke Gudang</>}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseDeliveryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Truck, CheckSquare, Eye, CornerUpRight, X } from "lucide-react";

// type PurchaseItem = {
//   id: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string };
// };
// type Purchase = {
//   id: number;
//   date: string;
//   reference_no: string;
//   status: string;
//   total: number;
//   notes: string;
//   contact?: { name: string };
//   items?: PurchaseItem[];
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function PurchaseDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<Purchase[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<Purchase[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [detailPo, setDetailPo] = useState<Purchase | null>(null);
//   const [showReceiveModal, setShowReceiveModal] = useState(false);
//   const [selectedPoId, setSelectedPoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<Purchase | null>(null);
//   const [returnReason, setReturnReason] = useState("");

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
//       const [dRes, pRes] = await Promise.all([
//         fetch(`${API_BASE}/purchases?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/purchases?status=Pesanan`, { headers: authHeaders() }),
//       ]);
//       setDeliveries((await dRes.json()).data || []);
//       setPendingOrders((await pRes.json()).data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleReceive = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId) return;
//     if (!window.confirm("Terima barang, perbarui HPP Moving Average, dan catat Jurnal Hutang Usaha?")) return;

//     const res = await fetch(`${API_BASE}/purchases/${selectedPoId}/receive`, {
//       method: "PUT",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal memproses penerimaan");
//     alert(json.message);
//     setShowReceiveModal(false);
//     setSelectedPoId("");
//     await fetchData();
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !returnReason.trim()) return;
//     if (!window.confirm("Proses retur pembelian (Debit Note) dan keluarkan stok?")) return;

//     const res = await fetch(`${API_BASE}/purchases/${returnTarget.id}/return`, {
//       method: "POST",
//       headers: authHeaders(),
//       body: JSON.stringify({ reason: returnReason }),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal memproses retur");
//     alert(json.message);
//     setReturnTarget(null);
//     setReturnReason("");
//     await fetchData();
//   };

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Truck className="text-emerald-600 w-7 h-7" /> Penerimaan Pembelian
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Terima barang dari Pemasok, update HPP Moving Average, dan catat Jurnal Hutang Usaha
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowReceiveModal(true)}
//           className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
//         >
//           <CheckSquare className="w-4 h-4" /> Proses Penerimaan
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 w-32 font-semibold text-slate-600 text-sm">Tanggal PO</th>
//                 <th className="p-4 w-48 font-semibold text-slate-600 text-sm">Supplier</th>
//                 <th className="p-4 font-semibold text-slate-600 text-sm">Catatan Penerimaan</th>
//                 <th className="p-4 w-32 text-center font-semibold text-slate-600 text-sm">Status</th>
//                 <th className="p-4 text-center font-semibold text-slate-600 text-sm">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data penerimaan...
//                   </td>
//                 </tr>
//               ) : deliveries.length > 0 ? (
//                 deliveries.map((del) => (
//                   <tr key={del.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm font-medium text-slate-700">
//                       {new Date(del.date).toLocaleDateString("id-ID")}
//                     </td>
//                     <td className="p-4 font-bold text-sm text-slate-800">{del.contact?.name || "-"}</td>
//                     <td className="p-4 text-xs font-medium text-slate-600 whitespace-pre-wrap">
//                       {del.notes || "Tidak ada catatan"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">
//                         Diterima
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(del)}
//                           title="Lihat Detail Barang"
//                           className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           title="Retur Barang ke Supplier (Debit Note)"
//                           className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg"
//                         >
//                           <CornerUpRight className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500">
//                     Belum ada riwayat penerimaan barang.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL TERIMA BARANG */}
//       {showReceiveModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowReceiveModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Terima Barang dari PO</h3>
//               <button type="button" onClick={() => setShowReceiveModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReceive} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">
//                   Dokumen Pesanan (PO)
//                 </label>
//                 <select
//                   required
//                   value={selectedPoId}
//                   onChange={(e) => setSelectedPoId(e.target.value)}
//                   className="w-full border border-emerald-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">-- Pilih PO yang Diterima --</option>
//                   {pendingOrders.map((po) => (
//                     <option key={po.id} value={po.id}>
//                       [{po.reference_no || `PO #${po.id}`}] {po.contact?.name} - {formatRp(po.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-900">
//                 <b>Info Sistem:</b> Menyimpan form ini akan menambah stok, merevisi HPP (Moving Average), dan membuat Jurnal Hutang Usaha otomatis.
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowReceiveModal(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <CheckSquare className="w-4 h-4" /> Simpan ke Gudang
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL RETUR */}
//       {returnTarget && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setReturnTarget(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-rose-50">
//               <h3 className="text-lg font-bold text-rose-800 flex items-center gap-2">
//                 <CornerUpRight className="w-5 h-5" /> Retur Pembelian (Debit Note)
//               </h3>
//               <button type="button" onClick={() => setReturnTarget(null)} className="text-slate-400 hover:text-rose-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border">
//                 Supplier: <b className="text-slate-800">{returnTarget.contact?.name}</b>
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">Alasan Retur / Komplain</label>
//                 <textarea
//                   required
//                   rows={3}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder="Cth: Barang cacat pabrik, kadaluwarsa..."
//                   className="w-full border border-slate-300 rounded-lg p-3 text-sm"
//                 />
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setReturnTarget(null)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold"
//                 >
//                   Keluarkan &amp; Retur
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL DETAIL */}
//       {detailPo && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setDetailPo(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-emerald-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Rincian Penerimaan: {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailPo(null)} className="text-slate-400 hover:text-slate-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">Produk</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">Qty Diterima</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">Harga Beli</th>
//                     <th className="p-3 border-b text-sm font-semibold text-right">Subtotal</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {(detailPo.items || []).map((it) => (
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

// src/pages/PurchaseDeliveryPage.tsx
import { useEffect, useState, useCallback, type FormEvent } from "react";
import { Truck, CheckSquare, Eye, CornerUpRight, X } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

type PurchaseItem = {
  id: number;
  product_sku: string;
  quantity: number;
  price: number;
  sub_total: number;
  product?: { name: string };
};
type Purchase = {
  id: number;
  date: string;
  reference_no: string;
  status: string;
  total: number;
  notes: string;
  contact?: { name: string };
  items?: PurchaseItem[];
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

export default function PurchaseDeliveryPage() {
  const { locale, t } = useLanguage();
  const [deliveries, setDeliveries] = useState<Purchase[]>([]);
  const [pendingOrders, setPendingOrders] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);

  const [detailPo, setDetailPo] = useState<Purchase | null>(null);
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [selectedPoId, setSelectedPoId] = useState("");

  const [returnTarget, setReturnTarget] = useState<Purchase | null>(null);
  const [returnReason, setReturnReason] = useState("");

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
      const [dRes, pRes] = await Promise.all([
        fetch(`${API_BASE}/purchases?status=Pengiriman`, { headers: authHeaders() }),
        fetch(`${API_BASE}/purchases?status=Pesanan`, { headers: authHeaders() }),
      ]);
      setDeliveries((await dRes.json()).data || []);
      setPendingOrders((await pRes.json()).data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleReceive = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedPoId) return;
    if (!window.confirm(t("purchaseDelivery.confirmReceive"))) return;

    const res = await fetch(`${API_BASE}/purchases/${selectedPoId}/receive`, {
      method: "PUT",
      headers: authHeaders(),
    });
    const json = await res.json();
    if (!res.ok) return alert(json.error || t("purchaseDelivery.errReceive"));
    alert(json.message);
    setShowReceiveModal(false);
    setSelectedPoId("");
    await fetchData();
  };

  const handleReturn = async (e: FormEvent) => {
    e.preventDefault();
    if (!returnTarget || !returnReason.trim()) return;
    if (!window.confirm(t("purchaseDelivery.confirmReturn"))) return;

    const res = await fetch(`${API_BASE}/purchases/${returnTarget.id}/return`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ reason: returnReason }),
    });
    const json = await res.json();
    if (!res.ok) return alert(json.error || t("purchaseDelivery.errReturn"));
    alert(json.message);
    setReturnTarget(null);
    setReturnReason("");
    await fetchData();
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <Truck className="text-emerald-600 w-7 h-7" /> {t("purchaseDelivery.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("purchaseDelivery.subtitle")}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowReceiveModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
        >
          <CheckSquare className="w-4 h-4" /> {t("purchaseDelivery.processBtn")}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 w-32 font-semibold text-slate-600 text-sm">{t("purchaseDelivery.colPoDate")}</th>
                <th className="p-4 w-48 font-semibold text-slate-600 text-sm">{t("purchaseDelivery.colSupplier")}</th>
                <th className="p-4 font-semibold text-slate-600 text-sm">{t("purchaseDelivery.colNotes")}</th>
                <th className="p-4 w-32 text-center font-semibold text-slate-600 text-sm">{t("purchaseDelivery.colStatus")}</th>
                <th className="p-4 text-center font-semibold text-slate-600 text-sm">{t("purchaseDelivery.colAction")}</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-slate-500 animate-pulse">
                    {t("purchaseDelivery.loading")}
                  </td>
                </tr>
              ) : deliveries.length > 0 ? (
                deliveries.map((del) => (
                  <tr key={del.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 text-sm font-medium text-slate-700">
                      {new Date(del.date).toLocaleDateString(locale === "id" ? "id-ID" : "en-GB")}
                    </td>
                    <td className="p-4 font-bold text-sm text-slate-800">{del.contact?.name || "-"}</td>
                    <td className="p-4 text-xs font-medium text-slate-600 whitespace-pre-wrap">
                      {del.notes || t("purchaseDelivery.noNotes")}
                    </td>
                    <td className="p-4 text-center">
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">
                        {t("purchaseDelivery.statusReceived")}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailPo(del)}
                          title={t("purchaseDelivery.viewDetail")}
                          className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setReturnTarget(del)}
                          title={t("purchaseDelivery.returnItem")}
                          className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg"
                        >
                          <CornerUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-slate-500">
                    {t("purchaseDelivery.empty")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL TERIMA BARANG */}
      {showReceiveModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowReceiveModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-emerald-600"
          >
            <div className="flex justify-between items-center p-5 border-b bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">{t("purchaseDelivery.modalReceiveTitle")}</h3>
              <button type="button" onClick={() => setShowReceiveModal(false)} className="text-slate-400 hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleReceive} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  {t("purchaseDelivery.selectPoLabel")}
                </label>
                <select
                  required
                  value={selectedPoId}
                  onChange={(e) => setSelectedPoId(e.target.value)}
                  className="w-full border border-emerald-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
                >
                  <option value="">{t("purchaseDelivery.selectPoPlaceholder")}</option>
                  {pendingOrders.map((po) => (
                    <option key={po.id} value={po.id}>
                      [{po.reference_no || `PO #${po.id}`}] {po.contact?.name} - {formatRp(po.total)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-900">
                <b>{t("purchaseDelivery.systemInfoTitle")}</b> {t("purchaseDelivery.systemInfoDesc")}
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowReceiveModal(false)}
                  className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
                >
                  {t("purchaseOrder.cancel")}
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
                >
                  <CheckSquare className="w-4 h-4" /> {t("purchaseDelivery.saveToWarehouse")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL RETUR */}
      {returnTarget && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setReturnTarget(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-rose-600"
          >
            <div className="flex justify-between items-center p-5 border-b bg-rose-50">
              <h3 className="text-lg font-bold text-rose-800 flex items-center gap-2">
                <CornerUpRight className="w-5 h-5" /> {t("purchaseDelivery.modalReturnTitle")}
              </h3>
              <button type="button" onClick={() => setReturnTarget(null)} className="text-slate-400 hover:text-rose-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleReturn} className="p-6 space-y-4">
              <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border">
                {t("purchaseDelivery.colSupplier")}: <b className="text-slate-800">{returnTarget.contact?.name}</b>
              </p>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  {t("purchaseDelivery.returnReasonLabel")}
                </label>
                <textarea
                  required
                  rows={3}
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  placeholder={t("purchaseDelivery.returnReasonPlaceholder")}
                  className="w-full border border-slate-300 rounded-lg p-3 text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setReturnTarget(null)}
                  className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
                >
                  {t("purchaseOrder.cancel")}
                </button>
                <button
                  type="submit"
                  className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold"
                >
                  {t("purchaseDelivery.processReturnBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DETAIL */}
      {detailPo && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setDetailPo(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-emerald-600"
          >
            <div className="flex justify-between items-center p-5 border-b bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">
                {t("purchaseDelivery.detailTitle")} {detailPo.reference_no || `#${detailPo.id}`}
              </h3>
              <button type="button" onClick={() => setDetailPo(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <table className="w-full text-left border-collapse border rounded-lg">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="p-3 border-b text-sm font-semibold">{t("purchaseOrder.colProduct")}</th>
                    <th className="p-3 border-b text-sm font-semibold text-center">{t("purchaseDelivery.colQtyReceived")}</th>
                    <th className="p-3 border-b text-sm font-semibold text-right">{t("purchaseOrder.colBuyPrice")}</th>
                    <th className="p-3 border-b text-sm font-semibold text-right">{t("purchaseOrder.colSubtotal")}</th>
                  </tr>
                </thead>
                <tbody>
                  {(detailPo.items || []).map((it) => (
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