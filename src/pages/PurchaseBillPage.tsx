// // src/pages/PurchaseBill.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { 
//   FileText, Search, PlusCircle, X, Loader2, CheckCircle2 
// } from "lucide-react";

// type Supplier = { id: number; name: string; };
// type PurchaseItem = { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product: { name: string; unit: string; } };
// type Purchase = { id: number; date: string; due_date: string; reference_no: string; contact: Supplier; total: number; status: string; items: PurchaseItem[] };

// export default function PurchaseBillPage() {
//   const [bills, setBills] = useState<Purchase[]>([]);
//   const [readyDeliveries, setReadyDeliveries] = useState<Purchase[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   // Modal State
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [selectedDelivery, setSelectedDelivery] = useState<Purchase | null>(null);
//   const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [billRes, delRes] = await Promise.all([
//         api.get('/purchases?status=Tagihan'),     // Ambil data yang sudah jadi Tagihan
//         api.get('/purchases?status=Pengiriman')   // Ambil data yang siap ditagih (status Pengiriman)
//       ]);
//       setBills(billRes.data.data || []);
//       setReadyDeliveries(delRes.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data tagihan:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectDelivery = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const id = Number(e.target.value);
//     const found = readyDeliveries.find(d => d.id === id);
//     setSelectedDelivery(found || null);
//   };

//   const handleCreateBill = async () => {
//     if (!selectedDelivery) return;

