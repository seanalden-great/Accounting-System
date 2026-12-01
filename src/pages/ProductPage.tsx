// // src/pages/ProductPage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   Package,
//   Printer,
//   Tag,
//   Plus,
//   Search,
//   X,
//   Eye,
//   Edit,
//   Trash2,
//   Info,
//   Save,
// } from "lucide-react";

// type Product = {
//   id: number;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   buy_price: number;
//   sell_price: number;
//   hpp: number;
//   stock: number;
// };

// type Category = { id: number; name: string };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function ProductPage() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);

//   // Modal Tambah/Edit
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [sku, setSku] = useState("");
//   const [name, setName] = useState("");
//   const [category, setCategory] = useState("");
//   const [unit, setUnit] = useState("Pcs");
//   const [saving, setSaving] = useState(false);

//   const authHeaders = (): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   };

//   const fetchProducts = useCallback(async (q: string) => {
//     setLoading(true);
//     try {
//       const qs = q.trim() ? `?search=${encodeURIComponent(q.trim())}` : "";
//       const res = await fetch(`${API_BASE}/products${qs}`, { headers: authHeaders() });
//       const json = await res.json();
//       setProducts(json.data || []);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetch(`${API_BASE}/categories`, { headers: authHeaders() })
//       .then((r) => r.json())
//       .then((j) => setCategories(j.data || []));
//   }, []);

//   // Debounce Live Search (350ms)
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       fetchProducts(search);
//     }, 350);
//     return () => clearTimeout(timer);
//   }, [search, fetchProducts]);

//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setSku("");
//     setName("");
//     setCategory("");
//     setUnit("Pcs");
//   };

//   const openEditModal = (p: Product) => {
//     setModalMode("edit");
//     setEditingId(p.id);
//     setSku(p.sku);
//     setName(p.name);
//     setCategory(p.category || "");
//     setUnit(p.unit || "Pcs");
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);
//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit ? `${API_BASE}/products/${editingId}` : `${API_BASE}/products`;
//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           sku: sku.trim().toUpperCase(),
//           name: name.trim(),
//           category,
//           unit: unit.trim() || "Pcs",
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) throw new Error(json.error || "Gagal menyimpan produk");
//       alert(json.message);
//       setModalMode(null);
//       await fetchProducts(search);
//     } catch (err) {
//       alert(err instanceof Error ? err.message : "Terjadi kesalahan");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (p: Product) => {
//     if (!window.confirm(`Yakin ingin menghapus produk "${p.name}" secara permanen?`)) return;
//     const res = await fetch(`${API_BASE}/products/${p.id}`, {
//       method: "DELETE",
//       headers: authHeaders(),
//     });
//     const json = await res.json();
//     if (!res.ok) return alert(json.error || "Gagal menghapus produk");
//     alert(json.message);
//     await fetchProducts(search);
//   };

//   // --- EKSPOR EXCEL (.xls) & CETAK PDF ---
//   const buildExportHtml = (type: "internal" | "pajak", forPrint: boolean) => {
//     let reportName =
//       type === "pajak" ? "DAFTAR MASTER PRODUK (PAJAK)" : "DAFTAR MASTER PRODUK (INTERNAL)";
//     if (search.trim()) reportName += ` (Pencarian: ${search.trim().toUpperCase()})`;

//     const rowsHtml = products
//       .map(
//         (p, idx) => `<tr>
//         <td style="text-align:center;padding:6px;">${idx + 1}</td>
//         <td style="text-align:center;font-weight:bold;padding:6px;">${p.sku}</td>
//         <td style="font-weight:bold;padding:6px;">${p.name}</td>
//         <td style="text-align:center;padding:6px;">${p.category || "-"}</td>
//         <td style="text-align:center;padding:6px;">${p.unit || "-"}</td>
//         <td style="text-align:right;padding:6px;">${formatRp(p.hpp)}</td>
//         <td style="text-align:center;font-weight:bold;padding:6px;">${p.stock ?? 0}</td>
//       </tr>`
//       )
//       .join("");

//     return `<!DOCTYPE html>
// <html lang="id" ${!forPrint ? 'xmlns:x="urn:schemas-microsoft-com:office:excel"' : ""}>
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Daftar Produk</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 11px; }
//     .header { text-align: center; margin-bottom: 20px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 12px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     @media print { .no-print { display: none; } }
//   </style>
// </head>
// <body ${forPrint ? 'onload="window.print()"' : ""}>
//   ${forPrint ? '<button class="no-print" onclick="window.print()" style="padding:8px 14px;margin-bottom:16px;cursor:pointer;">🖨️ Cetak Dokumen</button>' : ""}
//   <div class="header">
//     <div style="font-size:18px;font-weight:bold;">PT. MEKATATA PERKASA MAKMUR</div>
//     <div style="font-size:14px;font-weight:bold;margin-top:4px;">${reportName}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th style="width:40px;">No.</th>
//         <th style="width:90px;">SKU</th>
//         <th>Nama Produk</th>
//         <th style="width:110px;">Kategori</th>
//         <th style="width:65px;">Satuan</th>
//         <th style="width:110px;">HPP Berjalan</th>
//         <th style="width:80px;">Total Stok</th>
//       </tr>
//     </thead>
//     <tbody>${rowsHtml || '<tr><td colspan="7" style="text-align:center;">Tidak ada data produk ditemukan.</td></tr>'}</tbody>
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
//     a.download = `Produk_${type}.xls`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const handleExportPrint = (type: "internal" | "pajak") => {
//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(buildExportHtml(type, true));
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Package className="w-7 h-7 text-blue-600" /> Daftar Produk
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola data master barang dan jasa Anda</p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
//           {/* Dropdown Ekspor */}
//           <div className="relative group z-20 w-full sm:w-auto">
//             <button
//               type="button"
//               className="w-full sm:w-auto bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Data
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-500 uppercase">
//                 Lap. Internal (Asli)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b"
//               >
//                 Cetak PDF / Layar
//               </button>
//               <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-600 uppercase">
//                 Lap. Pajak (Tax)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700"
//               >
//                 Cetak PDF / Layar
//               </button>
//             </div>
//           </div>

