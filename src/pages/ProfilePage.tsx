// // src/pages/ProfilePage.tsx
// import { useEffect, useState, useCallback, type FormEvent } from "react";
// import Swal from "sweetalert2";
// import api from "../lib/axios";
// import {
//   User as UserIcon,
//   Mail,
//   AlertCircle,
//   Activity,
//   Smartphone,
//   Monitor,
//   Info,
//   Save,
//   Loader2,
// } from "lucide-react";

// type ProfileUser = {
//   id: number;
//   name: string;
//   full_name: string;
//   username: string;
//   email: string;
//   phone: string;
//   role: string;
//   email_notifications: boolean;
// };

// type LoginActivityLog = {
//   id: number;
//   user_id: number;
//   ip_address: string;
//   user_agent: string;
//   created_at: string;
// };

// const formatDateTimeWIB = (isoString: string): string => {
//   if (!isoString) return "-";
//   const d = new Date(isoString);
//   if (Number.isNaN(d.getTime())) return isoString;
//   const formatted = d.toLocaleString("id-ID", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//     timeZone: "Asia/Jakarta",
//   });
//   return `${formatted.replace(".", ":")} WIB`;
// };

// const isMobileUserAgent = (ua: string): boolean => {
//   const lower = (ua || "").toLowerCase();
//   return (
//     lower.includes("mobile") ||
//     lower.includes("android") ||
//     lower.includes("iphone")
//   );
// };

// export default function ProfilePage() {
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const [role, setRole] = useState("Staff");
//   const [fullName, setFullName] = useState("");
//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [email, setEmail] = useState("");
//   const [username, setUsername] = useState("");
//   const [emailNotifications, setEmailNotifications] = useState(true);

//   const [password, setPassword] = useState("");
//   const [passwordConfirmation, setPasswordConfirmation] = useState("");
//   const [validationErrors, setValidationErrors] = useState<string[]>([]);

//   const [loginLogs, setLoginLogs] = useState<LoginActivityLog[]>([]);

//   const fetchProfile = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/profile");
//       const u: ProfileUser | undefined = res.data.user;
//       if (u) {
//         setRole(u.role || "Staff");
//         setFullName(u.full_name || "");
//         setName(u.name || "");
//         setPhone(u.phone || "");
//         setEmail(u.email || "");
//         setUsername(u.username || "");
//         setEmailNotifications(
//           u.email_notifications !== undefined ? Boolean(u.email_notifications) : true
//         );
//       }
//       setLoginLogs(res.data.login_logs || []);
//     } catch (err) {
//       console.error("Gagal memuat profil:", err);
//       Swal.fire({
//         icon: "error",
//         title: "Gagal Memuat Profil",
//         text: "Tidak dapat mengambil data profil dari server.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProfile();
//   }, [fetchProfile]);

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();

//     // Validasi sisi client agar sama dengan aturan Laravel
//     const errs: string[] = [];
//     if (!name.trim()) errs.push("Nama Panggilan (Display) wajib diisi.");
//     if (!username.trim()) errs.push("Username wajib diisi.");
//     if (password) {
//       if (password.length < 6) {
//         errs.push("Kata sandi baru minimal 6 karakter.");
//       }
//       if (password !== passwordConfirmation) {
//         errs.push("Konfirmasi kata sandi baru tidak cocok.");
//       }
//     }

//     if (errs.length > 0) {
//       setValidationErrors(errs);
//       return;
//     }

//     setValidationErrors([]);
//     setSaving(true);

//     try {
//       const res = await api.put("/profile", {
//         full_name: fullName.trim(),
//         name: name.trim(),
//         username: username.trim(),
//         email: email.trim(),
//         phone: phone.trim(),
//         email_notifications: emailNotifications,
//         password: password || "",
//         password_confirmation: passwordConfirmation || "",
//       });

//       // Sinkronkan token (jika username berubah) & data user di localStorage
//       if (res.data.token) {
//         localStorage.setItem("token", res.data.token);
//       }
//       if (res.data.user) {
//         localStorage.setItem("user", JSON.stringify(res.data.user));
//       }

//       setPassword("");
//       setPasswordConfirmation("");

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           res.data.message ||
//           "Data profil dan keamanan berhasil diperbarui!",
//         timer: 3000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errData = (
//         error as {
//           response?: { data?: { error?: string; errors?: string[] } };
//         }
//       )?.response?.data;