//     setIsProcessing(true);
//     try {
//       await api.put(`/purchases/${selectedDelivery.id}/bill`, { due_date: dueDate });
//       alert("Tagihan Pembelian berhasil dibuat dan Jurnal Akuntansi tercatat otomatis!");
//       setIsModalOpen(false);
//       setSelectedDelivery(null);
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal membuat tagihan");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const filteredBills = bills.filter(b => 
//     b.reference_no.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     b.contact.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="space-y-6 pb-10 relative">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <FileText className="text-blue-600" size={28} /> Tagihan Pembelian (Bills)
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola tagihan utang dari supplier dan jurnal akuntansi otomatis</p>
//         </div>
//         <button 
//           onClick={() => { setSelectedDelivery(null); setIsModalOpen(true); }}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <PlusCircle size={18} /> Buat Tagihan Baru
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between gap-4">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari No. Referensi atau Supplier..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Supplier</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tgl Tagihan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Jatuh Tempo</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Tagihan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={6} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : filteredBills.length === 0 ? (
//                 <tr><td colSpan={6} className="p-8 text-center text-slate-500">Belum ada tagihan pembelian.</td></tr>
//               ) : (
//                 filteredBills.map((bill) => (
//                   <tr key={bill.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm font-bold text-slate-800">{bill.reference_no || `PO #${bill.id}`}</td>
//                     <td className="p-4 text-sm font-medium text-blue-700">{bill.contact.name}</td>
//                     <td className="p-4 text-sm text-slate-600">{new Date(bill.date).toLocaleDateString('id-ID')}</td>
//                     <td className="p-4 text-sm text-red-600 font-medium">{new Date(bill.due_date).toLocaleDateString('id-ID')}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">{formatRupiah(bill.total)}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold flex items-center justify-center gap-1 w-max mx-auto">
//                         <CheckCircle2 size={14} /> Tagihan Aktif
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL BUAT TAGIHAN */}
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[95vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Terbitkan Tagihan Pembelian (Bill)</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <div className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
//                   <div className="md:col-span-2">
//                     <label className="block text-sm font-bold text-slate-700 mb-2">Pilih Penerimaan Barang (Status: Pengiriman)</label>
//                     <select 
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
//                       value={selectedDelivery?.id || ""} onChange={handleSelectDelivery}
//                     >
//                       <option value="" disabled>-- Pilih Dokumen Pengiriman Barang --</option>
//                       {readyDeliveries.map(d => (
//                         <option key={d.id} value={d.id}>
//                           {d.reference_no ? `[${d.reference_no}]` : `[PO #${d.id}]`} - {d.contact.name} (Total: {formatRupiah(d.total)})
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal Jatuh Tempo</label>
//                     <input type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                       value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
//                   </div>
//                 </div>

//                 {selectedDelivery && (
//                   <div>
//                     <h4 className="font-bold text-slate-800 mb-3 border-b pb-2">Rincian Tagihan Barang</h4>
//                     <table className="w-full text-left border-collapse border border-slate-300">
//                       <thead className="bg-slate-100">
//                         <tr>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold w-12 text-center">No</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold">Nama Produk</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-center">Qty</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Harga Satuan</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Subtotal</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {selectedDelivery.items.map((item, idx) => (
//                           <tr key={idx}>
//                             <td className="p-2 border border-slate-300 text-center text-sm">{idx + 1}</td>
//                             <td className="p-2 border border-slate-300 text-sm">{item.product?.name}</td>
//                             <td className="p-2 border border-slate-300 text-center text-sm">{item.quantity} {item.product?.unit}</td>
//                             <td className="p-2 border border-slate-300 text-right text-sm">{formatRupiah(item.price)}</td>
//                             <td className="p-2 border border-slate-300 text-right text-sm font-bold">{formatRupiah(item.sub_total)}</td>
//                           </tr>
//                         ))}
//                       </tbody>
//                       <tfoot className="bg-slate-50 font-bold">
//                         <tr>
//                           <td colSpan={4} className="p-3 border border-slate-300 text-right">TOTAL UTANG:</td>
//                           <td className="p-3 border border-slate-300 text-right text-blue-700 text-lg">{formatRupiah(selectedDelivery.total)}</td>
//                         </tr>
//                       </tfoot>
//                     </table>
//                   </div>
//                 )}
//               </div>

//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3 shrink-0">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors">Batal</button>
//                 <button 
//                   onClick={handleCreateBill} 
//                   disabled={isProcessing || !selectedDelivery} 
//                   className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
//                 >
//                   {isProcessing ? <Loader2 size={18} className="animate-spin" /> : "Terbitkan Tagihan & Jurnal"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/PurchaseBill.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { 
//   FileText, Search, PlusCircle, X, Loader2, CheckCircle2 
// } from "lucide-react";

// type Supplier = { id: number; name: string; };
// type PurchaseItem = { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product: { name: string; unit: string; } };
// type Purchase = { id: number; date: string; due_date: string; reference_no: string; contact: Supplier; total: number; status: string; items: PurchaseItem[]; payment_account?: { name: string; }; };
// type Bank = { id: string; nama: string; };

// export default function PurchaseBillPage() {
//   const [bills, setBills] = useState<Purchase[]>([]);
//   const [readyDeliveries, setReadyDeliveries] = useState<Purchase[]>([]);
//   const [banks, setBanks] = useState<Bank[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   // Modal State
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [selectedDelivery, setSelectedDelivery] = useState<Purchase | null>(null);
//   const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
//   const [paymentAccount, setPaymentAccount] = useState("");

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [billRes, delRes, bankRes] = await Promise.all([
//         api.get('/purchases?status=Tagihan'),     
//         api.get('/purchases?status=Pengiriman'),   
//         api.get('/banks') // Tarik data rekening bank
//       ]);
//       setBills(billRes.data.data || []);
//       setReadyDeliveries(delRes.data.data || []);
//       setBanks(bankRes.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data tagihan:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const handleSelectDelivery = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const id = Number(e.target.value);
//     const found = readyDeliveries.find(d => d.id === id);
//     setSelectedDelivery(found || null);
//   };

//   const handleCreateBill = async () => {
//     if (!selectedDelivery) return;
//     if (!paymentAccount) {
//       alert("Harap pilih Akun Bank Pembayaran!");
//       return;
//     }

//     setIsProcessing(true);
//     try {
//       await api.put(`/purchases/${selectedDelivery.id}/bill`, { 
//         due_date: dueDate,
//         payment_account: paymentAccount 
//       });
//       alert("Tagihan berhasil diproses! Dana telah dipotong dari rekening Bank terpilih.");
//       setIsModalOpen(false);
//       setSelectedDelivery(null);
//       setPaymentAccount("");
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal membuat tagihan");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const filteredBills = bills.filter(b => 
//     b.reference_no.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     b.contact.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="space-y-6 pb-10 relative">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <FileText className="text-blue-600" size={28} /> Tagihan & Pembayaran
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola tagihan supplier dan potong saldo bank otomatis</p>
//         </div>
//         <button 
//           onClick={() => { setSelectedDelivery(null); setPaymentAccount(""); setIsModalOpen(true); }}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <PlusCircle size={18} /> Proses Pembayaran Tagihan
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between gap-4">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari No. Referensi atau Supplier..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Supplier</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tgl Lunas</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Bank Pembayar</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Dibayar</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//               ) : filteredBills.length === 0 ? (
//                 <tr><td colSpan={5} className="p-8 text-center text-slate-500">Belum ada riwayat tagihan terbayar.</td></tr>
//               ) : (
//                 filteredBills.map((bill) => (
//                   <tr key={bill.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
//                     <td className="p-4 text-sm font-bold text-slate-800">{bill.reference_no || `PO #${bill.id}`}</td>
//                     <td className="p-4 text-sm font-medium text-blue-700">{bill.contact.name}</td>
//                     <td className="p-4 text-sm text-slate-600">{new Date(bill.due_date).toLocaleDateString('id-ID')}</td>
//                     {/* TAMBAHKAN DATA BANK INI */}
//                     <td className="p-4 text-sm font-bold text-slate-700">
//                       {bill.payment_account ? bill.payment_account.name : <span className="text-slate-400 italic">Tidak Tercatat</span>}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800 text-right">{formatRupiah(bill.total)}</td>
//                     <td className="p-4 text-center">
//                       <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center justify-center gap-1 w-max mx-auto">
//                         <CheckCircle2 size={14} /> Lunas
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[95vh]">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Proses Pembayaran Tagihan</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <div className="flex flex-col flex-1 overflow-hidden">
//               <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                
//                 <div className="bg-blue-50 p-5 rounded-lg border border-blue-100 space-y-4">
//                   <div>
//                     <label className="block text-sm font-bold text-slate-700 mb-2">Pilih Penerimaan Barang (Belum Lunas)</label>
//                     <select 
//                       className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
//                       value={selectedDelivery?.id || ""} onChange={handleSelectDelivery}
//                     >
//                       <option value="" disabled>-- Pilih Dokumen Pengiriman Barang --</option>
//                       {readyDeliveries.map(d => (
//                         <option key={d.id} value={d.id}>
//                           {d.reference_no ? `[${d.reference_no}]` : `[PO #${d.id}]`} - {d.contact.name} (Tagihan: {formatRupiah(d.total)})
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-bold text-slate-700 mb-2">Bayar Dari Rekening (Kas/Bank)</label>
//                       <select 
//                         required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
//                         value={paymentAccount} onChange={(e) => setPaymentAccount(e.target.value)}
//                       >
//                         <option value="" disabled>-- Pilih Sumber Dana --</option>
//                         {banks.map(b => (
//                           <option key={b.id} value={b.id}>[{b.id}] {b.nama}</option>
//                         ))}
//                       </select>
//                     </div>
//                     <div>
//                       <label className="block text-sm font-semibold text-slate-700 mb-2">Tanggal Pembayaran</label>
//                       <input type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                         value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
//                     </div>
//                   </div>
//                 </div>

//                 {selectedDelivery && (
//                   <div>
//                     <h4 className="font-bold text-slate-800 mb-3 border-b pb-2">Rincian Tagihan Barang</h4>
//                     <table className="w-full text-left border-collapse border border-slate-300">
//                       <thead className="bg-slate-100">
//                         <tr>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold w-12 text-center">No</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold">Nama Produk</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-center">Qty</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Harga Satuan</th>
//                           <th className="p-2 border border-slate-300 text-sm font-semibold text-right">Subtotal</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {selectedDelivery.items.map((item, idx) => (
//                           <tr key={idx}>
//                             <td className="p-2 border border-slate-300 text-center text-sm">{idx + 1}</td>
//                             <td className="p-2 border border-slate-300 text-sm">{item.product?.name}</td>
//                             <td className="p-2 border border-slate-300 text-center text-sm">{item.quantity} {item.product?.unit}</td>
//                             <td className="p-2 border border-slate-300 text-right text-sm">{formatRupiah(item.price)}</td>
//                             <td className="p-2 border border-slate-300 text-right text-sm font-bold">{formatRupiah(item.sub_total)}</td>
//                           </tr>
//                         ))}
//                       </tbody>
//                       <tfoot className="bg-slate-50 font-bold">
//                         <tr>
//                           <td colSpan={4} className="p-3 border border-slate-300 text-right">TOTAL DIBAYAR:</td>
//                           <td className="p-3 border border-slate-300 text-right text-blue-700 text-lg">{formatRupiah(selectedDelivery.total)}</td>
//                         </tr>
//                       </tfoot>
//                     </table>
//                   </div>
//                 )}
//               </div>

//               <div className="p-5 border-t border-slate-200 bg-slate-50 flex justify-end gap-3 shrink-0">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-bold transition-colors">Batal</button>
//                 <button 
//                   onClick={handleCreateBill} 
//                   disabled={isProcessing || !selectedDelivery || !paymentAccount} 
//                   className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
//                 >
//                   {isProcessing ? <Loader2 size={18} className="animate-spin" /> : "Bayar Tagihan Sekarang"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/PurchaseBillPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { FileText, PlusCircle, DollarSign, Eye, CheckCircle, X } from "lucide-react";

// type Purchase = {
//   id: number;
//   reference_no: string;
//   due_date: string;
//   status: string;
//   total: number;
//   contact?: { name: string };
//   payment_account?: { name: string };
//   items?: { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product?: { name: string } }[];
// };
// type Bank = { id: string; code?: string; nama: string; name?: string };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function PurchaseBillPage() {
//   const [unpaid, setUnpaid] = useState<Purchase[]>([]);
//   const [paid, setPaid] = useState<Purchase[]>([]);
//   const [banks, setBanks] = useState<Bank[]>([]);
//   const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
//   const [loading, setLoading] = useState(true);

//   const [showBillModal, setShowBillModal] = useState(false);
//   const [selectedPoId, setSelectedPoId] = useState("");
//   const [paymentAccount, setPaymentAccount] = useState("");
//   const [dueDate, setDueDate] = useState(() => new Date().toISOString().split("T")[0]);
//   const [detailPo, setDetailPo] = useState<Purchase | null>(null);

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
//         fetch(`${API_BASE}/purchases?status=Pengiriman`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/purchases?status=Tagihan`, { headers: authHeaders() }),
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

//   const openBillModal = (poId?: number) => {
//     setSelectedPoId(poId ? String(poId) : "");
//     setPaymentAccount("");
//     setDueDate(new Date().toISOString().split("T")[0]);
//     setShowBillModal(true);
//   };

//   const handleSubmitBill = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!selectedPoId || !paymentAccount) return;
//     if (!window.confirm("Catat pelunasan hutang dan potong saldo bank?")) return;

//     const res = await fetch(`${API_BASE}/purchases/${selectedPoId}/bill`, {
//       method: "PUT",
//       headers: authHeaders(),
//       body: JSON.stringify({ payment_account: paymentAccount, due_date: dueDate }),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal memproses pembayaran");
//     alert(json.message);
//     setShowBillModal(false);
//     await fetchData();
//   };

//   const visibleUnpaid = filter === "all" || filter === "unpaid" ? unpaid : [];
//   const visiblePaid = filter === "all" || filter === "paid" ? paid : [];

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <FileText className="text-blue-600 w-7 h-7" /> Tagihan &amp; Pembayaran (Bill)
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola tagihan dari Pemasok dan potong saldo bank otomatis
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => openBillModal()}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
//         >
//           <PlusCircle className="w-4 h-4" /> Proses Pembayaran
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
//                 ? "bg-blue-600 text-white shadow-sm"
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
//                 <th className="p-4 text-sm font-semibold text-slate-600">Supplier</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Tgl Lunas / Tempo</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Bank Pembayar</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Total Tagihan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data tagihan...
//                   </td>
//                 </tr>
//               ) : visibleUnpaid.length === 0 && visiblePaid.length === 0 ? (
//                 <tr>
//                   <td colSpan={7} className="p-10 text-center text-slate-500">
//                     Tidak ada data tagihan untuk filter ini.
//                   </td>
//                 </tr>
//               ) : (
//                 <>
//                   {visibleUnpaid.map((po) => (
//                     <tr key={`u-${po.id}`} className="border-b bg-amber-50/40 hover:bg-amber-50">
//                       <td className="p-4 font-bold text-sm">{po.reference_no || `PO #${po.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-blue-700">{po.contact?.name || "-"}</td>
//                       <td className="p-4 text-sm italic text-slate-400">
//                         {po.due_date ? new Date(po.due_date).toLocaleDateString("id-ID") : "-"}
//                       </td>
//                       <td className="p-4 text-sm italic text-slate-400">Menunggu Pembayaran</td>
//                       <td className="p-4 font-black text-sm text-amber-700 text-right">{formatRp(po.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">
//                           Belum Dibayar
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-1.5">
//                           <button
//                             type="button"
//                             onClick={() => openBillModal(po.id)}
//                             className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
//                           >
//                             <DollarSign className="w-3.5 h-3.5" /> Bayar
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => setDetailPo(po)}
//                             className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                   {visiblePaid.map((bill) => (
//                     <tr key={`p-${bill.id}`} className="border-b hover:bg-slate-50">
//                       <td className="p-4 font-bold text-sm">{bill.reference_no || `PO #${bill.id}`}</td>
//                       <td className="p-4 font-bold text-sm text-blue-700">{bill.contact?.name || "-"}</td>
//                       <td className="p-4 text-sm font-medium text-slate-700">
//                         {bill.due_date ? new Date(bill.due_date).toLocaleDateString("id-ID") : "-"}
//                       </td>
//                       <td className="p-4 font-bold text-sm text-slate-600">
//                         {bill.payment_account?.name || "Tidak Tercatat"}
//                       </td>
//                       <td className="p-4 font-black text-sm text-right">{formatRp(bill.total)}</td>
//                       <td className="p-4 text-center">
//                         <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-full text-xs font-bold">
//                           Lunas
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <button
//                           type="button"
//                           onClick={() => setDetailPo(bill)}
//                           className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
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

//       {/* MODAL BAYAR TAGIHAN */}
//       {showBillModal && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setShowBillModal(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Proses Pembayaran Tagihan</h3>
//               <button type="button" onClick={() => setShowBillModal(false)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSubmitBill} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-bold text-slate-700 mb-2">
//                   Pilih Penerimaan Barang (Hutang Belum Lunas)
//                 </label>
//                 <select
//                   required
//                   value={selectedPoId}
//                   onChange={(e) => setSelectedPoId(e.target.value)}
//                   className="w-full border border-blue-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
//                 >
//                   <option value="">-- Pilih Dokumen Penerimaan Barang --</option>
//                   {unpaid.map((po) => (
//                     <option key={po.id} value={po.id}>
//                       [{po.reference_no || `PO #${po.id}`}] {po.contact?.name} - {formatRp(po.total)}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-2">
//                     Bayar Dari Rekening
//                   </label>
//                   <select
//                     required
//                     value={paymentAccount}
//                     onChange={(e) => setPaymentAccount(e.target.value)}
//                     className="w-full border border-slate-300 bg-slate-50 rounded-lg p-3 font-bold text-slate-800"
//                   >
//                     <option value="">-- Pilih Sumber Dana --</option>
//                     {banks.map((b) => (
//                       <option key={b.code || b.id} value={b.code || b.id}>
//                         [{b.code || b.id}] {b.name || b.nama}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-2">
//                     Tanggal Lunas
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={dueDate}
//                     onChange={(e) => setDueDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white rounded-lg p-3 font-medium text-slate-800"
//                   />
//                 </div>
//               </div>
//               <div className="flex justify-end gap-3 pt-4 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setShowBillModal(false)}
//                   className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
//                 >
//                   <CheckCircle className="w-4 h-4" /> Bayar Tagihan Sekarang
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
//             className="bg-white rounded-xl w-full max-w-3xl overflow-hidden border-t-4 border-blue-600 shadow-2xl"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Rincian Tagihan: {detailPo.reference_no || `#${detailPo.id}`}
//               </h3>
//               <button type="button" onClick={() => setDetailPo(null)} className="text-slate-400 hover:text-red-500">
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <div className="p-6">
//               <table className="w-full text-left border-collapse border rounded-lg">
//                 <thead className="bg-slate-100 text-slate-700">
//                   <tr>
//                     <th className="p-3 border-b text-sm font-semibold">Produk</th>
//                     <th className="p-3 border-b text-sm font-semibold text-center">Qty</th>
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

// src/pages/PurchaseBillPage.tsx
import { useEffect, useState, useCallback, type FormEvent } from "react";
import { FileText, PlusCircle, DollarSign, Eye, CheckCircle, X } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

type Purchase = {
  id: number;
  reference_no: string;
  due_date: string;
  status: string;
  total: number;
  contact?: { name: string };
  payment_account?: { name: string };
  items?: { id: number; product_sku: string; quantity: number; price: number; sub_total: number; product?: { name: string } }[];
};
type Bank = { id: string; code?: string; nama: string; name?: string };

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

export default function PurchaseBillPage() {
  const { locale, t } = useLanguage();
  const [unpaid, setUnpaid] = useState<Purchase[]>([]);
  const [paid, setPaid] = useState<Purchase[]>([]);
  const [banks, setBanks] = useState<Bank[]>([]);
  const [filter, setFilter] = useState<"all" | "unpaid" | "paid">("all");
  const [loading, setLoading] = useState(true);

  const [showBillModal, setShowBillModal] = useState(false);
  const [selectedPoId, setSelectedPoId] = useState("");
  const [paymentAccount, setPaymentAccount] = useState("");
  const [dueDate, setDueDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [detailPo, setDetailPo] = useState<Purchase | null>(null);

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
        fetch(`${API_BASE}/purchases?status=Pengiriman`, { headers: authHeaders() }),
        fetch(`${API_BASE}/purchases?status=Tagihan`, { headers: authHeaders() }),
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

  const openBillModal = (poId?: number) => {
    setSelectedPoId(poId ? String(poId) : "");
    setPaymentAccount("");
    setDueDate(new Date().toISOString().split("T")[0]);
    setShowBillModal(true);
  };

  const handleSubmitBill = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedPoId || !paymentAccount) return;
    if (!window.confirm(t("purchaseBill.confirmPayment"))) return;

    const res = await fetch(`${API_BASE}/purchases/${selectedPoId}/bill`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ payment_account: paymentAccount, due_date: dueDate }),
    });
    const json = await res.json();
    if (!res.ok) return alert(json.error || t("purchaseBill.errPayment"));
    alert(json.message);
    setShowBillModal(false);
    await fetchData();
  };

  const visibleUnpaid = filter === "all" || filter === "unpaid" ? unpaid : [];
  const visiblePaid = filter === "all" || filter === "paid" ? paid : [];

  return (
    <div className="space-y-6 pb-10 text-slate-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <FileText className="text-blue-600 w-7 h-7" /> {t("purchaseBill.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("purchaseBill.subtitle")}</p>
        </div>
        <button
          type="button"
          onClick={() => openBillModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-sm"
        >
          <PlusCircle className="w-4 h-4" /> {t("purchaseBill.processBtn")}
        </button>
      </div>

      {/* FILTER TAB */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { key: "all", label: t("purchaseBill.filterAll"), count: unpaid.length + paid.length },
            { key: "unpaid", label: t("purchaseBill.filterUnpaid"), count: unpaid.length },
            { key: "paid", label: t("purchaseBill.filterPaid"), count: paid.length },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${
              filter === tab.key
                ? "bg-blue-600 text-white shadow-sm"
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
                <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseBill.colRefNo")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseBill.colSupplier")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseBill.colPaidDueDate")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600">{t("purchaseBill.colBank")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-right">{t("purchaseBill.colTotalBill")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("purchaseBill.colStatus")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("purchaseBill.colAction")}</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-10 text-center text-slate-500 animate-pulse">
                    {t("purchaseBill.loading")}
                  </td>
                </tr>
              ) : visibleUnpaid.length === 0 && visiblePaid.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-10 text-center text-slate-500">
                    {t("purchaseBill.empty")}
                  </td>
                </tr>
              ) : (
                <>
                  {visibleUnpaid.map((po) => (
                    <tr key={`u-${po.id}`} className="border-b bg-amber-50/40 hover:bg-amber-50">
                      <td className="p-4 font-bold text-sm">{po.reference_no || `PO #${po.id}`}</td>
                      <td className="p-4 font-bold text-sm text-blue-700">{po.contact?.name || "-"}</td>
                      <td className="p-4 text-sm italic text-slate-400">
                        {po.due_date ? new Date(po.due_date).toLocaleDateString(locale === "id" ? "id-ID" : "en-GB") : "-"}
                      </td>
                      <td className="p-4 text-sm italic text-slate-400">{t("purchaseBill.waitingPayment")}</td>
                      <td className="p-4 font-black text-sm text-amber-700 text-right">{formatRp(po.total)}</td>
                      <td className="p-4 text-center">
                        <span className="px-3 py-1 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">
                          {t("purchaseBill.statusUnpaid")}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openBillModal(po.id)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
                          >
                            <DollarSign className="w-3.5 h-3.5" /> {t("purchaseBill.payBtn")}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDetailPo(po)}
                            className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {visiblePaid.map((bill) => (
                    <tr key={`p-${bill.id}`} className="border-b hover:bg-slate-50">
                      <td className="p-4 font-bold text-sm">{bill.reference_no || `PO #${bill.id}`}</td>
                      <td className="p-4 font-bold text-sm text-blue-700">{bill.contact?.name || "-"}</td>
                      <td className="p-4 text-sm font-medium text-slate-700">
                        {bill.due_date ? new Date(bill.due_date).toLocaleDateString(locale === "id" ? "id-ID" : "en-GB") : "-"}
                      </td>
                      <td className="p-4 font-bold text-sm text-slate-600">
                        {bill.payment_account?.name || t("purchaseBill.notRecorded")}
                      </td>
                      <td className="p-4 font-black text-sm text-right">{formatRp(bill.total)}</td>
                      <td className="p-4 text-center">
                        <span className="px-3 py-1 bg-green-100 text-green-700 border border-green-200 rounded-full text-xs font-bold">
                          {t("purchaseBill.statusPaid")}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          type="button"
                          onClick={() => setDetailPo(bill)}
                          className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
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

      {/* MODAL BAYAR TAGIHAN */}
      {showBillModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setShowBillModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl w-full max-w-2xl overflow-hidden border-t-4 border-blue-600 shadow-2xl"
          >
            <div className="flex justify-between items-center p-5 border-b bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">{t("purchaseBill.modalPayTitle")}</h3>
              <button type="button" onClick={() => setShowBillModal(false)} className="text-slate-400 hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitBill} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  {t("purchaseBill.selectReceiptLabel")}
                </label>
                <select
                  required
                  value={selectedPoId}
                  onChange={(e) => setSelectedPoId(e.target.value)}
                  className="w-full border border-blue-200 bg-white rounded-lg p-3 font-semibold text-slate-700"
                >
                  <option value="">{t("purchaseBill.selectReceiptPlaceholder")}</option>
                  {unpaid.map((po) => (
                    <option key={po.id} value={po.id}>
                      [{po.reference_no || `PO #${po.id}`}] {po.contact?.name} - {formatRp(po.total)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    {t("purchaseBill.payFromLabel")}
                  </label>
                  <select
                    required
                    value={paymentAccount}
                    onChange={(e) => setPaymentAccount(e.target.value)}
                    className="w-full border border-slate-300 bg-slate-50 rounded-lg p-3 font-bold text-slate-800"
                  >
                    <option value="">{t("purchaseBill.payFromPlaceholder")}</option>
                    {banks.map((b) => (
                      <option key={b.code || b.id} value={b.code || b.id}>
                        [{b.code || b.id}] {b.name || b.nama}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    {t("purchaseBill.paidDateLabel")}
                  </label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full border border-slate-300 bg-white rounded-lg p-3 font-medium text-slate-800"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowBillModal(false)}
                  className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  {t("purchaseOrder.cancel")}
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" /> {t("purchaseBill.submitPayBtn")}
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
            className="bg-white rounded-xl w-full max-w-3xl overflow-hidden border-t-4 border-blue-600 shadow-2xl"
          >
            <div className="flex justify-between items-center p-5 border-b bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">
                {t("purchaseBill.modalDetailTitle")} {detailPo.reference_no || `#${detailPo.id}`}
              </h3>
              <button type="button" onClick={() => setDetailPo(null)} className="text-slate-400 hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <table className="w-full text-left border-collapse border rounded-lg">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="p-3 border-b text-sm font-semibold">{t("purchaseOrder.colProduct")}</th>
                    <th className="p-3 border-b text-sm font-semibold text-center">{t("purchaseOrder.colQty")}</th>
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