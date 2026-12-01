// // src/pages/Settings.tsx
// import { useState, useEffect } from "react";
// import api from "../lib/axios";
// import { Settings, Save, Loader2, Building2, MapPin, Phone, Mail, Percent } from "lucide-react";

// export default function SettingPage() {
//   const [isLoading, setIsLoading] = useState(true);
//   const [isSaving, setIsSaving] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     address: "",
//     phone: "",
//     email: "",
//     tax_rate: 11.0
//   });

//   useEffect(() => {
//     const fetchSettings = async () => {
//       setIsLoading(true);
//       try {
//         const res = await api.get('/settings');
//         if (res.data.data) {
//           setFormData(res.data.data);
//         }
//       } catch (error) {
//         console.error("Gagal mengambil pengaturan:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchSettings();
//   }, []);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSaving(true);
//     try {
//       await api.put('/settings', {
//         ...formData,
//         tax_rate: Number(formData.tax_rate)
//       });
//       alert("Pengaturan perusahaan berhasil disimpan!");
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal menyimpan pengaturan");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   if (isLoading) return <div className="p-10 text-center text-slate-500">Memuat profil perusahaan...</div>;

//   return (
//     <div className="space-y-6 pb-10 max-w-4xl">
//       <div className="flex justify-between items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Settings className="text-slate-600" size={28} /> Pengaturan Sistem
//           </h1>
//           <p className="text-slate-500 mt-1">Kelola profil perusahaan dan konfigurasi dasar aplikasi ERP Anda</p>
//         </div>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <form onSubmit={handleSubmit} className="divide-y divide-slate-100">
          
//           <div className="p-6 md:p-8">
//             <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
//               <Building2 size={20} className="text-slate-400" /> Profil Perusahaan
//             </h3>
            
//             <div className="space-y-5 max-w-2xl">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Nama Perusahaan</label>
//                 <input type="text" required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
//                   value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                 <div>
//                   <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1"><Phone size={14}/> Nomor Telepon</label>
//                   <input type="text" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
//                     value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
//                 </div>
//                 <div>
//                   <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1"><Mail size={14}/> Email Resmi</label>
//                   <input type="email" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
//                     value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
//                 </div>
//               </div>

//               <div>
//                 <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1"><MapPin size={14}/> Alamat Lengkap</label>
//                 <textarea rows={3} className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//                   value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
//               </div>
//             </div>
//           </div>

//           <div className="p-6 md:p-8 bg-slate-50">
//             <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
//               <Percent size={20} className="text-slate-400" /> Konfigurasi Keuangan
//             </h3>
//             <div className="max-w-xs">
//               <label className="block text-sm font-semibold text-slate-700 mb-1">Pajak Pertambahan Nilai (PPN) %</label>
//               <div className="relative">
//                 <input type="number" step="0.1" required className="w-full pl-4 pr-10 py-2.5 border border-slate-300 rounded-lg font-bold outline-none focus:ring-2 focus:ring-blue-500"
//                   value={formData.tax_rate} onChange={(e) => setFormData({...formData, tax_rate: Number(e.target.value)})} />
//                 <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">%</span>
//               </div>
//               <p className="text-xs text-slate-500 mt-2">Nilai ini akan dijadikan default saat mencetak tagihan ke pelanggan.</p>
//             </div>
//           </div>

//           <div className="p-5 flex justify-end gap-3 bg-white">
//             <button type="submit" disabled={isSaving} className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors">
//               {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
//               Simpan Pengaturan
//             </button>
//           </div>

//         </form>
//       </div>
//     </div>
//   );
// }

// // src/pages/Settings.tsx
// import { useState, useEffect, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import Swal from "sweetalert2";
// import api from "../lib/axios";
// import {
//   Settings,
//   Save,
//   Loader2,
//   Briefcase,
//   MapPin,
//   Phone,
//   Mail,
//   Percent,
//   PieChart,
//   Users,
//   Shield,
//   Lock,
//   Database,
//   ChevronRight,
// } from "lucide-react";

