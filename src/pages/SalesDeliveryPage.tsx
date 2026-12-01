// // src/pages/SalesDelivery.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { 
//   Send, Search, Truck, X, Loader2, PackageMinus 
// } from "lucide-react";

// // Tipe Data
// type Customer = { id: number; name: string; };
// type SaleItem = { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product: { name: string; unit: string; } };
// type Sale = { id: number; date: string; reference_no: string; contact: Customer; total: number; status: string; items: SaleItem[] };

// export default function SalesDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<Sale[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<Sale[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   // Modal State
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [selectedSO, setSelectedSO] = useState<Sale | null>(null);

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [delRes, soRes] = await Promise.all([
//         api.get('/sales?status=Pengiriman'), // Ambil riwayat pengiriman
//         api.get('/sales?status=Pesanan')     // Ambil SO yang siap dikirim
//       ]);
//       setDeliveries(delRes.data.data || []);
//       setPendingOrders(soRes.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectSO = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const soId = Number(e.target.value);
//     const so = pendingOrders.find(p => p.id === soId);
//     setSelectedSO(so || null);
//   };

//   const handleProcessDelivery = async () => {
//     if (!selectedSO) return;
    
//     setIsProcessing(true);
//     try {
//       await api.put(`/sales/${selectedSO.id}/deliver`);
//       alert("Barang berhasil dikirim! Stok gudang telah dikurangi secara otomatis.");
//       setIsModalOpen(false);
//       setSelectedSO(null);
//       fetchData(); 
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal memproses pengiriman barang. Pastikan stok mencukupi.");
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
//             <Truck className="text-purple-600" size={28} /> Pengiriman Penjualan
//           </h1>
//           <p className="text-slate-500 mt-1">Kirim barang ke Pelanggan dan otomatis kurangi stok gudang</p>
//         </div>
//         <button 
//           onClick={() => { setSelectedSO(null); setIsModalOpen(true); }}
//           className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Send size={18} /> Proses Pengiriman Barang
//         </button>
//       </div>

//       {/* TABEL RIWAYAT PENGIRIMAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between gap-4">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari No. Referensi atau Pelanggan..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-purple-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-16 text-center">ID</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tanggal SO</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi SO</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Pelanggan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : filteredDeliveries.length === 0 ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Belum ada barang yang dikirim.</td></tr>
//               ) : (
//                 filteredDeliveries.map((del) => (
//                   <tr key={del.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm text-center font-bold text-slate-400">#{del.id}</td>
//                     <td className="p-4 text-sm text-slate-700">{new Date(del.date).toLocaleDateString('id-ID')}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{del.reference_no || '-'}</td>
//                     <td className="p-4 text-sm font-medium text-indigo-700">{del.contact.name}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold flex items-center justify-center gap-1 w-max mx-auto">
//                         <PackageMinus size={14} /> Terkirim
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL PROSES PENGIRIMAN */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[95vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Kirim Barang Pesanan (Delivery Order)</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <div className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                
//                 <div className="bg-indigo-50/50 p-4 rounded-lg border border-indigo-100">
//                   <label className="block text-sm font-bold text-indigo-900 mb-2">Pilih Pesanan (SO) yang Akan Dikirim</label>
//                   <select 
//                     className="w-full border border-indigo-200 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500 bg-white font-medium"
//                     value={selectedSO?.id || ""} onChange={handleSelectSO}
//                   >
//                     <option value="" disabled>-- Pilih Dokumen SO yang berstatus 'Pesanan' --</option>
//                     {pendingOrders.map(so => (
//                       <option key={so.id} value={so.id}>
//                         {so.reference_no ? `[${so.reference_no}] ` : `[SO #${so.id}] `} 
//                         - {so.contact.name} (Tgl: {new Date(so.date).toLocaleDateString('id-ID')})
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {selectedSO && (
//                   <div>
//                     <h4 className="font-bold text-slate-800 mb-3 border-b pb-2">Rincian Barang yang Keluar dari Gudang</h4>
//                     <table className="w-full text-left border-collapse border border-slate-300">
//                       <thead className="bg-slate-100">
//                         <tr>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold w-12 text-center">No</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold">SKU / Nama Produk</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-center">Kuantitas</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Harga Jual</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {selectedSO.items.map((item, idx) => (
//                           <tr key={idx} className="bg-red-50/30">
//                             <td className="p-2 border border-slate-300 text-center text-sm">{idx + 1}</td>
//                             <td className="p-2 border border-slate-300 text-sm">
//                               <span className="font-mono font-bold text-slate-600 mr-2">[{item.product_sku}]</span>
//                               {item.product?.name || 'Unknown Product'}
//                             </td>
//                             <td className="p-2 border border-slate-300 text-center text-sm font-bold text-red-600">
//                               - {item.quantity} {item.product?.unit}
//                             </td>
//                             <td className="p-2 border border-slate-300 text-right text-sm">
//                               {formatRupiah(item.price)}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
                    
//                     <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-800 flex gap-2">
//                       <div className="font-bold">Info Sistem:</div>
//                       <div>
//                         Menyelesaikan proses ini akan otomatis <b>mengurangi Stok Gudang</b> Anda. Transaksi ini belum menghasilkan jurnal piutang hingga Anda menerbitkan Tagihan (Invoice).
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3 shrink-0">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors">Batal</button>
//                 <button 
//                   onClick={handleProcessDelivery} 
//                   disabled={isProcessing || !selectedSO} 
//                   className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
//                 >
//                   {isProcessing ? <Loader2 size={18} className="animate-spin" /> : <><Send size={18} /> Kirim & Kurangi Stok</>}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/SalesDeliveryPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Truck, Send, Eye, CornerDownLeft, X } from "lucide-react";

// type SaleItem = {
//   id: number;
//   product_sku: string;
//   quantity: number;
//   price: number;
//   sub_total: number;
//   product?: { name: string };
// };
// type Sale = {
//   id: number;
//   date: string;
//   reference_no: string;
//   status: string;
//   total: number;
//   notes: string;
//   contact?: { name: string };
//   items?: SaleItem[];
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesDeliveryPage() {
//   const [deliveries, setDeliveries] = useState<Sale[]>([]);
//   const [pendingOrders, setPendingOrders] = useState<Sale[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [detailSale, setDetailSale] = useState<Sale | null>(null);
//   const [showDeliverModal, setShowDeliverModal] = useState(false);
//   const [selectedSoId, setSelectedSoId] = useState("");

//   const [returnTarget, setReturnTarget] = useState<Sale | null>(null);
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
//         fetch(`${API_BASE}/sales?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/sales?status=Pesanan`, { headers: authHeaders() }),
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

//   const handleDeliver = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedSoId) return;
//     if (!window.confirm("Proses pengiriman dan potong stok otomatis?")) return;

//     const res = await fetch(`${API_BASE}/sales/${selectedSoId}/deliver`, {
//       method: "PUT",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal memproses pengiriman");
//     alert(json.message);
//     setShowDeliverModal(false);
//     setSelectedSoId("");
//     await fetchData();
//   };

//   const handleReturn = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!returnTarget || !returnReason.trim()) return;
//     if (!window.confirm("Proses retur penjualan dan buat jurnal pembalik?")) return;

//     const res = await fetch(`${API_BASE}/sales/${returnTarget.id}/return`, {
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
//             <Truck className="text-purple-600 w-7 h-7" /> Pengiriman Penjualan
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Pengiriman barang dan pencatatan otomatis Surat Jalan (SJ) &amp; HPP.
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => setShowDeliverModal(true)}
//           className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm"
//         >
//           <Send className="w-4 h-4" /> Proses Pengiriman
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[900px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 w-32 font-semibold text-slate-600 text-sm">Tanggal SO</th>
//                 <th className="p-4 w-48 font-semibold text-slate-600 text-sm">Pelanggan</th>
//                 <th className="p-4 font-semibold text-slate-600 text-sm">Catatan Rincian Pengiriman</th>
//                 <th className="p-4 w-32 text-center font-semibold text-slate-600 text-sm">Status</th>
//                 <th className="p-4 text-center font-semibold text-slate-600 text-sm">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data pengiriman...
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
//                       <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold border border-purple-200">
//                         Terkirim
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => setDetailSale(del)}
//                           title="Lihat Detail Barang"
//                           className="text-purple-600 hover:bg-purple-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setReturnTarget(del)}
//                           title="Retur Barang (Credit Note)"
//                           className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg"
//                         >
//                           <CornerDownLeft className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={5} className="p-10 text-center text-slate-500">
//                     Belum ada riwayat pengiriman.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL PROSES PENGIRIMAN */}
//       {showDeliverModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowDeliverModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-purple-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Kirim Barang ke Pelanggan</h3>
//               <button type="button" onClick={() => setShowDeliverModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleDeliver} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Pilih Dokumen Pesanan (SO)
//                 </label>
//                 <select
//                   required
//                   value={selectedSoId}
//                   onChange={(e) => setSelectedSoId(e.target.value)}
//                   className="w-full border border-purple-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">-- Pilih SO yang Akan Dikirim --</option>
//                   {pendingOrders.map((so) => (
//                     <option key={so.id} value={so.id}>
//                       [{so.reference_no || `SO #${so.id}`}] {so.contact?.name} - {formatRp(so.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowDeliverModal(false)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <Send className="w-4 h-4" /> Proses Pengiriman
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
//                 <CornerDownLeft className="w-5 h-5" /> Retur Penjualan (Credit Note)
//               </h3>
//               <button type="button" onClick={() => setReturnTarget(null)} className="text-slate-400 hover:text-rose-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleReturn} className="p-6 space-y-4">
//               <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border">
//                 Pelanggan: <b className="text-slate-800">{returnTarget.contact?.name}</b>
//               </p>
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-1">Alasan Retur</label>
//                 <textarea
//                   required
//                   rows={3}
//                   value={returnReason}
//                   onChange={(e) => setReturnReason(e.target.value)}
//                   placeholder="Cth: Barang rusak saat pengiriman..."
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
//                   Proses Retur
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
//             className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Rincian Pengiriman: {detailSale.reference_no || `#${detailSale.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailSale(null)} className="text-slate-400 hover:text-slate-700">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">Produk</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">Qty Keluar</th>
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

// src/pages/SalesDeliveryPage.tsx
import { useEffect, useState, useCallback, type FormEvent } from "react";
import { Truck, Send, Eye, CornerDownLeft, X } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

type SaleItem = {
  id: number;
  product_sku: string;
  quantity: number;
  price: number;
  sub_total: number;
  product?: { name: string };
};
type Sale = {
  id: number;
  date: string;
  reference_no: string;
  status: string;
  total: number;
  notes: string;
  contact?: { name: string };
  items?: SaleItem[];
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

export default function SalesDeliveryPage() {
  const { locale, t } = useLanguage();
  const [deliveries, setDeliveries] = useState<Sale[]>([]);
  const [pendingOrders, setPendingOrders] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);

  const [detailSale, setDetailSale] = useState<Sale | null>(null);
  const [showDeliverModal, setShowDeliverModal] = useState(false);
  const [selectedSoId, setSelectedSoId] = useState("");

  const [returnTarget, setReturnTarget] = useState<Sale | null>(null);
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
        fetch(`${API_BASE}/sales?status=Pengiriman`, { headers: authHeaders() }),
        fetch(`${API_BASE}/sales?status=Pesanan`, { headers: authHeaders() }),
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

  const handleDeliver = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSoId) return;
    if (!window.confirm(t("salesDelivery.confirmDeliver"))) return;

    const res = await fetch(`${API_BASE}/sales/${selectedSoId}/deliver`, {
      method: "PUT",
      headers: authHeaders(),
    });
    const json = await res.json();
    if (!res.ok) return alert(json.error || t("salesDelivery.errDeliver"));
    alert(json.message);
    setShowDeliverModal(false);
    setSelectedSoId("");
    await fetchData();
  };

  const handleReturn = async (e: FormEvent) => {
    e.preventDefault();
    if (!returnTarget || !returnReason.trim()) return;
    if (!window.confirm(t("salesDelivery.confirmReturn"))) return;

    const res = await fetch(`${API_BASE}/sales/${returnTarget.id}/return`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ reason: returnReason }),
    });
    const json = await res.json();
    if (!res.ok) return alert(json.error || t("salesDelivery.errReturn"));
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
            <Truck className="text-purple-600 w-7 h-7" /> {t("salesDelivery.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("salesDelivery.subtitle")}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowDeliverModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 shadow-sm"
        >
          <Send className="w-4 h-4" /> {t("salesDelivery.processBtn")}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 w-32 font-semibold text-slate-600 text-sm">{t("salesDelivery.colSoDate")}</th>
                <th className="p-4 w-48 font-semibold text-slate-600 text-sm">{t("salesDelivery.colCustomer")}</th>
                <th className="p-4 font-semibold text-slate-600 text-sm">{t("salesDelivery.colNotes")}</th>
                <th className="p-4 w-32 text-center font-semibold text-slate-600 text-sm">{t("salesDelivery.colStatus")}</th>
                <th className="p-4 text-center font-semibold text-slate-600 text-sm">{t("salesDelivery.colAction")}</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-slate-500 animate-pulse">
                    {t("salesDelivery.loading")}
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
                      {del.notes || t("salesDelivery.noNotes")}
                    </td>
                    <td className="p-4 text-center">
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold border border-purple-200">
                        {t("salesDelivery.statusDelivered")}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailSale(del)}
                          title={t("salesDelivery.viewDetail")}
                          className="text-purple-600 hover:bg-purple-50 p-2 rounded-lg"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setReturnTarget(del)}
                          title={t("salesDelivery.returnItem")}
                          className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg"
                        >
                          <CornerDownLeft className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-slate-500">
                    {t("salesDelivery.empty")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL PROSES PENGIRIMAN */}
      {showDeliverModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowDeliverModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border-t-4 border-purple-600"
          >
            <div className="flex justify-between items-center p-5 border-b bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">{t("salesDelivery.modalDeliverTitle")}</h3>
              <button type="button" onClick={() => setShowDeliverModal(false)} className="text-slate-400 hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleDeliver} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("salesDelivery.selectSoLabel")}
                </label>
                <select
                  required
                  value={selectedSoId}
                  onChange={(e) => setSelectedSoId(e.target.value)}
                  className="w-full border border-purple-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
                >
                  <option value="">{t("salesDelivery.selectSoPlaceholder")}</option>
                  {pendingOrders.map((so) => (
                    <option key={so.id} value={so.id}>
                      [{so.reference_no || `SO #${so.id}`}] {so.contact?.name} - {formatRp(so.total)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowDeliverModal(false)}
                  className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
                >
                  {t("salesOrder.cancel")}
                </button>
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
                >
                  <Send className="w-4 h-4" /> {t("salesDelivery.processBtn")}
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
                <CornerDownLeft className="w-5 h-5" /> {t("salesDelivery.modalReturnTitle")}
              </h3>
              <button type="button" onClick={() => setReturnTarget(null)} className="text-slate-400 hover:text-rose-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleReturn} className="p-6 space-y-4">
              <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border">
                {t("salesDelivery.colCustomer")}: <b className="text-slate-800">{returnTarget.contact?.name}</b>
              </p>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  {t("salesDelivery.returnReasonLabel")}
                </label>
                <textarea
                  required
                  rows={3}
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  placeholder={t("salesDelivery.returnReasonPlaceholder")}
                  className="w-full border border-slate-300 rounded-lg p-3 text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setReturnTarget(null)}
                  className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
                >
                  {t("salesOrder.cancel")}
                </button>
                <button
                  type="submit"
                  className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2.5 rounded-lg font-bold"
                >
                  {t("salesDelivery.processReturnBtn")}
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
            className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden border-t-4 border-purple-600"
          >
            <div className="flex justify-between items-center p-5 border-b bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">
                {t("salesDelivery.detailTitle")} {detailSale.reference_no || `#${detailSale.id}`}
              </h3>
              <button type="button" onClick={() => setDetailSale(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <table className="w-full text-left border-collapse border rounded-lg">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="p-3 border-b text-sm font-semibold">{t("salesOrder.colProduct")}</th>
                    <th className="p-3 border-b text-sm font-semibold text-center">{t("salesDelivery.colQtyOut")}</th>
                    <th className="p-3 border-b text-sm font-semibold text-right">{t("salesOrder.colSellPrice")}</th>
                    <th className="p-3 border-b text-sm font-semibold text-right">{t("salesOrder.colSubtotal")}</th>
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