//       if (errData?.errors && errData.errors.length > 0) {
//         setValidationErrors(errData.errors);
//       } else if (errData?.error) {
//         setValidationErrors([errData.error]);
//       } else {
//         setValidationErrors(["Gagal memperbarui profil. Coba lagi."]);
//       }

//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: errData?.error || "Gagal menyimpan perubahan profil.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="p-10 text-center text-slate-500 animate-pulse">
//         Memuat pengaturan profil...
//       </div>
//     );
//   }

//   const displayName = fullName || name || username || "User";
//   const avatarInitial = displayName.charAt(0).toUpperCase();

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       {/* HEADER */}
//       <div>
//         <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//           <UserIcon className="w-7 h-7 text-blue-600" /> Pengaturan Profil
//         </h1>
//         <p className="text-slate-500 mt-1">
//           Kelola data personal, akses, dan kata sandi akun Anda
//         </p>
//       </div>

//       {/* KARTU UTAMA PROFIL */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-4xl">
//         {/* Identitas Header */}
//         <div className="flex items-center gap-4 p-6 border-b border-slate-200 bg-slate-50">
//           <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl uppercase shadow-md shrink-0">
//             {avatarInitial}
//           </div>
//           <div>
//             <h2 className="text-xl font-bold text-slate-800">{displayName}</h2>
//             <p className="text-sm font-semibold text-slate-500">
//               {role || "Staff"} / {username}
//             </p>
//           </div>
//         </div>

//         <form onSubmit={handleSubmit} className="p-6 md:p-8">
//           {/* Bagian Data Personal */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">
//             Informasi Personal
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Nama Lengkap
//               </label>
//               <input
//                 type="text"
//                 maxLength={255}
//                 value={fullName}
//                 onChange={(e) => setFullName(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Nama Panggilan (Display)
//               </label>
//               <input
//                 type="text"
//                 required
//                 maxLength={255}
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Nomor Telepon / WA
//               </label>
//               <input
//                 type="text"
//                 maxLength={50}
//                 placeholder="08..."
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Alamat Email
//               </label>
//               <input
//                 type="email"
//                 maxLength={255}
//                 placeholder="email@contoh.com"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//               />
//             </div>
//           </div>

//           {/* Bagian Data Kredensial */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">
//             Kredensial &amp; Keamanan
//           </h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Username (Untuk Login)
//               </label>
//               <input
//                 type="text"
//                 required
//                 maxLength={255}
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-50 text-slate-800 font-bold"
//               />
//             </div>
//           </div>

//           {/* Bagian Preferensi Sistem & Notifikasi */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 mt-8">
//             Preferensi Sistem
//           </h3>

//           <div className="bg-white border border-slate-200 p-5 rounded-lg mb-8 shadow-sm flex items-center justify-between gap-4 hover:border-blue-300 transition-colors">
//             <div>
//               <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
//                 <Mail className="w-4 h-4 text-blue-600" /> Terima Notifikasi
//                 Email
//               </h4>
//               <p className="text-xs text-slate-500 mt-1 max-w-lg">
//                 Izinkan sistem ERP mengirimkan pengingat (seperti tagihan jatuh
//                 tempo, butuh persetujuan, atau peringatan keamanan) langsung ke
//                 kotak masuk email Anda.
//               </p>
//             </div>

//             {/* Toggle Switch */}
//             <label className="relative inline-flex items-center cursor-pointer shrink-0">
//               <input
//                 type="checkbox"
//                 checked={emailNotifications}
//                 onChange={(e) => setEmailNotifications(e.target.checked)}
//                 className="sr-only peer"
//               />
//               <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
//             </label>
//           </div>