// type SystemStats = {
//   total_users: number;
//   admin_count: number;
//   staff_count: number;
//   db_size: number | string;
// };

// export default function SettingPage() {
//   const [isLoading, setIsLoading] = useState(true);
//   const [isSaving, setIsSaving] = useState(false);

//   const [formData, setFormData] = useState({
//     name: "",
//     address: "",
//     phone: "",
//     email: "",
//     tax_rate: 11.0,
//   });

//   const [stats, setStats] = useState<SystemStats>({
//     total_users: 0,
//     admin_count: 0,
//     staff_count: 0,
//     db_size: "N/A",
//   });

//   useEffect(() => {
//     const fetchSettings = async () => {
//       setIsLoading(true);
//       try {
//         const res = await api.get("/settings");
//         if (res.data.data) {
//           setFormData({
//             name: res.data.data.name || "",
//             address: res.data.data.address || "",
//             phone: res.data.data.phone || "",
//             email: res.data.data.email || "",
//             tax_rate: Number(res.data.data.tax_rate ?? 11.0),
//           });
//         }
//         if (res.data.stats) {
//           setStats(res.data.stats);
//         }
//       } catch (error) {
//         console.error("Gagal mengambil pengaturan:", error);
//         Swal.fire({
//           icon: "error",
//           title: "Gagal Memuat",
//           text: "Tidak dapat mengambil konfigurasi sistem dari server.",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchSettings();
//   }, []);

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setIsSaving(true);
//     try {
//       const res = await api.put("/settings", {
//         ...formData,
//         tax_rate: Number(formData.tax_rate),
//       });

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: res.data.message || "Profil Perusahaan berhasil diperbarui!",
//         timer: 3000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errMsg =
//         (error as { response?: { data?: { error?: string } } })?.response?.data
//           ?.error || "Gagal menyimpan pengaturan.";
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: errMsg,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="p-10 text-center text-slate-500 animate-pulse">
//         Memuat profil perusahaan &amp; statistik sistem...
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 max-w-5xl mx-auto md:mx-0 text-slate-800">
//       {/* HEADER & PUSAT KENDALI */}
//       <div className="flex flex-col md:flex-row gap-6">
//         {/* Teks Header + Dasbor Mini Statistik Sistem */}
//         <div className="flex-1">
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Settings className="text-slate-600 w-8 h-8" /> Pengaturan Sistem
//           </h1>
//           <p className="text-slate-500 mt-1 mb-6">
//             Kelola profil perusahaan, konfigurasi finansial, dan otoritas
//             pengguna sistem ERP Anda.
//           </p>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
//               <div className="p-3 bg-blue-50 text-blue-600 rounded-lg shrink-0">
//                 <Users className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">
//                   Total Pengguna
//                 </p>
//                 <h4 className="text-xl font-black text-slate-800 leading-none">
//                   {stats.total_users}{" "}
//                   <span className="text-[10px] font-medium text-slate-400 ml-1">
//                     Akun Terdaftar
//                   </span>
//                 </h4>
//               </div>
//             </div>

//             <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
//               <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
//                 <Shield className="w-5 h-5" />
//               </div>
//               <div>
//                 <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">
//                   Administrator
//                 </p>
//                 <h4 className="text-xl font-black text-slate-800 leading-none">
//                   {stats.admin_count}{" "}
//                   <span className="text-[10px] font-medium text-slate-400 ml-1">
//                     Memiliki Akses Penuh
//                   </span>
//                 </h4>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Panel Akses Cepat (Navigasi Pengaturan) */}
//         <div className="w-full md:w-72 shrink-0 flex flex-col gap-3">
//           <Link
//             to="/settings/users"
//             className="group bg-white border border-slate-200 hover:border-blue-300 p-4 rounded-xl shadow-sm flex justify-between items-center transition-all hover:shadow-md"
//           >
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
//                 <Users className="w-4 h-4" />
//               </div>
//               <div>
//                 <p className="font-bold text-slate-800 text-sm group-hover:text-blue-700 transition-colors">
//                   Daftar Pengguna
//                 </p>
//                 <p className="text-[10px] text-slate-500">
//                   Kelola {stats.total_users} staf terdaftar
//                 </p>
//               </div>
//             </div>
//             <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
//           </Link>

