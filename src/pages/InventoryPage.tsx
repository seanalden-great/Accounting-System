// // src/pages/Inventory.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { formatRupiah } from "../lib/utils";
// import { Archive, Plus, X, Loader2, ArrowUpRight, ArrowDownRight, Search } from "lucide-react";

// type Product = { sku: string; name: string; unit: string; stock: number; hpp: number; };
// type Adjustment = { id: number; date: string; product_sku: string; type: string; quantity: number; reason: string; total_value: number; product: Product; };

// export default function InventoryPage() {
//   const [adjustments, setAdjustments] = useState<Adjustment[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [formData, setFormData] = useState({
//     date: new Date().toISOString().split('T')[0],
//     product_sku: "",
//     type: "Penambahan",
//     quantity: "",
//     reason: ""
//   });

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const [adjRes, prodRes] = await Promise.all([
//         api.get('/inventory/adjustments'),
//         api.get('/products')
//       ]);
//       setAdjustments(adjRes.data.data || []);
//       setProducts(prodRes.data.data || []);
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
//       await api.post('/inventory/adjust', {
//         ...formData,
//         quantity: Number(formData.quantity)
//       });
//       setIsModalOpen(false);
//       setFormData({ date: new Date().toISOString().split('T')[0], product_sku: "", type: "Penambahan", quantity: "", reason: "" });
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal melakukan penyesuaian stok");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const filteredAdjustments = adjustments.filter(a => 
//     a.product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     a.product_sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     a.reason.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="space-y-6 pb-10">
//       <div className="flex justify-between items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Archive className="text-teal-600" size={28} /> Inventori & Stock Opname
//           </h1>
//           <p className="text-slate-500 mt-1">Sesuaikan jumlah stok fisik dan otomatis catat selisih persediaan</p>
//         </div>
//         <button 
//           onClick={() => setIsModalOpen(true)}
//           className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Plus size={18} /> Penyesuaian Stok
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50">
//           <div className="relative w-full sm:w-80">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Cari SKU, produk, atau alasan..." 
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-teal-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <table className="w-full text-left border-collapse">
//           <thead className="bg-white border-b border-slate-200">
//             <tr>
//               <th className="p-4 text-sm font-semibold text-slate-600">Tanggal</th>
//               <th className="p-4 text-sm font-semibold text-slate-600">Produk</th>
//               <th className="p-4 text-sm font-semibold text-slate-600 text-center">Tipe Penyesuaian</th>
//               <th className="p-4 text-sm font-semibold text-slate-600 text-center">Selisih Qty</th>
//               <th className="p-4 text-sm font-semibold text-slate-600 text-right">Nilai Barang</th>
//               <th className="p-4 text-sm font-semibold text-slate-600">Alasan</th>
//             </tr>
//           </thead>
//           <tbody>
//             {isLoading ? (
//               <tr><td colSpan={6} className="p-8 text-center text-slate-500">Memuat data...</td></tr>
//             ) : filteredAdjustments.length === 0 ? (
//               <tr><td colSpan={6} className="p-8 text-center text-slate-500">Belum ada riwayat penyesuaian stok.</td></tr>
//             ) : (
//               filteredAdjustments.map((adj) => (
//                 <tr key={adj.id} className="border-b border-slate-50 hover:bg-slate-50">
//                   <td className="p-4 text-sm">{new Date(adj.date).toLocaleDateString('id-ID')}</td>
//                   <td className="p-4 text-sm font-bold text-slate-700">[{adj.product_sku}] {adj.product.name}</td>
//                   <td className="p-4 text-center">
//                     {adj.type === 'Penambahan' ? 
//                       <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold"><ArrowUpRight size={14}/> Penambahan</span> : 
//                       <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold"><ArrowDownRight size={14}/> Pengurangan</span>
//                     }
//                   </td>
//                   <td className="p-4 text-sm font-bold text-center">{adj.quantity} {adj.product.unit}</td>
//                   <td className="p-4 text-sm font-medium text-slate-600 text-right">{formatRupiah(adj.total_value)}</td>
//                   <td className="p-4 text-sm text-slate-500 italic">{adj.reason}</td>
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
//               <h3 className="text-xl font-bold text-slate-800">Form Penyesuaian Stok (Stock Opname)</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <form onSubmit={handleSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">Tanggal</label>
//                   <input type="date" required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500"
//                     value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-teal-900 mb-1">Pilih Produk</label>
//                   <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500"
//                     value={formData.product_sku} onChange={(e) => setFormData({...formData, product_sku: e.target.value})}>
//                     <option value="" disabled>-- Pilih Produk --</option>
//                     {products.map(p => <option key={p.sku} value={p.sku}>[{p.sku}] {p.name} (Stok: {p.stock} {p.unit})</option>)}
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4 bg-teal-50 p-4 rounded-lg border border-teal-100">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">Tipe Penyesuaian</label>
//                   <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-bold"
//                     value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}>
//                     <option value="Penambahan">➕ Penambahan Stok Masuk</option>
//                     <option value="Pengurangan">➖ Pengurangan Stok Keluar</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">Kuantitas Selisih</label>
//                   <input type="number" required min="1" placeholder="Berapa qty?" className="w-full border border-slate-300 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-teal-500"
//                     value={formData.quantity} onChange={(e) => setFormData({...formData, quantity: e.target.value})} />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Alasan Penyesuaian</label>
//                 <textarea required rows={2} placeholder="Cth: Barang rusak, salah hitung di gudang, daluwarsa..." className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 resize-none"
//                   value={formData.reason} onChange={(e) => setFormData({...formData, reason: e.target.value})} />
//               </div>

//               <div className="flex justify-end gap-3 pt-4">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold">Batal</button>
//                 <button type="submit" disabled={isSaving} className="bg-teal-600 hover:bg-teal-700 disabled:bg-teal-300 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   {isSaving ? <Loader2 size={18} className="animate-spin" /> : "Sesuaikan Stok & Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/InventoryPage.tsx
// import {
//   useState,
//   useEffect,
//   useCallback,
//   useRef,
//   type FormEvent,
// } from "react";
// import {
//   Archive,
//   Plus,
//   Repeat,
//   X,
//   ArrowUpRight,
//   ArrowDownRight,
//   Search,
//   Edit,
//   Trash2,
//   Save,
//   ChevronDown,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type Warehouse = {
//   id: number;
//   code: string;
//   name: string;
//   location: string;
// };

// type Product = {
//   id: number;
//   sku: string;
//   name: string;
//   unit: string;
//   hpp: number;
//   total_stock?: number;
// };

// type Adjustment = {
//   id: number;
//   date: string;
//   created_at?: string;
//   warehouse_id: number;
//   product_sku: string;
//   type: "Penambahan" | "Pengurangan";
//   quantity: number;
//   reason: string;
//   total_value: number;
//   warehouse?: Warehouse;
//   product?: Product;
// };

// type SelectOption = {
//   value: string;
//   label: string;
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const formatRibuanValue = (raw: string | number): string => {
//   const digits = String(raw ?? "").replace(/[^0-9]/g, "");
//   if (!digits) return "";
//   return parseInt(digits, 10).toLocaleString("id-ID");
// };

// const parseRibuanValue = (formatted: string): number => {
//   const digits = formatted.replace(/\./g, "").replace(/[^0-9]/g, "");
//   return digits ? Number(digits) : 0;
// };

// const formatDateTimeDMY = (iso?: string, fallbackDate?: string): string => {
//   const src = iso || fallbackDate;
//   if (!src) return "-";
//   const d = new Date(src);
//   if (Number.isNaN(d.getTime())) return src;
//   const pad = (n: number) => String(n).padStart(2, "0");
//   return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(
//     d.getHours()
//   )}:${pad(d.getMinutes())}`;
// };

// // Komponen Dropdown Searchable (Pengganti Tom Select di React Light Mode)
// function SearchableSelect({
//   options,
//   value,
//   onChange,
//   placeholder,
//   className = "",
// }: {
//   options: SelectOption[];
//   value: string;
//   onChange: (val: string) => void;
//   placeholder: string;
//   className?: string;
// }) {
//   const [open, setOpen] = useState(false);
//   const [query, setQuery] = useState("");
//   const containerRef = useRef<HTMLDivElement>(null);

//   const selected = options.find((o) => o.value === value);
//   const filtered = options
//     .filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
//     .sort((a, b) => a.label.localeCompare(b.label, "id"));

//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (
//         containerRef.current &&
//         !containerRef.current.contains(e.target as Node)
//       ) {
//         setOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div ref={containerRef} className="relative">
//       <button
//         type="button"
//         onClick={() => {
//           setOpen((prev) => !prev);
//           setQuery("");
//         }}
//         className={`w-full border rounded-lg p-2.5 text-left text-sm flex items-center justify-between gap-2 outline-none focus:ring-2 transition-colors ${className}`}
//       >
//         <span
//           className={`truncate ${
//             selected ? "text-slate-800 font-medium" : "text-slate-400"
//           }`}
//         >
//           {selected ? selected.label : placeholder}
//         </span>
//         <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
//       </button>

//       {open && (
//         <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl z-[90] overflow-hidden">
//           <div className="p-2 border-b border-slate-100 bg-slate-50">
//             <input
//               type="text"
//               autoFocus
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder="Ketik untuk mencari..."
//               className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-md bg-white text-slate-800 outline-none focus:ring-2 focus:ring-teal-500"
//             />
//           </div>
//           <div className="max-h-52 overflow-y-auto">
//             {filtered.length > 0 ? (
//               filtered.map((opt) => (
//                 <button
//                   key={opt.value}
//                   type="button"
//                   onClick={() => {
//                     onChange(opt.value);
//                     setOpen(false);
//                     setQuery("");
//                   }}
//                   className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-100 transition-colors ${
//                     opt.value === value
//                       ? "bg-teal-50 text-teal-700 font-semibold"
//                       : "text-slate-700"
//                   }`}
//                 >
//                   {opt.label}
//                 </button>
//               ))
//             ) : (
//               <div className="px-3 py-4 text-center text-xs text-slate-400">
//                 Tidak ada hasil ditemukan.
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default function InventoryPage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [adjustments, setAdjustments] = useState<Adjustment[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   const today = new Date().toISOString().split("T")[0];

//   // --- MODAL STOCK OPNAME (CREATE & FULL EDIT) ---
//   const [invModalMode, setInvModalMode] = useState<"create" | "edit" | null>(
//     null
//   );
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [invDate, setInvDate] = useState(today);
//   const [invWarehouseId, setInvWarehouseId] = useState("");
//   const [invProductSku, setInvProductSku] = useState("");
//   const [invType, setInvType] = useState<"Penambahan" | "Pengurangan">(
//     "Penambahan"
//   );
//   const [invQty, setInvQty] = useState("");
//   const [invReason, setInvReason] = useState("");
//   const [savingInv, setSavingInv] = useState(false);

//   // --- MODAL TAMBAH GUDANG CEPAT ---
//   const [showQuickWh, setShowQuickWh] = useState(false);
//   const [qwCode, setQwCode] = useState("");
//   const [qwName, setQwName] = useState("");
//   const [qwLocation, setQwLocation] = useState("");
//   const [savingQw, setSavingQw] = useState(false);

//   // --- MODAL MUTASI ANTAR GUDANG ---
//   const [showTransfer, setShowTransfer] = useState(false);
//   const [trfDate, setTrfDate] = useState(today);
//   const [trfFromWh, setTrfFromWh] = useState("");
//   const [trfToWh, setTrfToWh] = useState("");
//   const [trfProductSku, setTrfProductSku] = useState("");
//   const [trfQty, setTrfQty] = useState("");
//   const [trfNotes, setTrfNotes] = useState("");
//   const [savingTrf, setSavingTrf] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchAll = useCallback(async () => {
//     setLoading(true);
//     try {
//       const [adjRes, prodRes, whRes] = await Promise.all([
//         fetch(`${API_BASE}/inventory/adjustments`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/products`, { headers: authHeaders() }),
//         fetch(`${API_BASE}/warehouses`, { headers: authHeaders() }),
//       ]);

//       const [adjJson, prodJson, whJson] = await Promise.all([
//         adjRes.json(),
//         prodRes.json(),
//         whRes.json(),
//       ]);

//       setAdjustments(adjJson.data || []);
//       setProducts(prodJson.data || []);
//       setWarehouses(whJson.data || []);
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal mengambil data inventori.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [authHeaders]);

//   useEffect(() => {
//     fetchAll();
//   }, [fetchAll]);

//   const warehouseOptions: SelectOption[] = warehouses.map((wh) => ({
//     value: String(wh.id),
//     label: `[${wh.code}] ${wh.name}`,
//   }));

//   const productOptions: SelectOption[] = products.map((p) => ({
//     value: p.sku,
//     label: `[${p.sku}] ${p.name}`,
//   }));

//   // --- OPEN MODALS ---
//   const openInvModal = (mode: "create" | "edit", adj?: Adjustment) => {
//     if (mode === "edit" && adj) {
//       if (adj.reason.includes("[MUTASI")) {
//         Swal.fire({
//           icon: "info",
//           title: "Tidak Dapat Diedit",
//           text: "Data Mutasi Antar Gudang tidak dapat diedit. Silakan buat form mutasi balik secara manual jika terjadi kesalahan.",
//           confirmButtonColor: "#3b82f6",
//         });
//         return;
//       }
//       setInvModalMode("edit");
//       setEditingId(adj.id);
//       setInvDate((adj.date || today).split("T")[0]);
//       setInvWarehouseId(String(adj.warehouse_id));
//       setInvProductSku(adj.product_sku);
//       setInvType(adj.type);
//       setInvQty(formatRibuanValue(adj.quantity));
//       setInvReason(adj.reason);
//     } else {
//       setInvModalMode("create");
//       setEditingId(null);
//       setInvDate(today);
//       setInvWarehouseId("");
//       setInvProductSku("");
//       setInvType("Penambahan");
//       setInvQty("");
//       setInvReason("");
//     }
//   };

//   const openTransferModal = () => {
//     setTrfDate(today);
//     setTrfFromWh("");
//     setTrfToWh("");
//     setTrfProductSku("");
//     setTrfQty("");
//     setTrfNotes("");
//     setShowTransfer(true);
//   };

//   // --- SUBMIT STOCK OPNAME (CREATE / FULL EDIT) ---
//   const handleSubmitInv = async (e: FormEvent) => {
//     e.preventDefault();

//     if (!invWarehouseId) {
//       Swal.fire({
//         icon: "warning",
//         title: "Gudang Belum Dipilih",
//         text: "Silakan pilih Lokasi Gudang terlebih dahulu.",
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     if (!invProductSku) {
//       Swal.fire({
//         icon: "warning",
//         title: "Produk Belum Dipilih",
//         text: "Silakan pilih Produk terlebih dahulu.",
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     const qtyNum = parseRibuanValue(invQty);
//     if (qtyNum < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: "Kuantitas Tidak Valid",
//         text: "Kuantitas selisih minimal 1.",
//         confirmButtonColor: "#0d9488",
//       });
//       return;
//     }

//     setSavingInv(true);
//     Swal.fire({
//       title: "Menyimpan Data...",
//       text: "Sistem sedang memproses transaksi dan mutasi gudang.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = invModalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/inventory/${editingId}`
//         : `${API_BASE}/inventory/adjust`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: invDate,
//           warehouse_id: Number(invWarehouseId),
//           product_sku: invProductSku,
//           type: invType,
//           quantity: qtyNum,
//           reason: invReason.trim(),
//         }),
//       });

//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan penyesuaian stok.");
//       }

//       setInvModalMode(null);
//       await fetchAll();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           json.message || "Stok berhasil disesuaikan dan jurnal telah dicatat.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Terjadi kesalahan.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingInv(false);
//     }
//   };

//   // --- DELETE / ROLLBACK STOCK OPNAME ---
//   const handleDelete = async (adj: Adjustment) => {
//     const result = await Swal.fire({
//       title: "Batalkan Stock Opname?",
//       html: `Yakin ingin membatalkan Penyesuaian Stok ini secara permanen?<br><br><span class="text-sm text-red-500 font-medium">Stok fisik akan dikembalikan (Rollback) ke posisi semula!</span>`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: "Ya, Batalkan!",
//       cancelButtonText: "Kembali",
//       reverseButtons: true,
//     });

//     if (!result.isConfirmed) return;

//     Swal.fire({
//       title: "Memproses Pembatalan...",
//       text: "Melakukan rollback stok dan menghapus jurnal...",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/inventory/${adj.id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal membatalkan penyesuaian stok.");
//       }

//       await fetchAll();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           json.message ||
//           "Penyesuaian stok berhasil dibatalkan. Stok dan Jurnal telah dikembalikan seperti semula.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text:
//           err instanceof Error
//             ? err.message
//             : "Gagal membatalkan penyesuaian.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   // --- SUBMIT TAMBAH GUDANG CEPAT ---
//   const handleQuickWarehouseSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSavingQw(true);

//     try {
//       const res = await fetch(`${API_BASE}/warehouses`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           code: qwCode.trim().toUpperCase(),
//           name: qwName.trim(),
//           location: qwLocation.trim(),
//         }),
//       });
//       const json = await res.json();

//       if (!res.ok) {
//         throw new Error(
//           json.error || json.message || "Kode Gudang mungkin sudah digunakan."
//         );
//       }

//       const newWh: Warehouse | undefined = json.warehouse || json.data;
//       if (newWh) {
//         setWarehouses((prev) =>
//           [...prev, newWh].sort((a, b) => a.code.localeCompare(b.code))
//         );
//         setInvWarehouseId(String(newWh.id));
//       }

//       setShowQuickWh(false);
//       setQwCode("");
//       setQwName("");
//       setQwLocation("");

//       Swal.fire({
//         icon: "success",
//         title: "Tersimpan!",
//         text: "Gudang berhasil ditambahkan dan dipilih.",
//         toast: true,
//         position: "top-end",
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true,
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Gagal Menyimpan!",
//         text:
//           err instanceof Error
//             ? err.message
//             : "Tidak dapat menghubungi server. Periksa koneksi internet Anda.",
//         confirmButtonColor: "#3b82f6",
//       });
//     } finally {
//       setSavingQw(false);
//     }
//   };

//   // --- SUBMIT MUTASI ANTAR GUDANG ---
//   const handleSubmitTransfer = async (e: FormEvent) => {
//     e.preventDefault();

//     if (!trfFromWh || !trfToWh) {
//       Swal.fire({
//         icon: "warning",
//         title: "Gudang Belum Lengkap",
//         text: "Silakan pilih Gudang Asal dan Gudang Tujuan.",
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     if (trfFromWh === trfToWh) {
//       Swal.fire({
//         icon: "warning",
//         title: "Gudang Tidak Boleh Sama",
//         text: "Gudang Asal dan Gudang Tujuan harus berbeda.",
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     if (!trfProductSku) {
//       Swal.fire({
//         icon: "warning",
//         title: "Produk Belum Dipilih",
//         text: "Silakan pilih Produk yang akan dipindahkan.",
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     const qtyNum = parseRibuanValue(trfQty);
//     if (qtyNum < 1) {
//       Swal.fire({
//         icon: "warning",
//         title: "Jumlah Tidak Valid",
//         text: "Jumlah pemindahan minimal 1.",
//         confirmButtonColor: "#2563eb",
//       });
//       return;
//     }

//     setSavingTrf(true);
//     Swal.fire({
//       title: "Menyimpan Data...",
//       text: "Sistem sedang memproses transaksi dan mutasi gudang.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/inventory/transfer`, {
//         method: "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           date: trfDate,
//           from_warehouse_id: Number(trfFromWh),
//           to_warehouse_id: Number(trfToWh),
//           product_sku: trfProductSku,
//           quantity: qtyNum,
//           notes: trfNotes.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal memproses mutasi stok.");
//       }

//       setShowTransfer(false);
//       await fetchAll();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           json.message ||
//           "Mutasi antar gudang berhasil! Surat Jalan Internal otomatis dicatat.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal memproses mutasi.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSavingTrf(false);
//     }
//   };

//   const filteredAdjustments = adjustments.filter((a) => {
//     const q = searchTerm.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       (a.product?.name || "").toLowerCase().includes(q) ||
//       a.product_sku.toLowerCase().includes(q) ||
//       (a.warehouse?.name || "").toLowerCase().includes(q) ||
//       a.reason.toLowerCase().includes(q)
//     );
//   });

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Archive className="text-teal-600 w-7 h-7" /> Stok &amp; Penyesuaian
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Sesuaikan jumlah stok fisik per Gudang dan otomatis catat selisih
//             persediaan
//           </p>
//         </div>

//         {canAction("C", "Inventori") && (
//           <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
//             <button
//               type="button"
//               onClick={openTransferModal}
//               className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//             >
//               <Repeat className="w-4 h-4" /> Mutasi Antar Gudang
//             </button>

//             <button
//               type="button"
//               onClick={() => openInvModal("create")}
//               className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//             >
//               <Plus className="w-4 h-4" /> Stock Opname
//             </button>
//           </div>
//         )}
//       </div>

//       {/* TABEL RIWAYAT PENYESUAIAN STOK */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
//           <div className="relative w-full sm:w-80">
//             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input
//               type="text"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               placeholder="Cari gudang, SKU, produk, atau alasan..."
//               className="w-full pl-9 pr-4 py-2 border border-slate-300 bg-white text-slate-800 rounded-lg text-sm outline-none focus:ring-2 focus:ring-teal-500"
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1000px]">
//             <thead className="bg-white border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-36">
//                   Tanggal
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Gudang
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Produk
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   Tipe Mutasi
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   Selisih Qty
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right w-36">
//                   Nilai Barang
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Alasan
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   Aksi
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={8}
//                     className="p-8 text-center text-slate-500 animate-pulse"
//                   >
//                     Memuat riwayat penyesuaian stok...
//                   </td>
//                 </tr>
//               ) : filteredAdjustments.length > 0 ? (
//                 filteredAdjustments.map((adj) => (
//                   <tr
//                     key={adj.id}
//                     className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-mono text-slate-500 whitespace-nowrap">
//                       {formatDateTimeDMY(adj.created_at, adj.date)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-indigo-700">
//                       {adj.warehouse?.name || "-"}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-700">
//                       [{adj.product_sku}] {adj.product?.name || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       {adj.type === "Penambahan" ? (
//                         <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowUpRight className="w-3 h-3" /> Tambah
//                         </span>
//                       ) : (
//                         <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold">
//                           <ArrowDownRight className="w-3 h-3" /> Kurang
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-center text-slate-800 whitespace-nowrap">
//                       {Math.round(adj.quantity).toLocaleString("id-ID")}{" "}
//                       {adj.product?.unit || ""}
//                     </td>
//                     <td className="p-4 text-sm font-medium text-slate-600 text-right whitespace-nowrap">
//                       {formatRp(adj.total_value)}
//                     </td>
//                     <td className="p-4 text-sm text-slate-500 italic">
//                       {adj.reason}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         {canAction("U", "Inventori") && (
//                           <button
//                             type="button"
//                             onClick={() => openInvModal("edit", adj)}
//                             title="Ubah Keseluruhan Data"
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}

//                         {canAction("D", "Inventori") && (
//                           <button
//                             type="button"
//                             onClick={() => handleDelete(adj)}
//                             title="Batalkan & Hapus"
//                             className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
//                           >
//                             <Trash2 className="w-4 h-4" />
//                           </button>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={8} className="p-8 text-center text-slate-500">
//                     Belum ada riwayat penyesuaian stok.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM STOCK OPNAME (CREATE & FULL EDIT) */}
//       {invModalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setInvModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-visible flex flex-col border-t-4 border-teal-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50 rounded-t-xl">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {invModalMode === "edit"
//                   ? "Edit Data Stock Opname"
//                   : "Form Penyesuaian Stok Gudang"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setInvModalMode(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitInv} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Tanggal
//                   </label>
//                   <input
//                     type="date"
//                     required
//                     value={invDate}
//                     onChange={(e) => setInvDate(e.target.value)}
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-1">
//                     <label className="block text-sm font-bold text-indigo-900">
//                       Lokasi Gudang
//                     </label>
//                     <button
//                       type="button"
//                       onClick={() => setShowQuickWh(true)}
//                       className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1"
//                     >
//                       <Plus className="w-3 h-3" /> Tambah Baru
//                     </button>
//                   </div>
//                   <SearchableSelect
//                     options={warehouseOptions}
//                     value={invWarehouseId}
//                     onChange={setInvWarehouseId}
//                     placeholder="-- Pilih Gudang --"
//                     className="border-indigo-200 bg-white focus:ring-indigo-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-bold text-teal-900 mb-1">
//                   Pilih Produk
//                 </label>
//                 <SearchableSelect
//                   options={productOptions}
//                   value={invProductSku}
//                   onChange={setInvProductSku}
//                   placeholder="-- Ketik untuk mencari Produk --"
//                   className="border-slate-300 bg-white focus:ring-teal-500"
//                 />
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-teal-50 p-4 rounded-lg border border-teal-100">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Tipe Penyesuaian
//                   </label>
//                   <select
//                     required
//                     value={invType}
//                     onChange={(e) =>
//                       setInvType(
//                         e.target.value as "Penambahan" | "Pengurangan"
//                       )
//                     }
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-bold"
//                   >
//                     <option value="Penambahan">➕ Penambahan Stok</option>
//                     <option value="Pengurangan">➖ Pengurangan Stok</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Kuantitas Selisih
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     required
//                     value={invQty}
//                     onChange={(e) =>
//                       setInvQty(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="Berapa qty?"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-teal-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Alasan Penyesuaian
//                 </label>
//                 <textarea
//                   required
//                   rows={2}
//                   maxLength={255}
//                   value={invReason}
//                   onChange={(e) => setInvReason(e.target.value)}
//                   placeholder="Cth: Barang rusak..."
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setInvModalMode(null)}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingInv}
//                   className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingInv ? "Menyimpan..." : "Simpan & Jurnal"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL POP-UP TAMBAH GUDANG CEPAT */}
//       {showQuickWh && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
//           onClick={() => setShowQuickWh(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 Tambah Gudang Baru
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowQuickWh(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form
//               onSubmit={handleQuickWarehouseSubmit}
//               className="p-5 space-y-4"
//             >
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Kode Gudang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={50}
//                   value={qwCode}
//                   onChange={(e) => setQwCode(e.target.value)}
//                   placeholder="Misal: WH-002"
//                   className="w-full border border-slate-300 bg-slate-50 text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-mono uppercase"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Gudang / Cabang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={qwName}
//                   onChange={(e) => setQwName(e.target.value)}
//                   placeholder="Misal: Gudang Transit Jakarta"
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Alamat Lokasi (Opsional)
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={qwLocation}
//                   onChange={(e) => setQwLocation(e.target.value)}
//                   placeholder="Alamat lengkap gudang..."
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setShowQuickWh(false)}
//                   className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingQw}
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {savingQw ? "Menyimpan..." : "Simpan Data"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* MODAL MUTASI STOK (TRANSFER ANTAR GUDANG) */}
//       {showTransfer && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-[55] p-4 backdrop-blur-sm"
//           onClick={() => setShowTransfer(false)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-visible flex flex-col border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-blue-50 rounded-t-xl">
//               <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
//                 <Repeat className="w-5 h-5" /> Transfer Stok Internal
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setShowTransfer(false)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmitTransfer} className="p-6 space-y-4">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-rose-800 mb-1">
//                     Gudang Asal (Keluar)
//                   </label>
//                   <SearchableSelect
//                     options={warehouseOptions}
//                     value={trfFromWh}
//                     onChange={setTrfFromWh}
//                     placeholder="-- Ketik untuk mencari Gudang Asal --"
//                     className="border-slate-300 bg-rose-50/40 focus:ring-blue-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-emerald-800 mb-1">
//                     Gudang Tujuan (Masuk)
//                   </label>
//                   <SearchableSelect
//                     options={warehouseOptions}
//                     value={trfToWh}
//                     onChange={setTrfToWh}
//                     placeholder="-- Ketik untuk mencari Gudang Tujuan --"
//                     className="border-slate-300 bg-emerald-50/40 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Pilih Produk
//                   </label>
//                   <SearchableSelect
//                     options={productOptions}
//                     value={trfProductSku}
//                     onChange={setTrfProductSku}
//                     placeholder="-- Ketik untuk mencari Produk --"
//                     className="border-slate-300 bg-white focus:ring-blue-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-bold text-slate-700 mb-1">
//                     Jumlah Pemindahan
//                   </label>
//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     required
//                     value={trfQty}
//                     onChange={(e) =>
//                       setTrfQty(formatRibuanValue(e.target.value))
//                     }
//                     placeholder="Berapa kuantitas?"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Catatan Pengiriman Internal (Opsional)
//                 </label>
//                 <textarea
//                   rows={2}
//                   maxLength={255}
//                   value={trfNotes}
//                   onChange={(e) => setTrfNotes(e.target.value)}
//                   placeholder="Cth: Menggunakan mobil box B 1234 CD, driver Budi..."
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//                 />
//               </div>

//               <div className="p-3 bg-blue-50 border border-blue-100 rounded text-xs text-blue-800 font-medium">
//                 <b>Info Akuntansi:</b> Transaksi ini adalah mutasi barang fisik
//                 dan <b>tidak akan</b> memengaruhi Harga Pokok Penjualan (HPP)
//                 maupun mencetak beban jurnal di Buku Besar.
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setShowTransfer(false)}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={savingTrf}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-md"
//                 >
//                   <Repeat className="w-4 h-4" />{" "}
//                   {savingTrf ? "Memproses..." : "Proses Pindahkan Stok"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/InventoryPage.tsx
import {
  useState,
  useEffect,
  useCallback,
  useRef,
  type FormEvent,
} from "react";
import {
  Archive,
  Plus,
  Repeat,
  X,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Edit,
  Trash2,
  Save,
  ChevronDown,
} from "lucide-react";
import Swal from "sweetalert2";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";