//           {/* Ganti Kata Sandi */}
//           <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-6">
//             <p className="text-sm text-yellow-800 font-semibold mb-3 flex items-center gap-2">
//               <AlertCircle className="w-4 h-4 shrink-0" /> Ganti Kata Sandi
//               (Kosongkan jika tidak ingin mengubah sandi)
//             </p>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <input
//                   type="password"
//                   autoComplete="new-password"
//                   placeholder="Kata Sandi Baru (Min. 6 Karakter)"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full border border-yellow-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 transition-all text-sm"
//                 />
//               </div>
//               <div>
//                 <input
//                   type="password"
//                   autoComplete="new-password"
//                   placeholder="Ulangi Kata Sandi Baru"
//                   value={passwordConfirmation}
//                   onChange={(e) => setPasswordConfirmation(e.target.value)}
//                   className="w-full border border-yellow-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 transition-all text-sm"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Validasi Error Form */}
//           {validationErrors.length > 0 && (
//             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
//               <ul className="list-disc list-inside text-sm font-medium space-y-1">
//                 {validationErrors.map((err, idx) => (
//                   <li key={idx}>{err}</li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* RIWAYAT AKTIVITAS LOGIN TERAKHIR */}
//           <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 mt-10 flex items-center gap-2">
//             <Activity className="w-5 h-5 text-slate-500" /> Aktivitas Login
//             Anda Terakhir
//           </h3>

//           <div className="bg-white border border-slate-200 rounded-lg overflow-hidden mb-4 shadow-sm">
//             <div className="overflow-x-auto">
//               <table className="w-full text-left border-collapse">
//                 <thead className="bg-slate-50 border-b border-slate-200">
//                   <tr>
//                     <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
//                       Waktu &amp; Tanggal
//                     </th>
//                     <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
//                       Alamat IP (Jaringan)
//                     </th>
//                     <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
//                       Perangkat &amp; Browser
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100">
//                   {loginLogs.length > 0 ? (
//                     loginLogs.map((log) => (
//                       <tr
//                         key={log.id}
//                         className="hover:bg-slate-50 transition-colors"
//                       >
//                         <td className="p-4 text-sm font-semibold text-slate-700 whitespace-nowrap">
//                           {formatDateTimeWIB(log.created_at)}
//                         </td>
//                         <td className="p-4 text-sm font-mono text-slate-600 bg-slate-50/50 whitespace-nowrap">
//                           {log.ip_address || "-"}
//                         </td>
//                         <td
//                           className="p-4 text-xs text-slate-500 max-w-xs"
//                           title={log.user_agent || ""}
//                         >
//                           <div className="flex items-center gap-2">
//                             {isMobileUserAgent(log.user_agent) ? (
//                               <Smartphone className="w-4 h-4 text-blue-500 shrink-0" />
//                             ) : (
//                               <Monitor className="w-4 h-4 text-slate-400 shrink-0" />
//                             )}
//                             <span className="truncate">
//                               {log.user_agent || "Perangkat Tidak Dikenal"}
//                             </span>
//                           </div>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan={3}
//                         className="p-6 text-center text-sm text-slate-500 font-medium bg-slate-50/50"
//                       >
//                         Mulai sesi berikutnya, aktivitas masuk Anda akan terekam
//                         di sini demi keamanan.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <p className="text-xs text-slate-400 italic mb-8 flex gap-1.5 items-start">
//             <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-blue-500" />
//             <span>
//               Sistem secara otomatis mendeteksi jaringan dan perangkat. Jika
//               Anda melihat Alamat IP atau Perangkat asing yang mencurigakan di
//               tabel ini, segera ganti kata sandi Anda pada kolom di atas!
//             </span>
//           </p>

//           {/* Tombol Simpan */}
//           <div className="flex justify-end border-t border-slate-100 pt-6">
//             <button
//               type="submit"
//               disabled={saving}
//               className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2 cursor-pointer"
//             >
//               {saving ? (
//                 <Loader2 className="w-5 h-5 animate-spin" />
//               ) : (
//                 <Save className="w-5 h-5" />
//               )}
//               {saving ? "Menyimpan..." : "Simpan Perubahan Profil"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// src/pages/ProfilePage.tsx
import { useEffect, useState, useCallback, type FormEvent } from "react";
import Swal from "sweetalert2";
import api from "../lib/axios";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  User as UserIcon,
  Mail,
  AlertCircle,
  Activity,
  Smartphone,
  Monitor,
  Info,
  Save,
  Loader2,
} from "lucide-react";

type ProfileUser = {
  id: number;
  name: string;
  full_name: string;
  username: string;
  email: string;
  phone: string;
  role: string;
  email_notifications: boolean;
};