//           <Link
//             to="/settings/roles"
//             className="group bg-white border border-slate-200 hover:border-emerald-300 p-4 rounded-xl shadow-sm flex justify-between items-center transition-all hover:shadow-md"
//           >
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
//                 <Lock className="w-4 h-4" />
//               </div>
//               <div>
//                 <p className="font-bold text-slate-800 text-sm group-hover:text-emerald-700 transition-colors">
//                   Matriks Hak Akses
//                 </p>
//                 <p className="text-[10px] text-slate-500">
//                   Otorisasi Role (RBAC)
//                 </p>
//               </div>
//             </div>
//             <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
//           </Link>

//           <div className="bg-slate-800 p-4 rounded-xl shadow-sm flex justify-between items-center text-white">
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-slate-700 text-slate-300 rounded-lg">
//                 <Database className="w-4 h-4" />
//               </div>
//               <div>
//                 <p className="font-bold text-sm">Ukuran Database</p>
//                 <p className="text-[10px] text-slate-400">
//                   Server MySQL Aktif
//                 </p>
//               </div>
//             </div>
//             <span className="font-black text-sm">
//               {typeof stats.db_size === "number"
//                 ? `${stats.db_size} MB`
//                 : stats.db_size}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* FORM PENGATURAN UTAMA */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-2">
//         <form onSubmit={handleSubmit} className="divide-y divide-slate-100">
//           {/* Bagian Identitas Perusahaan */}
//           <div className="p-6 md:p-8">
//             <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
//               <Briefcase className="w-5 h-5 text-slate-400" /> Identitas &amp;
//               Kontak Perusahaan
//             </h3>

//             <div className="space-y-5 max-w-3xl">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   Nama Perusahaan (Akan tercetak di semua kop surat)
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   maxLength={100}
//                   value={formData.name}
//                   onChange={(e) =>
//                     setFormData({ ...formData, name: e.target.value })
//                   }
//                   className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 font-bold text-slate-800"
//                 />
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                 <div>
//                   <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1">
//                     <Phone className="w-3.5 h-3.5 text-slate-400" /> Nomor
//                     Telepon Resmi
//                   </label>
//                   <input
//                     type="text"
//                     maxLength={20}
//                     placeholder="Cth: (021) 1234567"
//                     value={formData.phone}
//                     onChange={(e) =>
//                       setFormData({ ...formData, phone: e.target.value })
//                     }
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1">
//                     <Mail className="w-3.5 h-3.5 text-slate-400" /> Email Utama
//                   </label>
//                   <input
//                     type="email"
//                     maxLength={100}
//                     placeholder="admin@perusahaan.com"
//                     value={formData.email}
//                     onChange={(e) =>
//                       setFormData({ ...formData, email: e.target.value })
//                     }
//                     className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1">
//                   <MapPin className="w-3.5 h-3.5 text-slate-400" /> Alamat
//                   Lengkap
//                 </label>
//                 <textarea
//                   rows={3}
//                   placeholder="Masukkan alamat lengkap beserta kode pos..."
//                   value={formData.address}
//                   onChange={(e) =>
//                     setFormData({ ...formData, address: e.target.value })
//                   }
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Bagian Konfigurasi Finansial */}
//           <div className="p-6 md:p-8 bg-slate-50/50">
//             <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
//               <Percent className="w-5 h-5 text-slate-400" /> Parameter Finansial
//               Default
//             </h3>