//           <Link
//             to="/categories"
//             className="w-full sm:w-auto bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center justify-center gap-2"
//           >
//             <Tag className="w-4 h-4 text-purple-600" /> Kelola Kategori
//           </Link>

//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm shadow-sm flex items-center justify-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Tambah Master Produk
//           </button>
//         </div>
//       </div>

//       {/* LIVE SEARCH */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Ketik nama produk, kode SKU, atau kategori barang di sini..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 bg-white text-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium"
//             />
//           </div>
//           {search && (
//             <button
//               type="button"
//               onClick={() => setSearch("")}
//               title="Bersihkan Pencarian"
//               className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-bold"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL PRODUK */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1050px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-24">SKU</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Nama Produk</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Kategori</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Satuan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Harga Beli Akhir</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">HPP Berjalan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Harga Jual Acuan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Stok</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">Aksi</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={9} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat data produk...
//                   </td>
//                 </tr>
//               ) : products.length > 0 ? (
//                 products.map((p) => (
//                   <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm font-mono font-medium text-blue-600">{p.sku}</td>
//                     <td className="p-4 text-sm font-bold text-slate-800">{p.name}</td>
//                     <td className="p-4 text-sm">
//                       <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
//                         {p.category || "-"}
//                       </span>
//                     </td>
//                     <td className="p-4 text-sm text-center text-slate-600 font-semibold">
//                       {p.unit || "-"}
//                     </td>
//                     <td className="p-4 text-sm text-slate-600 text-right font-medium">
//                       {formatRp(p.buy_price)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-orange-600 text-right">
//                       {formatRp(p.hpp)}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-indigo-600 text-right">
//                       {formatRp(p.sell_price)}
//                     </td>
//                     <td className="p-4 text-sm text-center">
//                       <span
//                         className={`font-bold text-lg ${
//                           p.stock <= 0 ? "text-red-500" : "text-emerald-600"
//                         }`}
//                       >
//                         {p.stock ?? 0}
//                       </span>
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <Link
//                           to={`/produk/${p.id}`}
//                           title="Lihat Riwayat Kartu Stok & Detail"
//                           className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </Link>
//                         <button
//                           type="button"
//                           onClick={() => openEditModal(p)}
//                           title="Edit Master Produk"
//                           className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg"
//                         >
//                           <Edit className="w-4 h-4" />
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => handleDelete(p)}
//                           title="Hapus Produk"
//                           className="text-red-500 hover:bg-red-100 p-2 rounded-lg"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={9} className="p-10 text-center text-slate-500">
//                     {search
//                       ? `Produk dengan kata kunci "${search}" tidak ditemukan.`
//                       : "Belum ada data Master Produk."}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM PRODUK */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit" ? "Edit Master Produk" : "Tambah Produk Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-red-500"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>
//             <form onSubmit={handleSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   SKU (Kode Barang)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={sku}
//                   onChange={(e) => setSku(e.target.value)}
//                   placeholder="Misal: BRG-001"
//                   className="w-full border border-slate-300 bg-slate-50 rounded-lg p-2.5 text-sm font-mono uppercase"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Produk
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Nama lengkap barang"
//                   className="w-full border border-slate-300 rounded-lg p-2.5 text-sm font-medium"
//                 />
//               </div>
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Kategori
//                   </label>
//                   <select
//                     required
//                     value={category}
//                     onChange={(e) => setCategory(e.target.value)}
//                     className="w-full border border-slate-300 rounded-lg p-2.5 text-sm font-medium text-slate-700 bg-white"
//                   >
//                     <option value="">Pilih Kategori...</option>
//                     {categories.map((c) => (
//                       <option key={c.id} value={c.name}>
//                         {c.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Satuan (Unit)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={unit}
//                     onChange={(e) => setUnit(e.target.value)}
//                     placeholder="Pcs, Kg, Liter"
//                     className="w-full border border-slate-300 rounded-lg p-2.5 text-sm font-medium"
//                   />
//                 </div>
//               </div>
//               <div className="bg-blue-50 text-blue-800 text-xs p-3 rounded-lg border border-blue-100 flex items-start gap-2">
//                 <Info className="w-4 h-4 shrink-0 mt-0.5" />
//                 <p>
//                   <strong>Info ERP:</strong> Stok Awal, HPP, Harga Jual, dan Harga Beli diatur
//                   otomatis melalui modul Pembelian, Penjualan, dan Penyesuaian.
//                 </p>
//               </div>
//               <div className="flex justify-end gap-3 pt-3 border-t">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg text-sm"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" /> {saving ? "Menyimpan..." : "Simpan Master"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/ProductPage.tsx
// import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import {
//   Package,
//   Printer,
//   Tag,
//   Plus,
//   Search,
//   X,
//   Eye,
//   Edit,
//   Trash2,
//   Info,
//   Save,
// } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type ProductWarehouseStock = {
//   id: number;
//   warehouse_id: number;
//   warehouse_name: string;
//   quantity: number;
// };

// type WarehouseHeader = {
//   id: number;
//   name: string;
// };

// type Product = {
//   id: number;
//   sku: string;
//   name: string;
//   category: string;
//   unit: string;
//   buy_price: number;
//   sell_price: number;
//   hpp: number;
//   stock: number;
//   total_stock?: number;
//   stocks?: ProductWarehouseStock[];
// };

// type Category = { id: number; name: string };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const formatRp = (v: number) =>
//   `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function ProductPage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [products, setProducts] = useState<Product[]>([]);
//   const [warehouses, setWarehouses] = useState<WarehouseHeader[]>([]);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [searching, setSearching] = useState(false);