type LoginActivityLog = {
  id: number;
  user_id: number;
  ip_address: string;
  user_agent: string;
  created_at: string;
};

const isMobileUserAgent = (ua: string): boolean => {
  const lower = (ua || "").toLowerCase();
  return (
    lower.includes("mobile") ||
    lower.includes("android") ||
    lower.includes("iphone")
  );
};

export default function ProfilePage() {
  const { locale, t } = useLanguage();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [role, setRole] = useState("Staff");
  const [fullName, setFullName] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [emailNotifications, setEmailNotifications] = useState(true);

  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const [loginLogs, setLoginLogs] = useState<LoginActivityLog[]>([]);

  const formatDateTimeWIB = (isoString: string): string => {
    if (!isoString) return "-";
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString;
    const formatted = d.toLocaleString(locale === "id" ? "id-ID" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
    });
    return `${formatted.replace(".", ":")} WIB`;
  };

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/profile");
      const u: ProfileUser | undefined = res.data.user;
      if (u) {
        setRole(u.role || "Staff");
        setFullName(u.full_name || "");
        setName(u.name || "");
        setPhone(u.phone || "");
        setEmail(u.email || "");
        setUsername(u.username || "");
        setEmailNotifications(
          u.email_notifications !== undefined
            ? Boolean(u.email_notifications)
            : true
        );
      }
      setLoginLogs(res.data.login_logs || []);
    } catch (err) {
      console.error("Gagal memuat profil:", err);
      Swal.fire({
        icon: "error",
        title: t("profile.swalLoadFailTitle"),
        text: t("profile.swalLoadFailText"),
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const errs: string[] = [];
    if (!name.trim()) errs.push(t("profile.errDisplayNameRequired"));
    if (!username.trim()) errs.push(t("profile.errUsernameRequired"));
    if (password) {
      if (password.length < 6) {
        errs.push(t("profile.errPassMin"));
      }
      if (password !== passwordConfirmation) {
        errs.push(t("profile.errPassMismatch"));
      }
    }

    if (errs.length > 0) {
      setValidationErrors(errs);
      return;
    }

    setValidationErrors([]);
    setSaving(true);

    try {
      const res = await api.put("/profile", {
        full_name: fullName.trim(),
        name: name.trim(),
        username: username.trim(),
        email: email.trim(),
        phone: phone.trim(),
        email_notifications: emailNotifications,
        password: password || "",
        password_confirmation: passwordConfirmation || "",
      });

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }
      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }

      setPassword("");
      setPasswordConfirmation("");

      Swal.fire({
        icon: "success",
        title: t("profile.swalSuccessTitle"),
        text: res.data.message || t("profile.swalSuccessText"),
        timer: 3000,
        timerProgressBar: true,
        showConfirmButton: false,
      });
    } catch (error: unknown) {
      const errData = (
        error as {
          response?: { data?: { error?: string; errors?: string[] } };
        }
      )?.response?.data;

      if (errData?.errors && errData.errors.length > 0) {
        setValidationErrors(errData.errors);
      } else if (errData?.error) {
        setValidationErrors([errData.error]);
      } else {
        setValidationErrors([t("profile.errUpdateGeneric")]);
      }

      Swal.fire({
        icon: "error",
        title: t("profile.swalErrorTitle"),
        text: errData?.error || t("profile.swalSaveFailText"),
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center text-slate-500 animate-pulse">
        {t("profile.loading")}
      </div>
    );
  }

  const displayName = fullName || name || username || "User";
  const avatarInitial = displayName.charAt(0).toUpperCase();

  return (
    <div className="space-y-6 pb-10 text-slate-800">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <UserIcon className="w-7 h-7 text-blue-600" /> {t("profile.title")}
        </h1>
        <p className="text-slate-500 mt-1">{t("profile.subtitle")}</p>
      </div>

      {/* KARTU UTAMA PROFIL */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden max-w-4xl">
        {/* Identitas Header */}
        <div className="flex items-center gap-4 p-6 border-b border-slate-200 bg-slate-50">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl uppercase shadow-md shrink-0">
            {avatarInitial}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">{displayName}</h2>
            <p className="text-sm font-semibold text-slate-500">
              {role || "Staff"} / {username}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8">
          {/* Bagian Data Personal */}
          <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">
            {t("profile.personalInfo")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {t("profile.fullNameLabel")}
              </label>
              <input
                type="text"
                maxLength={255}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {t("profile.displayNameLabel")}
              </label>
              <input
                type="text"
                required
                maxLength={255}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {t("profile.phoneLabel")}
              </label>
              <input
                type="text"
                maxLength={50}
                placeholder="08..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {t("profile.emailLabel")}
              </label>
              <input
                type="email"
                maxLength={255}
                placeholder={t("profile.emailPlaceholder")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Bagian Data Kredensial */}
          <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4">
            {t("profile.credentialsTitle")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                {t("profile.usernameLabel")}
              </label>
              <input
                type="text"
                required
                maxLength={255}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-50 text-slate-800 font-bold"
              />
            </div>
          </div>

          {/* Bagian Preferensi Sistem & Notifikasi */}
          <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 mt-8">
            {t("profile.preferencesTitle")}
          </h3>

          <div className="bg-white border border-slate-200 p-5 rounded-lg mb-8 shadow-sm flex items-center justify-between gap-4 hover:border-blue-300 transition-colors">
            <div>
              <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600" />{" "}
                {t("profile.emailNotifTitle")}
              </h4>
              <p className="text-xs text-slate-500 mt-1 max-w-lg">
                {t("profile.emailNotifDesc")}
              </p>
            </div>

            {/* Toggle Switch */}
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
            </label>
          </div>

          {/* Ganti Kata Sandi */}
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-6">
            <p className="text-sm text-yellow-800 font-semibold mb-3 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />{" "}
              {t("profile.changePassTitle")}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  type="password"
                  autoComplete="new-password"
                  placeholder={t("profile.newPassPlaceholder")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-yellow-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 transition-all text-sm"
                />
              </div>
              <div>
                <input
                  type="password"
                  autoComplete="new-password"
                  placeholder={t("profile.confirmPassPlaceholder")}
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  className="w-full border border-yellow-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-yellow-500 transition-all text-sm"
                />
              </div>
            </div>
          </div>

          {/* Validasi Error Form */}
          {validationErrors.length > 0 && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              <ul className="list-disc list-inside text-sm font-medium space-y-1">
                {validationErrors.map((err, idx) => (
                  <li key={idx}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          {/* RIWAYAT AKTIVITAS LOGIN TERAKHIR */}
          <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-2 mb-4 mt-10 flex items-center gap-2">
            <Activity className="w-5 h-5 text-slate-500" />{" "}
            {t("profile.loginHistoryTitle")}
          </h3>

          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden mb-4 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {t("profile.colDateTime")}
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {t("profile.colIpAddress")}
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {t("profile.colDevice")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loginLogs.length > 0 ? (
                    loginLogs.map((log) => (
                      <tr
                        key={log.id}
                        className="hover:bg-slate-50 transition-colors"
                      >
                        <td className="p-4 text-sm font-semibold text-slate-700 whitespace-nowrap">
                          {formatDateTimeWIB(log.created_at)}
                        </td>
                        <td className="p-4 text-sm font-mono text-slate-600 bg-slate-50/50 whitespace-nowrap">
                          {log.ip_address || "-"}
                        </td>
                        <td
                          className="p-4 text-xs text-slate-500 max-w-xs"
                          title={log.user_agent || ""}
                        >
                          <div className="flex items-center gap-2">
                            {isMobileUserAgent(log.user_agent) ? (
                              <Smartphone className="w-4 h-4 text-blue-500 shrink-0" />
                            ) : (
                              <Monitor className="w-4 h-4 text-slate-400 shrink-0" />
                            )}
                            <span className="truncate">
                              {log.user_agent || t("profile.unknownDevice")}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={3}
                        className="p-6 text-center text-sm text-slate-500 font-medium bg-slate-50/50"
                      >
                        {t("profile.emptyLogs")}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs text-slate-400 italic mb-8 flex gap-1.5 items-start">
            <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-blue-500" />
            <span>{t("profile.securityNote")}</span>
          </p>

          {/* Tombol Simpan */}
          <div className="flex justify-end border-t border-slate-100 pt-6">
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Save className="w-5 h-5" />
              )}
              {saving ? t("profile.saving") : t("profile.saveBtn")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}