//             <div className="max-w-sm bg-white p-5 border border-slate-200 rounded-xl shadow-sm">
//               <label className="block text-sm font-bold text-slate-700 mb-2">
//                 Tarif PPN (Pajak Pertambahan Nilai)
//               </label>
//               <div className="relative">
//                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                   <PieChart className="w-4 h-4 text-slate-400" />
//                 </div>
//                 <input
//                   type="number"
//                   step="0.1"
//                   min={0}
//                   required
//                   value={formData.tax_rate}
//                   onChange={(e) =>
//                     setFormData({
//                       ...formData,
//                       tax_rate: Number(e.target.value),
//                     })
//                   }
//                   className="w-full pl-12 pr-10 py-3 border border-slate-300 bg-white rounded-lg font-black text-lg text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 />
//                 <span className="absolute right-4 top-1/2 -translate-y-1/2 font-black text-slate-400 text-lg">
//                   %
//                 </span>
//               </div>
//               <p className="text-[11px] text-slate-500 mt-3 font-medium leading-relaxed">
//                 Nilai ini akan dijadikan default saat tim Sales membuat
//                 penawaran atau tim Purchasing mencatat draf belanja. Sesuai
//                 aturan DJP terbaru.
//               </p>
//             </div>
//           </div>

//           {/* Footer Simpan */}
//           <div className="p-5 flex justify-end gap-3 bg-white">
//             <button
//               type="submit"
//               disabled={isSaving}
//               className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer"
//             >
//               {isSaving ? (
//                 <Loader2 className="w-4 h-4 animate-spin" />
//               ) : (
//                 <Save className="w-4 h-4" />
//               )}
//               {isSaving ? "Menyimpan..." : "Simpan Pengaturan Sistem"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// src/pages/Settings.tsx
import { useState, useEffect, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../lib/axios";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  Settings,
  Save,
  Loader2,
  Briefcase,
  MapPin,
  Phone,
  Mail,
  Percent,
  PieChart,
  Users,
  Shield,
  Lock,
  Database,
  ChevronRight,
} from "lucide-react";

type SystemStats = {
  total_users: number;
  admin_count: number;
  staff_count: number;
  db_size: number | string;
};