//   const searchInputRef = useRef<HTMLInputElement>(null);

//   // Modal Tambah/Edit
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [sku, setSku] = useState("");
//   const [name, setName] = useState("");
//   const [category, setCategory] = useState("");
//   const [unit, setUnit] = useState("Pcs");
//   const [saving, setSaving] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchProducts = useCallback(
//     async (q: string, isInitial = false) => {
//       if (isInitial) {
//         setLoading(true);
//       } else {
//         setSearching(true);
//       }

//       try {
//         const qs = q.trim() ? `?search=${encodeURIComponent(q.trim())}` : "";
//         const res = await fetch(`${API_BASE}/products${qs}`, {
//           headers: authHeaders(),
//         });
//         const json = await res.json();
//         if (!res.ok) {
//           throw new Error(json.error || "Gagal mengambil data produk.");
//         }
//         setProducts(json.data || []);
//         if (Array.isArray(json.warehouses)) {
//           setWarehouses(json.warehouses);
//         }
//       } catch (err) {
//         Swal.fire({
//           icon: "error",
//           title: "Aksi Gagal!",
//           text:
//             err instanceof Error ? err.message : "Gagal memuat data produk.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//         setSearching(false);
//       }
//     },
//     [authHeaders]
//   );

//   useEffect(() => {
//     fetch(`${API_BASE}/categories`, { headers: authHeaders() })
//       .then((r) => r.json())
//       .then((j) => setCategories(j.data || []))
//       .catch((err) => console.error("Failed loading categories:", err));
//   }, [authHeaders]);

//   // Debounce Live Search (350ms, sama seperti Blade)
//   const isFirstLoad = useRef(true);
//   useEffect(() => {
//     if (isFirstLoad.current) {
//       isFirstLoad.current = false;
//       fetchProducts("", true);
//       return;
//     }

//     const timer = setTimeout(() => {
//       fetchProducts(search, false);
//     }, 350);
//     return () => clearTimeout(timer);
//   }, [search, fetchProducts]);

//   const resetSearch = () => {
//     setSearch("");
//     searchInputRef.current?.focus();
//   };

//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setSku("");
//     setName("");
//     setCategory("");
//     setUnit("Pcs");
//   };

//   const openEditModal = (p: Product) => {
//     setModalMode("edit");
//     setEditingId(p.id);
//     setSku(p.sku);
//     setName(p.name);
//     setCategory(p.category || "");
//     setUnit(p.unit || "Pcs");
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);

//     Swal.fire({
//       title: "Menyimpan Data...",
//       text: "Sistem sedang memproses data master produk Anda.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/products/${editingId}`
//         : `${API_BASE}/products`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           sku: sku.trim().toUpperCase(),
//           name: name.trim(),
//           category,
//           unit: unit.trim() || "Pcs",
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan produk.");
//       }

//       setModalMode(null);
//       await fetchProducts(search, false);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Master Produk berhasil disimpan.",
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
//         timer: 4500,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (p: Product) => {
//     const result = await Swal.fire({
//       title: "Hapus Produk?",
//       html: `Anda yakin ingin menghapus produk <b>"${escapeHtml(
//         p.name
//       )}"</b> secara permanen?<br><br><span class="text-sm text-red-500">Tindakan ini tidak dapat dibatalkan!</span>`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: "Ya, Hapus!",
//       cancelButtonText: "Batal",
//       reverseButtons: true,
//     });

//     if (!result.isConfirmed) return;

//     Swal.fire({
//       title: "Menghapus Data...",
//       text: "Mohon tunggu sebentar.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/products/${p.id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(
//           json.error ||
//             "Gagal menghapus produk. Mungkin produk ini sudah dipakai di transaksi atau masih memiliki sisa stok di Gudang."
//         );
//       }

//       await fetchProducts(search, false);

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Produk berhasil dihapus.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal menghapus produk.",
//         timer: 4500,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   // --- EKSPOR EXCEL (.xls) & CETAK PDF (MATRIKS DINAMIS PER GUDANG) ---
//   const buildExportHtml = (type: "internal" | "pajak", forPrint: boolean) => {
//     let reportName =
//       type === "pajak"
//         ? "DAFTAR MASTER PRODUK (PAJAK)"
//         : "DAFTAR MASTER PRODUK (INTERNAL)";
//     if (search.trim()) {
//       reportName += ` (Pencarian: ${search.trim().toUpperCase()})`;
//     }

//     // Urutkan nama produk A-Z seperti Laravel export()
//     const sortedProducts = [...products].sort((a, b) =>
//       a.name.localeCompare(b.name, "id")
//     );
//     const colspan = 7 + warehouses.length;

//     const whHeadersHtml = warehouses
//       .map(
//         (wh) =>
//           `<th style="padding:${forPrint ? "6px" : "8px"};text-align:center;width:${
//             forPrint ? "80px" : "100px"
//           };">${escapeHtml(wh.name)}</th>`
//       )
//       .join("");

//     const rowsHtml = sortedProducts
//       .map((p, idx) => {
//         const totalStock = p.total_stock ?? 0;
//         const whCellsHtml = warehouses
//           .map((wh) => {
//             const matched = p.stocks?.find((s) => s.warehouse_id === wh.id);
//             const qty = matched ? matched.quantity : 0;
//             return `<td class="center" style="padding:${
//               forPrint ? "6px" : "8px"
//             };text-align:center;">${qty}</td>`;
//           })
//           .join("");

//         return `<tr>
//           <td class="center" style="padding:${forPrint ? "6px" : "8px"};text-align:center;">${
//           idx + 1
//         }</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;font-weight:bold;">${escapeHtml(p.sku)}</td>
//           <td style="padding:${
//             forPrint ? "6px" : "8px"
//           };font-weight:bold;">${escapeHtml(p.name)}</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;">${escapeHtml(p.category || "-")}</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;">${escapeHtml(p.unit || "-")}</td>
//           <td class="right" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:right;">${formatRp(p.hpp)}</td>
//           <td class="center" style="padding:${
//             forPrint ? "6px" : "8px"
//           };text-align:center;font-weight:bold;">${totalStock}</td>
//           ${whCellsHtml}
//         </tr>`;
//       })
//       .join("");