type Warehouse = {
  id: number;
  code: string;
  name: string;
  location: string;
};

type Product = {
  id: number;
  sku: string;
  name: string;
  unit: string;
  hpp: number;
  total_stock?: number;
};

type Adjustment = {
  id: number;
  date: string;
  created_at?: string;
  warehouse_id: number;
  product_sku: string;
  type: "Penambahan" | "Pengurangan";
  quantity: number;
  reason: string;
  total_value: number;
  warehouse?: Warehouse;
  product?: Product;
};

type SelectOption = {
  value: string;
  label: string;
};

type AuthWithPermissions = {
  canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";

const formatRp = (v: number) =>
  `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

const formatRibuanValue = (raw: string | number): string => {
  const digits = String(raw ?? "").replace(/[^0-9]/g, "");
  if (!digits) return "";
  return parseInt(digits, 10).toLocaleString("id-ID");
};

const parseRibuanValue = (formatted: string): number => {
  const digits = formatted.replace(/\./g, "").replace(/[^0-9]/g, "");
  return digits ? Number(digits) : 0;
};

const formatDateTimeDMY = (iso?: string, fallbackDate?: string): string => {
  const src = iso || fallbackDate;
  if (!src) return "-";
  const d = new Date(src);
  if (Number.isNaN(d.getTime())) return src;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
};

function SearchableSelect({
  options,
  value,
  onChange,
  placeholder,
  searchPlaceholder,
  noResultText,
  className = "",
}: {
  options: SelectOption[];
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  searchPlaceholder: string;
  noResultText: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);
  const filtered = options
    .filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.label.localeCompare(b.label, "id"));

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          setQuery("");
        }}
        className={`w-full border rounded-lg p-2.5 text-left text-sm flex items-center justify-between gap-2 outline-none focus:ring-2 transition-colors ${className}`}
      >
        <span
          className={`truncate ${
            selected ? "text-slate-800 font-medium" : "text-slate-400"
          }`}
        >
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl z-[90] overflow-hidden">
          <div className="p-2 border-b border-slate-100 bg-slate-50">
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-md bg-white text-slate-800 outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <div className="max-h-52 overflow-y-auto">
            {filtered.length > 0 ? (
              filtered.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                    setQuery("");
                  }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-100 transition-colors ${
                    opt.value === value
                      ? "bg-teal-50 text-teal-700 font-semibold"
                      : "text-slate-700"
                  }`}
                >
                  {opt.label}
                </button>
              ))
            ) : (
              <div className="px-3 py-4 text-center text-xs text-slate-400">
                {noResultText}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function InventoryPage() {
  const { t } = useLanguage();
  const auth = useAuth() as AuthWithPermissions;
  const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
    typeof auth?.canAction === "function"
      ? auth.canAction(action, moduleName)
      : true;

  const [adjustments, setAdjustments] = useState<Adjustment[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const [invModalMode, setInvModalMode] = useState<"create" | "edit" | null>(
    null
  );
  const [editingId, setEditingId] = useState<number | null>(null);
  const [invDate, setInvDate] = useState(today);
  const [invWarehouseId, setInvWarehouseId] = useState("");
  const [invProductSku, setInvProductSku] = useState("");
  const [invType, setInvType] = useState<"Penambahan" | "Pengurangan">(
    "Penambahan"
  );
  const [invQty, setInvQty] = useState("");
  const [invReason, setInvReason] = useState("");
  const [savingInv, setSavingInv] = useState(false);

  const [showQuickWh, setShowQuickWh] = useState(false);
  const [qwCode, setQwCode] = useState("");
  const [qwName, setQwName] = useState("");
  const [qwLocation, setQwLocation] = useState("");
  const [savingQw, setSavingQw] = useState(false);

  const [showTransfer, setShowTransfer] = useState(false);
  const [trfDate, setTrfDate] = useState(today);
  const [trfFromWh, setTrfFromWh] = useState("");
  const [trfToWh, setTrfToWh] = useState("");
  const [trfProductSku, setTrfProductSku] = useState("");
  const [trfQty, setTrfQty] = useState("");
  const [trfNotes, setTrfNotes] = useState("");
  const [savingTrf, setSavingTrf] = useState(false);

  const authHeaders = useCallback((): HeadersInit => {
    const token = localStorage.getItem("token");
    return {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }, []);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [adjRes, prodRes, whRes] = await Promise.all([
        fetch(`${API_BASE}/inventory/adjustments`, { headers: authHeaders() }),
        fetch(`${API_BASE}/products`, { headers: authHeaders() }),
        fetch(`${API_BASE}/warehouses`, { headers: authHeaders() }),
      ]);

      const [adjJson, prodJson, whJson] = await Promise.all([
        adjRes.json(),
        prodRes.json(),
        whRes.json(),
      ]);

      setAdjustments(adjJson.data || []);
      setProducts(prodJson.data || []);
      setWarehouses(whJson.data || []);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: t("expense.swalErrorTitle"),
        text:
          err instanceof Error
            ? err.message
            : "Gagal mengambil data inventori.",
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setLoading(false);
    }
  }, [authHeaders, t]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const warehouseOptions: SelectOption[] = warehouses.map((wh) => ({
    value: String(wh.id),
    label: `[${wh.code}] ${wh.name}`,
  }));

  const productOptions: SelectOption[] = products.map((p) => ({
    value: p.sku,
    label: `[${p.sku}] ${p.name}`,
  }));

  const openInvModal = (mode: "create" | "edit", adj?: Adjustment) => {
    if (mode === "edit" && adj) {
      if (adj.reason.includes("[MUTASI")) {
        Swal.fire({
          icon: "info",
          title: t("inventory.swalCantEditTitle"),
          text: t("inventory.swalCantEditText"),
          confirmButtonColor: "#3b82f6",
        });
        return;
      }
      setInvModalMode("edit");
      setEditingId(adj.id);
      setInvDate((adj.date || today).split("T")[0]);
      setInvWarehouseId(String(adj.warehouse_id));
      setInvProductSku(adj.product_sku);
      setInvType(adj.type);
      setInvQty(formatRibuanValue(adj.quantity));
      setInvReason(adj.reason);
    } else {
      setInvModalMode("create");
      setEditingId(null);
      setInvDate(today);
      setInvWarehouseId("");
      setInvProductSku("");
      setInvType("Penambahan");
      setInvQty("");
      setInvReason("");
    }
  };

  const openTransferModal = () => {
    setTrfDate(today);
    setTrfFromWh("");
    setTrfToWh("");
    setTrfProductSku("");
    setTrfQty("");
    setTrfNotes("");
    setShowTransfer(true);
  };

  const handleSubmitInv = async (e: FormEvent) => {
    e.preventDefault();

    if (!invWarehouseId) {
      Swal.fire({
        icon: "warning",
        title: t("inventory.swalNoWhTitle"),
        text: t("inventory.swalNoWhText"),
        confirmButtonColor: "#0d9488",
      });
      return;
    }

    if (!invProductSku) {
      Swal.fire({
        icon: "warning",
        title: t("inventory.swalNoProdTitle"),
        text: t("inventory.swalNoProdText"),
        confirmButtonColor: "#0d9488",
      });
      return;
    }

    const qtyNum = parseRibuanValue(invQty);
    if (qtyNum < 1) {
      Swal.fire({
        icon: "warning",
        title: t("inventory.swalInvalidQtyTitle"),
        text: t("inventory.swalInvalidQtyText"),
        confirmButtonColor: "#0d9488",
      });
      return;
    }

    setSavingInv(true);
    Swal.fire({
      title: t("product.swalSavingTitle"),
      text: t("inventory.swalSavingText"),
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const isEdit = invModalMode === "edit" && editingId !== null;
      const url = isEdit
        ? `${API_BASE}/inventory/${editingId}`
        : `${API_BASE}/inventory/adjust`;

      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          date: invDate,
          warehouse_id: Number(invWarehouseId),
          product_sku: invProductSku,
          type: invType,
          quantity: qtyNum,
          reason: invReason.trim(),
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal menyimpan penyesuaian stok.");
      }

      setInvModalMode(null);
      await fetchAll();

      Swal.fire({
        icon: "success",
        title: t("expense.swalSuccessTitle"),
        text:
          json.message || "Stok berhasil disesuaikan dan jurnal telah dicatat.",
        timer: 3500,
        timerProgressBar: true,
        showConfirmButton: false,
        position: "center",
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: t("expense.swalErrorTitle"),
        text: err instanceof Error ? err.message : "Terjadi kesalahan.",
        timer: 5000,
        timerProgressBar: true,
        showConfirmButton: true,
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setSavingInv(false);
    }
  };

  const handleDelete = async (adj: Adjustment) => {
    const result = await Swal.fire({
      title: t("inventory.swalCancelOpnameTitle"),
      html: `${t("inventory.swalCancelOpnameBody")}<br><br><span class="text-sm text-red-500 font-medium">${t(
        "inventory.swalCancelOpnameWarn"
      )}</span>`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#64748b",
      confirmButtonText: t("inventory.swalCancelConfirm"),
      cancelButtonText: t("inventory.swalBack"),
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    Swal.fire({
      title: t("inventory.swalCancelingTitle"),
      text: t("inventory.swalCancelingText"),
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const res = await fetch(`${API_BASE}/inventory/${adj.id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal membatalkan penyesuaian stok.");
      }

      await fetchAll();

      Swal.fire({
        icon: "success",
        title: t("expense.swalSuccessTitle"),
        text:
          json.message ||
          "Penyesuaian stok berhasil dibatalkan. Stok dan Jurnal telah dikembalikan seperti semula.",
        timer: 3500,
        timerProgressBar: true,
        showConfirmButton: false,
        position: "center",
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: t("expense.swalErrorTitle"),
        text:
          err instanceof Error
            ? err.message
            : "Gagal membatalkan penyesuaian.",
        timer: 5000,
        timerProgressBar: true,
        showConfirmButton: true,
        confirmButtonColor: "#ef4444",
      });
    }
  };

  const handleQuickWarehouseSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSavingQw(true);

    try {
      const res = await fetch(`${API_BASE}/warehouses`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          code: qwCode.trim().toUpperCase(),
          name: qwName.trim(),
          location: qwLocation.trim(),
        }),
      });
      const json = await res.json();

      if (!res.ok) {
        throw new Error(
          json.error || json.message || "Kode Gudang mungkin sudah digunakan."
        );
      }

      const newWh: Warehouse | undefined = json.warehouse || json.data;
      if (newWh) {
        setWarehouses((prev) =>
          [...prev, newWh].sort((a, b) => a.code.localeCompare(b.code))
        );
        setInvWarehouseId(String(newWh.id));
      }

      setShowQuickWh(false);
      setQwCode("");
      setQwName("");
      setQwLocation("");

      Swal.fire({
        icon: "success",
        title: t("expense.swalSavedToastTitle"),
        text: t("inventory.swalWhSavedText"),
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: t("expense.swalSaveAccFailTitle"),
        text:
          err instanceof Error
            ? err.message
            : "Tidak dapat menghubungi server. Periksa koneksi internet Anda.",
        confirmButtonColor: "#3b82f6",
      });
    } finally {
      setSavingQw(false);
    }
  };

  const handleSubmitTransfer = async (e: FormEvent) => {
    e.preventDefault();

    if (!trfFromWh || !trfToWh) {
      Swal.fire({
        icon: "warning",
        title: t("inventory.swalWhIncompleteTitle"),
        text: t("inventory.swalWhIncompleteText"),
        confirmButtonColor: "#2563eb",
      });
      return;
    }

    if (trfFromWh === trfToWh) {
      Swal.fire({
        icon: "warning",
        title: t("inventory.swalWhSameTitle"),
        text: t("inventory.swalWhSameText"),
        confirmButtonColor: "#2563eb",
      });
      return;
    }

    if (!trfProductSku) {
      Swal.fire({
        icon: "warning",
        title: t("inventory.swalNoProdTitle"),
        text: t("inventory.swalNoTransferProdText"),
        confirmButtonColor: "#2563eb",
      });
      return;
    }

    const qtyNum = parseRibuanValue(trfQty);
    if (qtyNum < 1) {
      Swal.fire({
        icon: "warning",
        title: t("inventory.swalInvalidTransferQtyTitle"),
        text: t("inventory.swalInvalidTransferQtyText"),
        confirmButtonColor: "#2563eb",
      });
      return;
    }

    setSavingTrf(true);
    Swal.fire({
      title: t("product.swalSavingTitle"),
      text: t("inventory.swalSavingText"),
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const res = await fetch(`${API_BASE}/inventory/transfer`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          date: trfDate,
          from_warehouse_id: Number(trfFromWh),
          to_warehouse_id: Number(trfToWh),
          product_sku: trfProductSku,
          quantity: qtyNum,
          notes: trfNotes.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal memproses mutasi stok.");
      }

      setShowTransfer(false);
      await fetchAll();

      Swal.fire({
        icon: "success",
        title: t("expense.swalSuccessTitle"),
        text:
          json.message ||
          "Mutasi antar gudang berhasil! Surat Jalan Internal otomatis dicatat.",
        timer: 3500,
        timerProgressBar: true,
        showConfirmButton: false,
        position: "center",
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: t("expense.swalErrorTitle"),
        text: err instanceof Error ? err.message : "Gagal memproses mutasi.",
        timer: 5000,
        timerProgressBar: true,
        showConfirmButton: true,
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setSavingTrf(false);
    }
  };

  const filteredAdjustments = adjustments.filter((a) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      (a.product?.name || "").toLowerCase().includes(q) ||
      a.product_sku.toLowerCase().includes(q) ||
      (a.warehouse?.name || "").toLowerCase().includes(q) ||
      a.reason.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 pb-10 relative text-slate-800">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <Archive className="text-teal-600 w-7 h-7" /> {t("inventory.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("inventory.subtitle")}</p>
        </div>

        {canAction("C", "Inventori") && (
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={openTransferModal}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <Repeat className="w-4 h-4" /> {t("inventory.transferBtn")}
            </button>

            <button
              type="button"
              onClick={() => openInvModal("create")}
              className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" /> {t("inventory.opnameBtn")}
            </button>
          </div>
        )}
      </div>

      {/* TABEL RIWAYAT PENYESUAIAN STOK */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t("inventory.searchPlaceholder")}
              className="w-full pl-9 pr-4 py-2 border border-slate-300 bg-white text-slate-800 rounded-lg text-sm outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead className="bg-white border-b border-slate-200">
              <tr>
                <th className="p-4 text-sm font-semibold text-slate-600 w-36">
                  {t("inventory.colDate")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600">
                  {t("inventory.colWarehouse")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600">
                  {t("inventory.colProduct")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center">
                  {t("inventory.colMutationType")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
                  {t("inventory.colQtyDiff")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-right w-36">
                  {t("inventory.colItemValue")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600">
                  {t("inventory.colReason")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
                  {t("inventory.colAction")}
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={8}
                    className="p-8 text-center text-slate-500 animate-pulse"
                  >
                    {t("inventory.loading")}
                  </td>
                </tr>
              ) : filteredAdjustments.length > 0 ? (
                filteredAdjustments.map((adj) => (
                  <tr
                    key={adj.id}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="p-4 text-sm font-mono text-slate-500 whitespace-nowrap">
                      {formatDateTimeDMY(adj.created_at, adj.date)}
                    </td>
                    <td className="p-4 text-sm font-bold text-indigo-700">
                      {adj.warehouse?.name || "-"}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-700">
                      [{adj.product_sku}] {adj.product?.name || "-"}
                    </td>
                    <td className="p-4 text-center">
                      {adj.type === "Penambahan" ? (
                        <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">
                          <ArrowUpRight className="w-3 h-3" />{" "}
                          {t("inventory.badgeAdd")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold">
                          <ArrowDownRight className="w-3 h-3" />{" "}
                          {t("inventory.badgeSub")}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-sm font-bold text-center text-slate-800 whitespace-nowrap">
                      {Math.round(adj.quantity).toLocaleString("id-ID")}{" "}
                      {adj.product?.unit || ""}
                    </td>
                    <td className="p-4 text-sm font-medium text-slate-600 text-right whitespace-nowrap">
                      {formatRp(adj.total_value)}
                    </td>
                    <td className="p-4 text-sm text-slate-500 italic">
                      {adj.reason}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {canAction("U", "Inventori") && (
                          <button
                            type="button"
                            onClick={() => openInvModal("edit", adj)}
                            title={t("inventory.editAllTitle")}
                            className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}

                        {canAction("D", "Inventori") && (
                          <button
                            type="button"
                            onClick={() => handleDelete(adj)}
                            title={t("inventory.cancelDeleteTitle")}
                            className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500">
                    {t("inventory.empty")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL FORM STOCK OPNAME */}
      {invModalMode && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setInvModalMode(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-visible flex flex-col border-t-4 border-teal-600"
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50 rounded-t-xl">
              <h3 className="text-xl font-bold text-slate-800">
                {invModalMode === "edit"
                  ? t("inventory.modalOpnameEdit")
                  : t("inventory.modalOpnameCreate")}
              </h3>
              <button
                type="button"
                onClick={() => setInvModalMode(null)}
                className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitInv} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t("inventory.colDate")}
                  </label>
                  <input
                    type="date"
                    required
                    value={invDate}
                    onChange={(e) => setInvDate(e.target.value)}
                    className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-bold text-indigo-900">
                      {t("inventory.warehouseLocLabel")}
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowQuickWh(true)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> {t("inventory.addNewBtn")}
                    </button>
                  </div>
                  <SearchableSelect
                    options={warehouseOptions}
                    value={invWarehouseId}
                    onChange={setInvWarehouseId}
                    placeholder={t("inventory.selectWarehouse")}
                    searchPlaceholder={t("inventory.dropdownSearch")}
                    noResultText={t("inventory.dropdownNoResult")}
                    className="border-indigo-200 bg-white focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-teal-900 mb-1">
                  {t("inventory.selectProductLabel")}
                </label>
                <SearchableSelect
                  options={productOptions}
                  value={invProductSku}
                  onChange={setInvProductSku}
                  placeholder={t("inventory.selectProductPlaceholder")}
                  searchPlaceholder={t("inventory.dropdownSearch")}
                  noResultText={t("inventory.dropdownNoResult")}
                  className="border-slate-300 bg-white focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-teal-50 p-4 rounded-lg border border-teal-100">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    {t("inventory.adjTypeLabel")}
                  </label>
                  <select
                    required
                    value={invType}
                    onChange={(e) =>
                      setInvType(
                        e.target.value as "Penambahan" | "Pengurangan"
                      )
                    }
                    className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 font-bold"
                  >
                    <option value="Penambahan">
                      {t("inventory.adjTypeAdd")}
                    </option>
                    <option value="Pengurangan">
                      {t("inventory.adjTypeSub")}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    {t("inventory.qtyDiffLabel")}
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={invQty}
                    onChange={(e) =>
                      setInvQty(formatRibuanValue(e.target.value))
                    }
                    placeholder={t("inventory.qtyDiffPlaceholder")}
                    className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("inventory.reasonLabel")}
                </label>
                <textarea
                  required
                  rows={2}
                  maxLength={255}
                  value={invReason}
                  onChange={(e) => setInvReason(e.target.value)}
                  placeholder={t("inventory.reasonPlaceholder")}
                  className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-teal-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setInvModalMode(null)}
                  className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
                >
                  {t("expense.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={savingInv}
                  className="bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors"
                >
                  <Save className="w-4 h-4" />{" "}
                  {savingInv
                    ? t("expense.saving")
                    : t("inventory.saveAndJournal")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL POP-UP TAMBAH GUDANG CEPAT */}
      {showQuickWh && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4 backdrop-blur-sm"
          onClick={() => setShowQuickWh(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600"
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800">
                {t("warehouse.modalCreateTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowQuickWh(false)}
                className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleQuickWarehouseSubmit}
              className="p-5 space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("warehouse.colCode")}
                </label>
                <input
                  type="text"
                  required
                  maxLength={50}
                  value={qwCode}
                  onChange={(e) => setQwCode(e.target.value)}
                  placeholder={t("warehouse.codePlaceholder")}
                  className="w-full border border-slate-300 bg-slate-50 text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-mono uppercase"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("warehouse.colName")}
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={qwName}
                  onChange={(e) => setQwName(e.target.value)}
                  placeholder={t("warehouse.namePlaceholder")}
                  className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("warehouse.locationLabel")}
                </label>
                <textarea
                  rows={3}
                  value={qwLocation}
                  onChange={(e) => setQwLocation(e.target.value)}
                  placeholder={t("warehouse.locationPlaceholder")}
                  className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowQuickWh(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-bold transition-colors"
                >
                  {t("expense.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={savingQw}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />{" "}
                  {savingQw ? t("expense.saving") : t("warehouse.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL MUTASI STOK */}
      {showTransfer && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[55] p-4 backdrop-blur-sm"
          onClick={() => setShowTransfer(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-visible flex flex-col border-t-4 border-blue-600"
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-blue-50 rounded-t-xl">
              <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
                <Repeat className="w-5 h-5" /> {t("inventory.modalTransferTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowTransfer(false)}
                className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitTransfer} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-rose-800 mb-1">
                    {t("inventory.fromWarehouseLabel")}
                  </label>
                  <SearchableSelect
                    options={warehouseOptions}
                    value={trfFromWh}
                    onChange={setTrfFromWh}
                    placeholder={t("inventory.fromWarehousePlaceholder")}
                    searchPlaceholder={t("inventory.dropdownSearch")}
                    noResultText={t("inventory.dropdownNoResult")}
                    className="border-slate-300 bg-rose-50/40 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-emerald-800 mb-1">
                    {t("inventory.toWarehouseLabel")}
                  </label>
                  <SearchableSelect
                    options={warehouseOptions}
                    value={trfToWh}
                    onChange={setTrfToWh}
                    placeholder={t("inventory.toWarehousePlaceholder")}
                    searchPlaceholder={t("inventory.dropdownSearch")}
                    noResultText={t("inventory.dropdownNoResult")}
                    className="border-slate-300 bg-emerald-50/40 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    {t("inventory.selectProductLabel")}
                  </label>
                  <SearchableSelect
                    options={productOptions}
                    value={trfProductSku}
                    onChange={setTrfProductSku}
                    placeholder={t("inventory.selectProductPlaceholder")}
                    searchPlaceholder={t("inventory.dropdownSearch")}
                    noResultText={t("inventory.dropdownNoResult")}
                    className="border-slate-300 bg-white focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">
                    {t("inventory.transferQtyLabel")}
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={trfQty}
                    onChange={(e) =>
                      setTrfQty(formatRibuanValue(e.target.value))
                    }
                    placeholder={t("inventory.transferQtyPlaceholder")}
                    className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 text-center font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("inventory.transferNotesLabel")}
                </label>
                <textarea
                  rows={2}
                  maxLength={255}
                  value={trfNotes}
                  onChange={(e) => setTrfNotes(e.target.value)}
                  placeholder={t("inventory.transferNotesPlaceholder")}
                  className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <div className="p-3 bg-blue-50 border border-blue-100 rounded text-xs text-blue-800 font-medium">
                <b>{t("inventory.transferInfoTitle")}</b>{" "}
                {t("inventory.transferInfoDesc")}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowTransfer(false)}
                  className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors"
                >
                  {t("expense.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={savingTrf}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-md"
                >
                  <Repeat className="w-4 h-4" />{" "}
                  {savingTrf
                    ? t("inventory.processing")
                    : t("inventory.processTransferBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}