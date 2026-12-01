// // src/pages/WarehousesPage.tsx
// import { useState, useEffect, useCallback, type FormEvent } from "react";
// import { Database, Plus, Edit, Trash2, X, Save } from "lucide-react";
// import Swal from "sweetalert2";
// import { useAuth } from "../../contexts/AuthContext";

// type Warehouse = {
//   id: number;
//   code: string;
//   name: string;
//   location: string;
// };

// type AuthWithPermissions = {
//   canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";

// const escapeHtml = (str: string): string =>
//   String(str ?? "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");

// export default function WarehousesPage() {
//   const auth = useAuth() as AuthWithPermissions;
//   const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
//     typeof auth?.canAction === "function"
//       ? auth.canAction(action, moduleName)
//       : true;

//   const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [code, setCode] = useState("");
//   const [name, setName] = useState("");
//   const [location, setLocation] = useState("");
//   const [saving, setSaving] = useState(false);

//   const authHeaders = useCallback((): HeadersInit => {
//     const token = localStorage.getItem("token");
//     return {
//       Accept: "application/json",
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     };
//   }, []);

//   const fetchWarehouses = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(`${API_BASE}/warehouses`, {
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal mengambil data gudang.");
//       }
//       setWarehouses(json.data || []);
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal memuat data gudang.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [authHeaders]);

//   useEffect(() => {
//     fetchWarehouses();
//   }, [fetchWarehouses]);

//   const openModal = (mode: "create" | "edit", wh?: Warehouse) => {
//     if (mode === "edit" && wh) {
//       setModalMode("edit");
//       setEditingId(wh.id);
//       setCode(wh.code);
//       setName(wh.name);
//       setLocation(wh.location || "");
//     } else {
//       setModalMode("create");
//       setEditingId(null);
//       setCode("");
//       setName("");
//       setLocation("");
//     }
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);

//     Swal.fire({
//       title: "Menyimpan Data...",
//       text: "Sistem sedang memproses data master gudang.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const url = isEdit
//         ? `${API_BASE}/warehouses/${editingId}`
//         : `${API_BASE}/warehouses`;

//       const res = await fetch(url, {
//         method: isEdit ? "PUT" : "POST",
//         headers: authHeaders(),
//         body: JSON.stringify({
//           code: code.trim().toUpperCase(),
//           name: name.trim(),
//           location: location.trim(),
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menyimpan data gudang.");
//       }