//     if (!forPrint) {
//       // HTML-to-Excel Spoofing persis seperti ProductController::export() Laravel
//       return `<html xmlns:x="urn:schemas-microsoft-com:office:excel">
// <head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head>
// <body>
//   <table border="0" style="font-family: Arial, sans-serif;">
//     <tr><th colspan="${colspan}" style="font-size:16px;font-weight:bold;text-align:center;">PT. MEKATATA PERKASA MAKMUR</th></tr>
//     <tr><th colspan="${colspan}" style="font-size:14px;font-weight:bold;text-align:center;">${escapeHtml(
//         reportName
//       )}</th></tr>
//     <tr><td colspan="${colspan}"></td></tr>
//   </table>
//   <table border="1" style="font-family: Arial, sans-serif; font-size: 12px; border-collapse: collapse;">
//     <thead style="background-color: #e2e8f0;">
//       <tr>
//         <th style="padding:8px;text-align:center;width:50px;">No.</th>
//         <th style="padding:8px;text-align:center;width:100px;">SKU</th>
//         <th style="padding:8px;text-align:center;width:250px;">Nama Produk</th>
//         <th style="padding:8px;text-align:center;width:150px;">Kategori</th>
//         <th style="padding:8px;text-align:center;width:80px;">Satuan</th>
//         <th style="padding:8px;text-align:center;width:120px;">HPP Berjalan</th>
//         <th style="padding:8px;text-align:center;width:100px;">Total Stok</th>
//         ${whHeadersHtml}
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         `<tr><td colspan="${colspan}" style="padding:8px;text-align:center;">Tidak ada data produk ditemukan.</td></tr>`
//       }
//     </tbody>
//   </table>
// </body>
// </html>`;
//     }

//     // Print HTML (persis seperti export_print.blade.php)
//     return `<!DOCTYPE html>
// <html lang="id">
// <head>
//   <meta charset="UTF-8" />
//   <title>Cetak Daftar Produk</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; font-size: 11px; color: #000; background: #fff; }
//     .header { text-align: center; margin-bottom: 25px; }
//     .title { font-size: 18px; font-weight: bold; }
//     .subtitle { font-size: 14px; font-weight: bold; margin-top: 5px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 15px; }
//     th, td { border: 1px solid #333; padding: 6px; }
//     th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
//     .center { text-align: center; }
//     .right { text-align: right; }
//     @media print { .no-print { display: none; } }
//   </style>
// </head>
// <body onload="window.print()">
//   <button class="no-print" onclick="window.print()" style="padding:10px;margin-bottom:20px;cursor:pointer;">🖨️ Cetak Dokumen</button>
//   <div class="header">
//     <div class="title">PT. MEKATATA PERKASA MAKMUR</div>
//     <div class="subtitle">${escapeHtml(reportName)}</div>
//   </div>
//   <table>
//     <thead>
//       <tr>
//         <th style="width:40px;">No.</th>
//         <th style="width:90px;">SKU</th>
//         <th style="width:170px;">Nama Produk</th>
//         <th style="width:100px;">Kategori</th>
//         <th style="width:60px;">Satuan</th>
//         <th style="width:100px;">HPP Berjalan</th>
//         <th style="width:70px;">Total Stok</th>
//         ${whHeadersHtml}
//       </tr>
//     </thead>
//     <tbody>
//       ${
//         rowsHtml ||
//         `<tr><td colspan="${colspan}" class="center">Tidak ada data produk ditemukan.</td></tr>`
//       }
//     </tbody>
//   </table>
// </body>
// </html>`;
//   };

//   const handleExportExcel = (type: "internal" | "pajak") => {
//     const html = buildExportHtml(type, false);
//     const blob = new Blob([html], {
//       type: "application/vnd.ms-excel;charset=utf-8;",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `Produk_${type}.xls`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const handleExportPrint = (type: "internal" | "pajak") => {
//     const win = window.open("", "_blank");
//     if (win) {
//       win.document.open();
//       win.document.write(buildExportHtml(type, true));
//       win.document.close();
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Package className="w-7 h-7 text-blue-600" /> Daftar Produk
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola data master barang dan jasa Anda
//           </p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto mt-4 sm:mt-0">
//           {/* Dropdown Ekspor */}
//           <div className="relative group z-20 w-full sm:w-auto">
//             <button
//               type="button"
//               className="w-full sm:w-auto bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
//             >
//               <Printer className="w-4 h-4" /> Ekspor Data
//             </button>
//             <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
//               <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
//                 Lap. Internal (Asli)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("internal")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b transition-colors"
//               >
//                 Cetak PDF / Layar
//               </button>

//               <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-500 uppercase">
//                 Lap. Pajak (Tax)
//               </div>
//               <button
//                 type="button"
//                 onClick={() => handleExportExcel("pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Unduh Excel (XLS)
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleExportPrint("pajak")}
//                 className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
//               >
//                 Cetak PDF / Layar
//               </button>
//             </div>
//           </div>

//           {canAction("C", "Produk") && (
//             <>
//               <Link
//                 to="/categories"
//                 className="w-full sm:w-auto bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//               >
//                 <Tag className="w-4 h-4 text-purple-600" /> Kelola Kategori
//               </Link>

//               <button
//                 type="button"
//                 onClick={openCreateModal}
//                 className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
//               >
//                 <Plus className="w-4 h-4" /> Tambah Master Produk
//               </button>
//             </>
//           )}
//         </div>
//       </div>