export default function SettingPage() {
  const { t } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
    tax_rate: 11.0,
  });

  const [stats, setStats] = useState<SystemStats>({
    total_users: 0,
    admin_count: 0,
    staff_count: 0,
    db_size: "N/A",
  });

  useEffect(() => {
    const fetchSettings = async () => {
      setIsLoading(true);
      try {
        const res = await api.get("/settings");
        if (res.data.data) {
          setFormData({
            name: res.data.data.name || "",
            address: res.data.data.address || "",
            phone: res.data.data.phone || "",
            email: res.data.data.email || "",
            tax_rate: Number(res.data.data.tax_rate ?? 11.0),
          });
        }
        if (res.data.stats) {
          setStats(res.data.stats);
        }
      } catch (error) {
        console.error("Gagal mengambil pengaturan:", error);
        Swal.fire({
          icon: "error",
          title: t("settings.swalLoadFailTitle"),
          text: t("settings.swalLoadFailText"),
          confirmButtonColor: "#ef4444",
        });
      } finally {
        setIsLoading(false);
      }
    };
    fetchSettings();
  }, [t]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await api.put("/settings", {
        ...formData,
        tax_rate: Number(formData.tax_rate),
      });

      Swal.fire({
        icon: "success",
        title: t("settings.swalSuccessTitle"),
        text: res.data.message || t("settings.swalSuccessText"),
        timer: 3000,
        timerProgressBar: true,
        showConfirmButton: false,
      });
    } catch (error: unknown) {
      const errMsg =
        (error as { response?: { data?: { error?: string } } })?.response?.data
          ?.error || t("settings.swalSaveFailText");
      Swal.fire({
        icon: "error",
        title: t("settings.swalErrorTitle"),
        text: errMsg,
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-10 text-center text-slate-500 animate-pulse">
        {t("settings.loading")}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10 max-w-5xl mx-auto md:mx-0 text-slate-800">
      {/* HEADER & PUSAT KENDALI */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <Settings className="text-slate-600 w-8 h-8" /> {t("settings.title")}
          </h1>
          <p className="text-slate-500 mt-1 mb-6">{t("settings.subtitle")}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">
                  {t("settings.totalUsers")}
                </p>
                <h4 className="text-xl font-black text-slate-800 leading-none">
                  {stats.total_users}{" "}
                  <span className="text-[10px] font-medium text-slate-400 ml-1">
                    {t("settings.registeredAccounts")}
                  </span>
                </h4>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">
                  {t("settings.administrator")}
                </p>
                <h4 className="text-xl font-black text-slate-800 leading-none">
                  {stats.admin_count}{" "}
                  <span className="text-[10px] font-medium text-slate-400 ml-1">
                    {t("settings.fullAccess")}
                  </span>
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* Panel Akses Cepat */}
        <div className="w-full md:w-72 shrink-0 flex flex-col gap-3">
          <Link
            to="/settings/users"
            className="group bg-white border border-slate-200 hover:border-blue-300 p-4 rounded-xl shadow-sm flex justify-between items-center transition-all hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm group-hover:text-blue-700 transition-colors">
                  {t("settings.usersListTitle")}
                </p>
                <p className="text-[10px] text-slate-500">
                  {t("settings.manageStaffCount", { count: stats.total_users })}
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            to="/settings/roles"
            className="group bg-white border border-slate-200 hover:border-emerald-300 p-4 rounded-xl shadow-sm flex justify-between items-center transition-all hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm group-hover:text-emerald-700 transition-colors">
                  {t("settings.roleMatrixTitle")}
                </p>
                <p className="text-[10px] text-slate-500">
                  {t("settings.roleMatrixSub")}
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </Link>

          <div className="bg-slate-800 p-4 rounded-xl shadow-sm flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-700 text-slate-300 rounded-lg">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-sm">{t("settings.dbSizeTitle")}</p>
                <p className="text-[10px] text-slate-400">
                  {t("settings.dbServerSub")}
                </p>
              </div>
            </div>
            <span className="font-black text-sm">
              {typeof stats.db_size === "number"
                ? `${stats.db_size} MB`
                : stats.db_size}
            </span>
          </div>
        </div>
      </div>

      {/* FORM PENGATURAN UTAMA */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-2">
        <form onSubmit={handleSubmit} className="divide-y divide-slate-100">
          <div className="p-6 md:p-8">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-slate-400" />{" "}
              {t("settings.companyIdentity")}
            </h3>

            <div className="space-y-5 max-w-3xl">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("settings.companyNameLabel")}
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 font-bold text-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />{" "}
                    {t("settings.officialPhoneLabel")}
                  </label>
                  <input
                    type="text"
                    maxLength={20}
                    placeholder={t("settings.officialPhonePlaceholder")}
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />{" "}
                    {t("settings.primaryEmailLabel")}
                  </label>
                  <input
                    type="email"
                    maxLength={100}
                    placeholder={t("settings.primaryEmailPlaceholder")}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />{" "}
                  {t("settings.fullAddressLabel")}
                </label>
                <textarea
                  rows={3}
                  placeholder={t("settings.fullAddressPlaceholder")}
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 bg-slate-50/50">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Percent className="w-5 h-5 text-slate-400" />{" "}
              {t("settings.financialParamsTitle")}
            </h3>

            <div className="max-w-sm bg-white p-5 border border-slate-200 rounded-xl shadow-sm">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                {t("settings.vatRateLabel")}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <PieChart className="w-4 h-4 text-slate-400" />
                </div>
                <input
                  type="number"
                  step="0.1"
                  min={0}
                  required
                  value={formData.tax_rate}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      tax_rate: Number(e.target.value),
                    })
                  }
                  className="w-full pl-12 pr-10 py-3 border border-slate-300 bg-white rounded-lg font-black text-lg text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 font-black text-slate-400 text-lg">
                  %
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-3 font-medium leading-relaxed">
                {t("settings.vatRateDesc")}
              </p>
            </div>
          </div>

          <div className="p-5 flex justify-end gap-3 bg-white">
            <button
              type="submit"
              disabled={isSaving}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {isSaving ? t("settings.saving") : t("settings.saveBtn")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}