//       setModalMode(null);
//       await fetchWarehouses();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Data gudang berhasil disimpan.",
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
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (wh: Warehouse) => {
//     if (wh.id === 1) return;

//     const result = await Swal.fire({
//       title: "Hapus Gudang?",
//       html: `Anda yakin ingin menghapus <b>"${escapeHtml(
//         wh.name
//       )}"</b> secara permanen?<br><br><span class="text-sm text-red-500 font-medium">Perhatian: Pastikan tidak ada sisa stok barang di dalam gudang ini sebelum menghapusnya!</span>`,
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
//       title: "Menghapus Gudang...",
//       text: "Mohon tunggu sebentar.",
//       allowOutsideClick: false,
//       showConfirmButton: false,
//       didOpen: () => {
//         Swal.showLoading();
//       },
//     });

//     try {
//       const res = await fetch(`${API_BASE}/warehouses/${wh.id}`, {
//         method: "DELETE",
//         headers: authHeaders(),
//       });
//       const json = await res.json();
//       if (!res.ok) {
//         throw new Error(json.error || "Gagal menghapus gudang.");
//       }

//       await fetchWarehouses();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: json.message || "Gudang berhasil dihapus.",
//         timer: 3500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//         position: "center",
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: err instanceof Error ? err.message : "Gagal menghapus gudang.",
//         timer: 5000,
//         timerProgressBar: true,
//         showConfirmButton: true,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   return (
//     <div className="space-y-6 pb-10 relative text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Database className="w-7 h-7 text-indigo-600" /> Master Data Gudang
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Kelola lokasi gudang dan cabang penyimpanan barang
//           </p>
//         </div>

//         {canAction("C", "Inventori") && (
//           <button
//             type="button"
//             onClick={() => openModal("create")}
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center gap-2"
//           >
//             <Plus className="w-4 h-4" /> Tambah Gudang
//           </button>
//         )}
//       </div>

//       {/* TABEL GUDANG */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse min-w-[700px]">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-16 text-center">
//                   No
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-32">
//                   Kode Gudang
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">
//                   Nama Gudang / Cabang
//                 </th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 w-64">
//                   Lokasi / Alamat Lengkap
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
//                     colSpan={5}
//                     className="p-8 text-center text-slate-500 animate-pulse"
//                   >
//                     Memuat data gudang...
//                   </td>
//                 </tr>
//               ) : warehouses.length > 0 ? (
//                 warehouses.map((wh, index) => (
//                   <tr
//                     key={wh.id}
//                     className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 text-sm text-center font-medium text-slate-500">
//                       {index + 1}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-indigo-600 font-mono">
//                       {wh.code}
//                     </td>
//                     <td className="p-4 text-sm font-bold text-slate-800">
//                       {wh.name}
//                       {wh.id === 1 && (
//                         <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
//                           BAWAAN
//                         </span>
//                       )}
//                     </td>
//                     <td
//                       className="p-4 text-sm text-slate-600 truncate max-w-xs"
//                       title={wh.location || ""}
//                     >
//                       {wh.location || "-"}
//                     </td>
//                     <td className="p-4 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         {canAction("U", "Inventori") && (
//                           <button
//                             type="button"
//                             onClick={() => openModal("edit", wh)}
//                             title="Edit Data Gudang"
//                             className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
//                           >
//                             <Edit className="w-4 h-4" />
//                           </button>
//                         )}

//                         {canAction("D", "Inventori") &&
//                           (wh.id !== 1 ? (
//                             <button
//                               type="button"
//                               onClick={() => handleDelete(wh)}
//                               title="Hapus Gudang"
//                               className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           ) : (
//                             <button
//                               type="button"
//                               disabled
//                               title="Gudang Bawaan tidak dapat dihapus"
//                               className="text-slate-300 p-2 cursor-not-allowed"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           ))}
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={5} className="p-8 text-center text-slate-500">
//                     Belum ada data gudang tercatat.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* MODAL FORM TAMBAH / EDIT GUDANG */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-lg font-bold text-slate-800">
//                 {modalMode === "edit"
//                   ? "Edit Data Gudang"
//                   : "Tambah Gudang Baru"}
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
//                   Kode Gudang
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={50}
//                   value={code}
//                   onChange={(e) => setCode(e.target.value)}
//                   placeholder="Misal: WH-002"
//                   className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-mono uppercase bg-slate-50 text-slate-800"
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
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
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
//                   value={location}
//                   onChange={(e) => setLocation(e.target.value)}
//                   placeholder="Alamat lengkap gudang..."
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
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
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
//                 >
//                   <Save className="w-4 h-4" />{" "}
//                   {saving ? "Menyimpan..." : "Simpan Data"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/WarehousesPage.tsx
import { useState, useEffect, useCallback, type FormEvent } from "react";
import { Database, Plus, Edit, Trash2, X, Save } from "lucide-react";
import Swal from "sweetalert2";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";

type Warehouse = {
  id: number;
  code: string;
  name: string;
  location: string;
};

type AuthWithPermissions = {
  canAction?: (action: "C" | "R" | "U" | "D", moduleName: string) => boolean;
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";

const escapeHtml = (str: string): string =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export default function WarehousesPage() {
  const { t } = useLanguage();
  const auth = useAuth() as AuthWithPermissions;
  const canAction = (action: "C" | "R" | "U" | "D", moduleName: string) =>
    typeof auth?.canAction === "function"
      ? auth.canAction(action, moduleName)
      : true;

  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [saving, setSaving] = useState(false);

  const authHeaders = useCallback((): HeadersInit => {
    const token = localStorage.getItem("token");
    return {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }, []);

  const fetchWarehouses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/warehouses`, {
        headers: authHeaders(),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal mengambil data gudang.");
      }
      setWarehouses(json.data || []);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: t("expense.swalErrorTitle"),
        text: err instanceof Error ? err.message : "Gagal memuat data gudang.",
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setLoading(false);
    }
  }, [authHeaders, t]);

  useEffect(() => {
    fetchWarehouses();
  }, [fetchWarehouses]);

  const openModal = (mode: "create" | "edit", wh?: Warehouse) => {
    if (mode === "edit" && wh) {
      setModalMode("edit");
      setEditingId(wh.id);
      setCode(wh.code);
      setName(wh.name);
      setLocation(wh.location || "");
    } else {
      setModalMode("create");
      setEditingId(null);
      setCode("");
      setName("");
      setLocation("");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);

    Swal.fire({
      title: t("product.swalSavingTitle"),
      text: t("warehouse.swalSavingText"),
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const isEdit = modalMode === "edit" && editingId !== null;
      const url = isEdit
        ? `${API_BASE}/warehouses/${editingId}`
        : `${API_BASE}/warehouses`;

      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          code: code.trim().toUpperCase(),
          name: name.trim(),
          location: location.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal menyimpan data gudang.");
      }

      setModalMode(null);
      await fetchWarehouses();

      Swal.fire({
        icon: "success",
        title: t("expense.swalSuccessTitle"),
        text: json.message || "Data gudang berhasil disimpan.",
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
      setSaving(false);
    }
  };

  const handleDelete = async (wh: Warehouse) => {
    if (wh.id === 1) return;

    const result = await Swal.fire({
      title: t("warehouse.swalDeleteTitle"),
      html: `${escapeHtml(
        t("warehouse.swalDeleteBody", { name: wh.name })
      )}<br><br><span class="text-sm text-red-500 font-medium">${escapeHtml(
        t("warehouse.swalDeleteWarn")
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
      title: t("warehouse.swalDeletingTitle"),
      text: t("expense.swalDeletingText"),
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const res = await fetch(`${API_BASE}/warehouses/${wh.id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal menghapus gudang.");
      }

      await fetchWarehouses();

      Swal.fire({
        icon: "success",
        title: t("expense.swalSuccessTitle"),
        text: json.message || "Gudang berhasil dihapus.",
        timer: 3500,
        timerProgressBar: true,
        showConfirmButton: false,
        position: "center",
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: t("expense.swalErrorTitle"),
        text: err instanceof Error ? err.message : "Gagal menghapus gudang.",
        timer: 5000,
        timerProgressBar: true,
        showConfirmButton: true,
        confirmButtonColor: "#ef4444",
      });
    }
  };

  return (
    <div className="space-y-6 pb-10 relative text-slate-800">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <Database className="w-7 h-7 text-indigo-600" />{" "}
            {t("warehouse.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("warehouse.subtitle")}</p>
        </div>

        {canAction("C", "Inventori") && (
          <button
            type="button"
            onClick={() => openModal("create")}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> {t("warehouse.addBtn")}
          </button>
        )}
      </div>

      {/* TABEL GUDANG */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 text-sm font-semibold text-slate-600 w-16 text-center">
                  {t("warehouse.colNo")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 w-32">
                  {t("warehouse.colCode")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600">
                  {t("warehouse.colName")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 w-64">
                  {t("warehouse.colLocation")}
                </th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center w-28">
                  {t("warehouse.colAction")}
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="p-8 text-center text-slate-500 animate-pulse"
                  >
                    {t("warehouse.loading")}
                  </td>
                </tr>
              ) : warehouses.length > 0 ? (
                warehouses.map((wh, index) => (
                  <tr
                    key={wh.id}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="p-4 text-sm text-center font-medium text-slate-500">
                      {index + 1}
                    </td>
                    <td className="p-4 text-sm font-bold text-indigo-600 font-mono">
                      {wh.code}
                    </td>
                    <td className="p-4 text-sm font-bold text-slate-800">
                      {wh.name}
                      {wh.id === 1 && (
                        <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                          {t("warehouse.defaultBadge")}
                        </span>
                      )}
                    </td>
                    <td
                      className="p-4 text-sm text-slate-600 truncate max-w-xs"
                      title={wh.location || ""}
                    >
                      {wh.location || "-"}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {canAction("U", "Inventori") && (
                          <button
                            type="button"
                            onClick={() => openModal("edit", wh)}
                            title={t("warehouse.editTitle")}
                            className="text-blue-500 hover:bg-blue-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-blue-200"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}

                        {canAction("D", "Inventori") &&
                          (wh.id !== 1 ? (
                            <button
                              type="button"
                              onClick={() => handleDelete(wh)}
                              title={t("warehouse.deleteTitle")}
                              className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition-colors shadow-sm border border-transparent hover:border-red-200"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled
                              title={t("warehouse.cantDeleteDefault")}
                              className="text-slate-300 p-2 cursor-not-allowed"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          ))}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    {t("warehouse.empty")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL FORM TAMBAH / EDIT GUDANG */}
      {modalMode && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setModalMode(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col border-t-4 border-indigo-600"
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800">
                {modalMode === "edit"
                  ? t("warehouse.modalEditTitle")
                  : t("warehouse.modalCreateTitle")}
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
                  {t("warehouse.colCode")}
                </label>
                <input
                  type="text"
                  required
                  maxLength={50}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder={t("warehouse.codePlaceholder")}
                  className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-mono uppercase bg-slate-50 text-slate-800"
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
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={t("warehouse.locationPlaceholder")}
                  className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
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
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />{" "}
                  {saving ? t("expense.saving") : t("warehouse.saveBtn")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}