//       {/* FITUR PENCARIAN (LIVE SEARCH) */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <div className="relative flex-1 w-full">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               ref={searchInputRef}
//               type="text"
//               autoComplete="off"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Ketik nama produk, kode SKU, atau kategori barang di sini..."
//               className="w-full pl-10 pr-10 py-2.5 border border-slate-300 bg-white text-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-all"
//             />
//             {searching && (
//               <div className="absolute right-4 top-1/2 -translate-y-1/2">
//                 <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
//               </div>
//             )}
//           </div>
//           {search && (
//             <button
//               type="button"
//               onClick={resetSearch}
//               title="Bersihkan Pencarian"
//               className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-bold transition-colors w-full sm:w-auto flex items-center justify-center"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           )}
//         </div>
//       </div>

//       {/* TABEL DAFTAR PRODUK */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[1050px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-24">
//                   SKU
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Nama Produk
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Kategori
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   Satuan
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   Harga Beli Akhir
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   HPP Berjalan
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">
//                   Harga Jual Acuan
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">
//                   Stok (All Gudang)
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
//                   Aksi
//                 </th>
//               </tr>
//             </thead>
//             <tbody
//               className={`transition-opacity duration-200 ease-in-out ${
//                 searching ? "opacity-40" : "opacity-100"
//               }`}
//             >
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan={9}
//                     className="p-10 text-center text-slate-500 animate-pulse"
//                   >
//                     Memuat data produk...
//                   </td>
//                 </tr>
//               ) : products.length > 0 ? (
//                 products.map((p) => {
//                   const totalStock = p.total_stock ?? 0;
//                   return (
//                     <tr
//                       key={p.id}
//                       className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                     >
//                       <td className="p-4 text-sm font-mono font-medium text-blue-600">
//                         {p.sku}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-slate-800">
//                         {p.name}
//                       </td>
//                       <td className="p-4 text-sm">
//                         <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
//                           {p.category || "-"}
//                         </span>
//                       </td>
//                       <td className="p-4 text-sm text-center text-slate-600 font-semibold">
//                         {p.unit || "-"}
//                       </td>
//                       <td className="p-4 text-sm text-slate-600 text-right font-medium">
//                         {formatRp(p.buy_price)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-orange-600 text-right">
//                         {formatRp(p.hpp)}
//                       </td>
//                       <td className="p-4 text-sm font-bold text-indigo-600 text-right">
//                         {formatRp(p.sell_price)}
//                       </td>
//                       <td className="p-4 text-sm text-center">
//                         <span
//                           className={`font-bold text-lg ${
//                             totalStock <= 0 ? "text-red-500" : "text-emerald-600"
//                           }`}
//                         >
//                           {totalStock}
//                         </span>
//                       </td>
//                       <td className="p-4 text-center">
//                         <div className="flex items-center justify-center gap-2">
//                           <Link
//                             to={`/produk/${p.id}`}
//                             title="Lihat Riwayat Kartu Stok & Detail"
//                             className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-indigo-200"
//                           >
//                             <Eye className="w-4 h-4" />
//                           </Link>

//                           {canAction("U", "Produk") && (
//                             <button
//                               type="button"
//                               onClick={() => openEditModal(p)}
//                               title="Edit Master Produk"
//                               className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
//                             >
//                               <Edit className="w-4 h-4" />
//                             </button>
//                           )}

//                           {canAction("D", "Produk") && (
//                             <button
//                               type="button"
//                               onClick={() => handleDelete(p)}
//                               title="Hapus Produk"
//                               className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan={9} className="p-10 text-center">
//                     <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
//                     <p className="text-slate-500 font-medium">
//                       {search ? (
//                         <>
//                           Produk dengan kata kunci &quot;<b>{search}</b>&quot;
//                           tidak ditemukan.
//                         </>
//                       ) : (
//                         "Belum ada data Master Produk."
//                       )}
//                     </p>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM PRODUK */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit"
//                   ? "Edit Master Produk"
//                   : "Tambah Produk Baru"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-5 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   SKU (Kode Barang)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={50}
//                   value={sku}
//                   onChange={(e) => setSku(e.target.value)}
//                   placeholder="Misal: BRG-001"
//                   className="w-full border border-slate-300 bg-slate-50 text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono uppercase"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Produk
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={150}
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Nama lengkap barang"
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Kategori
//                   </label>
//                   <select
//                     required
//                     value={category}
//                     onChange={(e) => setCategory(e.target.value)}
//                     className="w-full border border-slate-300 bg-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-700"
//                   >
//                     <option value="" disabled>
//                       Pilih Kategori...
//                     </option>
//                     {categories.map((c) => (
//                       <option key={c.id} value={c.name}>
//                         {c.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1">
//                     Satuan (Unit)
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     maxLength={20}
//                     value={unit}
//                     onChange={(e) => setUnit(e.target.value)}
//                     placeholder="Pcs, Kg, Liter"
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
//                   />
//                 </div>
//               </div>

//               <div className="bg-blue-50 text-blue-800 text-xs p-3 rounded-lg border border-blue-100 flex items-start gap-2 mt-4">
//                 <Info className="w-4 h-4 shrink-0 mt-0.5" />
//                 <p>
//                   <strong>Info ERP:</strong> Stok Awal, HPP, Harga Jual, dan
//                   Harga Beli diatur otomatis melalui modul Pembelian, Penjualan,
//                   dan Penyesuaian.
//                 </p>
//               </div>

//               <div className="mt-8 flex justify-end gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg text-sm transition-colors"
//                 >
//                   Batal
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {saving ? "Menyimpan..." : "Simpan Master"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/ProductPage.tsx
import { useEffect, useState, useCallback, useRef, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Printer,
  Tag,
  Plus,
  Search,
  X,
  Eye,
  Edit,
  Trash2,
  Info,
  Save,
} from "lucide-react";
import Swal from "sweetalert2";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";

type ProductWarehouseStock = {
  id: number;
  warehouse_id: number;
  warehouse_name: string;
  quantity: number;
};

type WarehouseHeader = {
  id: number;
  name: string;
};

type Product = {
  id: number;
  sku: string;
  name: string;
  category: string;
  unit: string;
  buy_price: number;
  sell_price: number;
  hpp: number;
  stock: number;
  total_stock?: number;
  stocks?: ProductWarehouseStock[];
};

type Category = { id: number; name: string };

type AuthWithPermissions = {
  canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";

const formatRp = (v: number) =>
  `Rp ${Math.round(Number(v || 0)).toLocaleString("id-ID")}`;

const escapeHtml = (str: string): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export default function ProductPage() {
  const { t } = useLanguage();
  const auth = useAuth() as AuthWithPermissions;
  const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
    typeof auth?.canAction === "function"
      ? auth.canAction(action, moduleName)
      : true;

  const [products, setProducts] = useState<Product[]>([]);
  const [warehouses, setWarehouses] = useState<WarehouseHeader[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [sku, setSku] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [unit, setUnit] = useState("Pcs");
  const [saving, setSaving] = useState(false);

  const authHeaders = useCallback((): HeadersInit => {
    const token = localStorage.getItem("token");
    return {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }, []);

  const fetchProducts = useCallback(
    async (q: string, isInitial = false) => {
      if (isInitial) {
        setLoading(true);
      } else {
        setSearching(true);
      }

      try {
        const qs = q.trim() ? `?search=${encodeURIComponent(q.trim())}` : "";
        const res = await fetch(`${API_BASE}/products${qs}`, {
          headers: authHeaders(),
        });
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || "Gagal mengambil data produk.");
        }
        setProducts(json.data || []);
        if (Array.isArray(json.warehouses)) {
          setWarehouses(json.warehouses);
        }
      } catch (err) {
        Swal.fire({
          icon: "error",
          title: t("expense.swalErrorTitle"),
          text:
            err instanceof Error ? err.message : "Gagal memuat data produk.",
          confirmButtonColor: "#ef4444",
        });
      } finally {
        setLoading(false);
        setSearching(false);
      }
    },
    [authHeaders, t]
  );

  useEffect(() => {
    fetch(`${API_BASE}/categories`, { headers: authHeaders() })
      .then((r) => r.json())
      .then((j) => setCategories(j.data || []))
      .catch((err) => console.error("Failed loading categories:", err));
  }, [authHeaders]);

  const isFirstLoad = useRef(true);
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      fetchProducts("", true);
      return;
    }

    const timer = setTimeout(() => {
      fetchProducts(search, false);
    }, 350);
    return () => clearTimeout(timer);
  }, [search, fetchProducts]);

  const resetSearch = () => {
    setSearch("");
    searchInputRef.current?.focus();
  };

  const openCreateModal = () => {
    setModalMode("create");
    setEditingId(null);
    setSku("");
    setName("");
    setCategory("");
    setUnit("Pcs");
  };

  const openEditModal = (p: Product) => {
    setModalMode("edit");
    setEditingId(p.id);
    setSku(p.sku);
    setName(p.name);
    setCategory(p.category || "");
    setUnit(p.unit || "Pcs");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);

    Swal.fire({
      title: t("product.swalSavingTitle"),
      text: t("product.swalSavingText"),
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const isEdit = modalMode === "edit" && editingId !== null;
      const url = isEdit
        ? `${API_BASE}/products/${editingId}`
        : `${API_BASE}/products`;

      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          sku: sku.trim().toUpperCase(),
          name: name.trim(),
          category,
          unit: unit.trim() || "Pcs",
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal menyimpan produk.");
      }

      setModalMode(null);
      await fetchProducts(search, false);

      Swal.fire({
        icon: "success",
        title: t("expense.swalSuccessTitle"),
        text: json.message || "Master Produk berhasil disimpan.",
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
        timer: 4500,
        timerProgressBar: true,
        showConfirmButton: true,
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p: Product) => {
    const result = await Swal.fire({
      title: t("product.swalDeleteTitle"),
      html: `${escapeHtml(
        t("product.swalDeleteBody", { name: p.name })
      )}<br><br><span class="text-sm text-red-500">${escapeHtml(
        t("product.swalDeleteWarn")
      )}</span>`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#64748b",
      confirmButtonText: t("expense.swalDeleteConfirm"),
      cancelButtonText: t("expense.cancel"),
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    Swal.fire({
      title: t("expense.swalDeletingTitle"),
      text: t("expense.swalDeletingText"),
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const res = await fetch(`${API_BASE}/products/${p.id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(
          json.error ||
            "Gagal menghapus produk. Mungkin produk ini sudah dipakai di transaksi atau masih memiliki sisa stok di Gudang."
        );
      }

      await fetchProducts(search, false);

      Swal.fire({
        icon: "success",
        title: t("expense.swalSuccessTitle"),
        text: json.message || "Produk berhasil dihapus.",
        timer: 3500,
        timerProgressBar: true,
        showConfirmButton: false,
        position: "center",
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: t("expense.swalErrorTitle"),
        text: err instanceof Error ? err.message : "Gagal menghapus produk.",
        timer: 4500,
        timerProgressBar: true,
        showConfirmButton: true,
        confirmButtonColor: "#ef4444",
      });
    }
  };

  const buildExportHtml = (type: "internal" | "pajak", forPrint: boolean) => {
    let reportName =
      type === "pajak"
        ? "DAFTAR MASTER PRODUK (PAJAK)"
        : "DAFTAR MASTER PRODUK (INTERNAL)";
    if (search.trim()) {
      reportName += ` (Pencarian: ${search.trim().toUpperCase()})`;
    }

    const sortedProducts = [...products].sort((a, b) =>
      a.name.localeCompare(b.name, "id")
    );
    const colspan = 7 + warehouses.length;

    const whHeadersHtml = warehouses
      .map(
        (wh) =>
          `<th style="padding:${forPrint ? "6px" : "8px"};text-align:center;width:${
            forPrint ? "80px" : "100px"
          };">${escapeHtml(wh.name)}</th>`
      )
      .join("");

    const rowsHtml = sortedProducts
      .map((p, idx) => {
        const totalStock = p.total_stock ?? 0;
        const whCellsHtml = warehouses
          .map((wh) => {
            const matched = p.stocks?.find((s) => s.warehouse_id === wh.id);
            const qty = matched ? matched.quantity : 0;
            return `<td class="center" style="padding:${
              forPrint ? "6px" : "8px"
            };text-align:center;">${qty}</td>`;
          })
          .join("");

        return `<tr>
          <td class="center" style="padding:${forPrint ? "6px" : "8px"};text-align:center;">${
          idx + 1
        }</td>
          <td class="center" style="padding:${
            forPrint ? "6px" : "8px"
          };text-align:center;font-weight:bold;">${escapeHtml(p.sku)}</td>
          <td style="padding:${
            forPrint ? "6px" : "8px"
          };font-weight:bold;">${escapeHtml(p.name)}</td>
          <td class="center" style="padding:${
            forPrint ? "6px" : "8px"
          };text-align:center;">${escapeHtml(p.category || "-")}</td>
          <td class="center" style="padding:${
            forPrint ? "6px" : "8px"
          };text-align:center;">${escapeHtml(p.unit || "-")}</td>
          <td class="right" style="padding:${
            forPrint ? "6px" : "8px"
          };text-align:right;">${formatRp(p.hpp)}</td>
          <td class="center" style="padding:${
            forPrint ? "6px" : "8px"
          };text-align:center;font-weight:bold;">${totalStock}</td>
          ${whCellsHtml}
        </tr>`;
      })
      .join("");

    if (!forPrint) {
      return `<html xmlns:x="urn:schemas-microsoft-com:office:excel">
<head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head>
<body>
  <table border="0" style="font-family: Arial, sans-serif;">
    <tr><th colspan="${colspan}" style="font-size:16px;font-weight:bold;text-align:center;">PT. MEKATATA PERKASA MAKMUR</th></tr>
    <tr><th colspan="${colspan}" style="font-size:14px;font-weight:bold;text-align:center;">${escapeHtml(
        reportName
      )}</th></tr>
    <tr><td colspan="${colspan}"></td></tr>
  </table>
  <table border="1" style="font-family: Arial, sans-serif; font-size: 12px; border-collapse: collapse;">
    <thead style="background-color: #e2e8f0;">
      <tr>
        <th style="padding:8px;text-align:center;width:50px;">No.</th>
        <th style="padding:8px;text-align:center;width:100px;">SKU</th>
        <th style="padding:8px;text-align:center;width:250px;">Nama Produk</th>
        <th style="padding:8px;text-align:center;width:150px;">Kategori</th>
        <th style="padding:8px;text-align:center;width:80px;">Satuan</th>
        <th style="padding:8px;text-align:center;width:120px;">HPP Berjalan</th>
        <th style="padding:8px;text-align:center;width:100px;">Total Stok</th>
        ${whHeadersHtml}
      </tr>
    </thead>
    <tbody>
      ${
        rowsHtml ||
        `<tr><td colspan="${colspan}" style="padding:8px;text-align:center;">Tidak ada data produk ditemukan.</td></tr>`
      }
    </tbody>
  </table>
</body>
</html>`;
    }

    return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Cetak Daftar Produk</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; font-size: 11px; color: #000; background: #fff; }
    .header { text-align: center; margin-bottom: 25px; }
    .title { font-size: 18px; font-weight: bold; }
    .subtitle { font-size: 14px; font-weight: bold; margin-top: 5px; }
    table { width: 100%; border-collapse: collapse; margin-top: 15px; }
    th, td { border: 1px solid #333; padding: 6px; }
    th { background-color: #f1f5f9; text-align: center; font-weight: bold; }
    .center { text-align: center; }
    .right { text-align: right; }
    @media print { .no-print { display: none; } }
  </style>
</head>
<body onload="window.print()">
  <button class="no-print" onclick="window.print()" style="padding:10px;margin-bottom:20px;cursor:pointer;">🖨️ Cetak Dokumen</button>
  <div class="header">
    <div class="title">PT. MEKATATA PERKASA MAKMUR</div>
    <div class="subtitle">${escapeHtml(reportName)}</div>
  </div>
  <table>
    <thead>
      <tr>
        <th style="width:40px;">No.</th>
        <th style="width:90px;">SKU</th>
        <th style="width:170px;">Nama Produk</th>
        <th style="width:100px;">Kategori</th>
        <th style="width:60px;">Satuan</th>
        <th style="width:100px;">HPP Berjalan</th>
        <th style="width:70px;">Total Stok</th>
        ${whHeadersHtml}
      </tr>
    </thead>
    <tbody>
      ${
        rowsHtml ||
        `<tr><td colspan="${colspan}" class="center">Tidak ada data produk ditemukan.</td></tr>`
      }
    </tbody>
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
    a.download = `Produk_${type}.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPrint = (type: "internal" | "pajak") => {
    const win = window.open("", "_blank");
    if (win) {
      win.document.open();
      win.document.write(buildExportHtml(type, true));
      win.document.close();
    }
  };

  return (
    <div className="space-y-6 pb-10 relative text-slate-800">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <Package className="w-7 h-7 text-blue-600" /> {t("product.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("product.subtitle")}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto mt-4 sm:mt-0">
          <div className="relative group z-20 w-full sm:w-auto">
            <button
              type="button"
              className="w-full sm:w-auto bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4" /> {t("product.exportBtn")}
            </button>
            <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
              <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-400 uppercase">
                {t("expense.internalReport")}
              </div>
              <button
                type="button"
                onClick={() => handleExportExcel("internal")}
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
              >
                {t("product.downloadXls")}
              </button>
              <button
                type="button"
                onClick={() => handleExportPrint("internal")}
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 border-b transition-colors"
              >
                {t("expense.printPdf")}
              </button>

              <div className="px-3 py-2 bg-purple-50 border-b font-bold text-xs text-purple-500 uppercase">
                {t("expense.taxReport")}
              </div>
              <button
                type="button"
                onClick={() => handleExportExcel("pajak")}
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
              >
                {t("product.downloadXls")}
              </button>
              <button
                type="button"
                onClick={() => handleExportPrint("pajak")}
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 font-semibold text-slate-700 transition-colors"
              >
                {t("expense.printPdf")}
              </button>
            </div>
          </div>

          {canAction("C", "Produk") && (
            <>
              <Link
                to="/categories"
                className="w-full sm:w-auto bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <Tag className="w-4 h-4 text-purple-600" />{" "}
                {t("product.manageCategory")}
              </Link>

              <button
                type="button"
                onClick={openCreateModal}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" /> {t("product.addProductBtn")}
              </button>
            </>
          )}
        </div>
      </div>

      {/* FITUR PENCARIAN (LIVE SEARCH) */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              ref={searchInputRef}
              type="text"
              autoComplete="off"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("product.searchPlaceholder")}
              className="w-full pl-10 pr-10 py-2.5 border border-slate-300 bg-white text-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-all"
            />
            {searching && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>
          {search && (
            <button
              type="button"
              onClick={resetSearch}
              title={t("product.clearSearch")}
              className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-bold transition-colors w-full sm:w-auto flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* TABEL DAFTAR PRODUK */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1050px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 text-sm font-semibold text-slate-600 w-24">
                  {t("product.colSku")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600">
                  {t("product.colName")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600">
                  {t("product.colCategory")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center">
                  {t("product.colUnit")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-right">
                  {t("product.colBuyPrice")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-right">
                  {t("product.colHpp")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-right">
                  {t("product.colSellPrice")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center">
                  {t("product.colStock")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
                  {t("product.colAction")}
                </th>
              </tr>
            </thead>
            <tbody
              className={`transition-opacity duration-200 ease-in-out ${
                searching ? "opacity-40" : "opacity-100"
              }`}
            >
              {loading ? (
                <tr>
                  <td
                    colSpan={9}
                    className="p-10 text-center text-slate-500 animate-pulse"
                  >
                    {t("product.loading")}
                  </td>
                </tr>
              ) : products.length > 0 ? (
                products.map((p) => {
                  const totalStock = p.total_stock ?? 0;
                  return (
                    <tr
                      key={p.id}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                    >
                      <td className="p-4 text-sm font-mono font-medium text-blue-600">
                        {p.sku}
                      </td>
                      <td className="p-4 text-sm font-bold text-slate-800">
                        {p.name}
                      </td>
                      <td className="p-4 text-sm">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
                          {p.category || "-"}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-center text-slate-600 font-semibold">
                        {p.unit || "-"}
                      </td>
                      <td className="p-4 text-sm text-slate-600 text-right font-medium">
                        {formatRp(p.buy_price)}
                      </td>
                      <td className="p-4 text-sm font-bold text-orange-600 text-right">
                        {formatRp(p.hpp)}
                      </td>
                      <td className="p-4 text-sm font-bold text-indigo-600 text-right">
                        {formatRp(p.sell_price)}
                      </td>
                      <td className="p-4 text-sm text-center">
                        <span
                          className={`font-bold text-lg ${
                            totalStock <= 0 ? "text-red-500" : "text-emerald-600"
                          }`}
                        >
                          {totalStock}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            to={`/produk/${p.id}`}
                            title={t("product.viewDetail")}
                            className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-indigo-200"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>

                          {canAction("U", "Produk") && (
                            <button
                              type="button"
                              onClick={() => openEditModal(p)}
                              title={t("product.editTitle")}
                              className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                          )}

                          {canAction("D", "Produk") && (
                            <button
                              type="button"
                              onClick={() => handleDelete(p)}
                              title={t("product.deleteTitle")}
                              className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={9} className="p-10 text-center">
                    <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500 font-medium">
                      {search
                        ? t("product.notFoundSearch", { search })
                        : t("product.empty")}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL FORM PRODUK */}
      {modalMode && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all"
          onClick={() => setModalMode(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-blue-600"
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800">
                {modalMode === "edit"
                  ? t("product.modalEditTitle")
                  : t("product.modalCreateTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="text-slate-400 hover:text-red-500 bg-white rounded-full p-1 shadow-sm transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("product.skuLabel")}
                </label>
                <input
                  type="text"
                  required
                  maxLength={50}
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder={t("product.skuPlaceholder")}
                  className="w-full border border-slate-300 bg-slate-50 text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono uppercase"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("product.colName")}
                </label>
                <input
                  type="text"
                  required
                  maxLength={150}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("product.namePlaceholder")}
                  className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t("product.colCategory")}
                  </label>
                  <select
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-slate-300 bg-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-700"
                  >
                    <option value="" disabled>
                      {t("product.selectCategory")}
                    </option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    {t("product.unitLabel")}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={20}
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder={t("product.unitPlaceholder")}
                    className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                  />
                </div>
              </div>

              <div className="bg-blue-50 text-blue-800 text-xs p-3 rounded-lg border border-blue-100 flex items-start gap-2 mt-4">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <p>
                  <strong>{t("product.erpInfoTitle")}</strong>{" "}
                  {t("product.erpInfoDesc")}
                </p>
              </div>

              <div className="mt-8 flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-5 py-2.5 text-slate-600 font-bold hover:bg-slate-100 rounded-lg text-sm transition-colors"
                >
                  {t("expense.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />{" "}
                  {saving ? t("expense.saving") : t("product.saveMaster")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}