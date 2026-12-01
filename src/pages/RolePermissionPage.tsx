// // src/pages/RolePermissionsPage.tsx
// import { useState, useEffect, type FormEvent } from "react";
// import { Link } from "react-router-dom";
// import Swal from "sweetalert2";
// import api from "../lib/axios";
// import { ArrowLeft, Shield, Grid, Save, Loader2 } from "lucide-react";

// type PermissionAction = "C" | "R" | "U" | "D";
// type PermissionsMatrix = Record<string, Record<string, PermissionAction[]>>;

// const ACTIONS: Array<{
//   key: PermissionAction;
//   title: string;
//   activeClass: string;
// }> = [
//   {
//     key: "C",
//     title: "Create (Tambah Data)",
//     activeClass: "bg-emerald-100 text-emerald-700 border-emerald-300",
//   },
//   {
//     key: "R",
//     title: "Read (Lihat/Buka Menu)",
//     activeClass: "bg-blue-100 text-blue-700 border-blue-300",
//   },
//   {
//     key: "U",
//     title: "Update (Ubah Data)",
//     activeClass: "bg-orange-100 text-orange-700 border-orange-300",
//   },
//   {
//     key: "D",
//     title: "Delete (Hapus Data)",
//     activeClass: "bg-red-100 text-red-700 border-red-300",
//   },
// ];

// export default function RolePermissionsPage() {
//   const [roles, setRoles] = useState<string[]>([]);
//   const [menus, setMenus] = useState<string[]>([]);
//   const [permissions, setPermissions] = useState<PermissionsMatrix>({});
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   useEffect(() => {
//     const fetchMatrix = async () => {
//       setLoading(true);
//       try {
//         const res = await api.get("/settings/roles");
//         setRoles(res.data.roles || []);
//         setMenus(res.data.menus || []);
//         setPermissions(res.data.permissions || {});
//       } catch (error) {
//         console.error("Gagal mengambil matriks hak akses:", error);
//         Swal.fire({
//           icon: "error",
//           title: "Gagal Memuat",
//           text: "Tidak dapat memuat matriks hak akses (RBAC).",
//           confirmButtonColor: "#ef4444",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchMatrix();
//   }, []);

//   const hasPermission = (
//     role: string,
//     menu: string,
//     action: PermissionAction
//   ): boolean => {
//     return Boolean(permissions[role]?.[menu]?.includes(action));
//   };

//   const togglePermission = (
//     role: string,
//     menu: string,
//     action: PermissionAction
//   ) => {
//     setPermissions((prev) => {
//       const roleObj = { ...(prev[role] || {}) };
//       const currentActions = [...(roleObj[menu] || [])];
//       const idx = currentActions.indexOf(action);

//       if (idx >= 0) {
//         currentActions.splice(idx, 1);
//       } else {
//         currentActions.push(action);
//       }

//       if (currentActions.length > 0) {
//         roleObj[menu] = currentActions;
//       } else {
//         delete roleObj[menu];
//       }

//       return {
//         ...prev,
//         [role]: roleObj,
//       };
//     });
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setSaving(true);
//     try {
//       const res = await api.put("/settings/roles", { permissions });
//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           res.data.message ||
//           "Matriks Hak Akses (Role) berhasil diperbarui dan diterapkan!",
//         timer: 3000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errMsg =
//         (error as { response?: { data?: { error?: string } } })?.response?.data
//           ?.error || "Gagal menyimpan matriks hak akses.";
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: errMsg,
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="p-10 text-center text-slate-500 animate-pulse">
//         Memuat matriks hak akses...
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 pb-10 max-w-6xl mx-auto md:mx-0 text-slate-800">
//       {/* HEADER */}
//       <div className="flex items-center gap-4">
//         <Link
//           to="/settings"
//           className="text-slate-400 hover:text-blue-600 bg-white p-2 rounded-lg shadow-sm border border-slate-200 transition-colors"
//         >
//           <ArrowLeft className="w-5 h-5" />
//         </Link>
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Shield className="text-indigo-600 w-7 h-7" /> Matriks Hak Akses
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Tentukan menu dan izin aksi (C / R / U / D) untuk masing-masing
//             jabatan.
//           </p>
//         </div>
//       </div>

//       {/* TABEL MATRIKS RBAC */}
//       <form onSubmit={handleSubmit}>
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//           <div className="overflow-x-auto custom-scrollbar">
//             <table className="w-full text-left border-collapse">
//               <thead className="bg-slate-800 text-white">
//                 <tr>
//                   <th className="p-4 text-sm font-bold uppercase w-1/4 tracking-wider">
//                     Modul / Menu ERP
//                   </th>
//                   {roles.map((role) => (
//                     <th
//                       key={role}
//                       className="p-4 text-sm font-bold text-center border-l border-slate-700 min-w-[135px] tracking-wider"
//                     >
//                       {role}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-100">
//                 {menus.map((menu) => (
//                   <tr
//                     key={menu}
//                     className="hover:bg-slate-50 transition-colors"
//                   >
//                     <td className="p-4 text-sm font-bold text-slate-700 whitespace-nowrap">
//                       <div className="flex items-center gap-2">
//                         <Grid className="w-4 h-4 text-slate-400 shrink-0" />
//                         <span>{menu}</span>
//                       </div>
//                     </td>

//                     {roles.map((role) => (
//                       <td
//                         key={`${role}-${menu}`}
//                         className="p-3 text-center border-l border-slate-100"
//                       >
//                         <div className="flex items-center justify-center gap-1.5">
//                           {ACTIONS.map((act) => {
//                             const active = hasPermission(role, menu, act.key);
//                             return (
//                               <button
//                                 key={act.key}
//                                 type="button"
//                                 title={act.title}
//                                 onClick={() =>
//                                   togglePermission(role, menu, act.key)
//                                 }
//                                 className={`w-6 h-6 rounded flex items-center justify-center text-xs font-black border transition-all cursor-pointer ${
//                                   active
//                                     ? act.activeClass
//                                     : "text-slate-400 bg-slate-100 border-slate-200 hover:bg-slate-200"
//                                 }`}
//                               >
//                                 {act.key}
//                               </button>
//                             );
//                           })}
//                         </div>
//                       </td>
//                     ))}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           <div className="p-5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
//             <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium">
//               <span>
//                 <b className="text-emerald-700">C</b> = Create
//               </span>
//               <span>
//                 <b className="text-blue-700">R</b> = Read
//               </span>
//               <span>
//                 <b className="text-orange-700">U</b> = Update
//               </span>
//               <span>
//                 <b className="text-red-700">D</b> = Delete
//               </span>
//             </div>

//             <button
//               type="submit"
//               disabled={saving}
//               className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-8 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
//             >
//               {saving ? (
//                 <Loader2 className="w-4 h-4 animate-spin" />
//               ) : (
//                 <Save className="w-4 h-4" />
//               )}
//               {saving ? "Menyimpan..." : "Terapkan & Simpan Akses"}
//             </button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// }

// src/pages/RolePermissionsPage.tsx
import { useState, useEffect, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../lib/axios";
import { useLanguage } from "../../contexts/LanguageContext";
import { ArrowLeft, Shield, Grid, Save, Loader2 } from "lucide-react";

type PermissionAction = "C" | "R" | "U" | "D";
type PermissionsMatrix = Record<string, Record<string, PermissionAction[]>>;

const ACTIONS: Array<{
  key: PermissionAction;
  titleKey: string;
  activeClass: string;
}> = [
  {
    key: "C",
    titleKey: "rolePerm.actionCreate",
    activeClass: "bg-emerald-100 text-emerald-700 border-emerald-300",
  },
  {
    key: "R",
    titleKey: "rolePerm.actionRead",
    activeClass: "bg-blue-100 text-blue-700 border-blue-300",
  },
  {
    key: "U",
    titleKey: "rolePerm.actionUpdate",
    activeClass: "bg-orange-100 text-orange-700 border-orange-300",
  },
  {
    key: "D",
    titleKey: "rolePerm.actionDelete",
    activeClass: "bg-red-100 text-red-700 border-red-300",
  },
];

export default function RolePermissionsPage() {
  const { t } = useLanguage();
  const [roles, setRoles] = useState<string[]>([]);
  const [menus, setMenus] = useState<string[]>([]);
  const [permissions, setPermissions] = useState<PermissionsMatrix>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchMatrix = async () => {
      setLoading(true);
      try {
        const res = await api.get("/settings/roles");
        setRoles(res.data.roles || []);
        setMenus(res.data.menus || []);
        setPermissions(res.data.permissions || {});
      } catch (error) {
        console.error("Gagal mengambil matriks hak akses:", error);
        Swal.fire({
          icon: "error",
          title: t("settings.swalLoadFailTitle"),
          text: t("rolePerm.swalLoadFailText"),
          confirmButtonColor: "#ef4444",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchMatrix();
  }, [t]);

  const hasPermission = (
    role: string,
    menu: string,
    action: PermissionAction
  ): boolean => {
    return Boolean(permissions[role]?.[menu]?.includes(action));
  };

  const togglePermission = (
    role: string,
    menu: string,
    action: PermissionAction
  ) => {
    setPermissions((prev) => {
      const roleObj = { ...(prev[role] || {}) };
      const currentActions = [...(roleObj[menu] || [])];
      const idx = currentActions.indexOf(action);

      if (idx >= 0) {
        currentActions.splice(idx, 1);
      } else {
        currentActions.push(action);
      }

      if (currentActions.length > 0) {
        roleObj[menu] = currentActions;
      } else {
        delete roleObj[menu];
      }

      return {
        ...prev,
        [role]: roleObj,
      };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.put("/settings/roles", { permissions });
      Swal.fire({
        icon: "success",
        title: t("settings.swalSuccessTitle"),
        text: res.data.message || t("rolePerm.swalSaveSuccess"),
        timer: 3000,
        timerProgressBar: true,
        showConfirmButton: false,
      });
    } catch (error: unknown) {
      const errMsg =
        (error as { response?: { data?: { error?: string } } })?.response?.data
          ?.error || t("rolePerm.swalSaveFail");
      Swal.fire({
        icon: "error",
        title: t("settings.swalErrorTitle"),
        text: errMsg,
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center text-slate-500 animate-pulse">
        {t("rolePerm.loading")}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10 max-w-6xl mx-auto md:mx-0 text-slate-800">
      {/* HEADER */}
      <div className="flex items-center gap-4">
        <Link
          to="/settings"
          className="text-slate-400 hover:text-blue-600 bg-white p-2 rounded-lg shadow-sm border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <Shield className="text-indigo-600 w-7 h-7" /> {t("rolePerm.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("rolePerm.subtitle")}</p>
        </div>
      </div>

      {/* TABEL MATRIKS RBAC */}
      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="p-4 text-sm font-bold uppercase w-1/4 tracking-wider">
                    {t("rolePerm.colModule")}
                  </th>
                  {roles.map((role) => (
                    <th
                      key={role}
                      className="p-4 text-sm font-bold text-center border-l border-slate-700 min-w-[135px] tracking-wider"
                    >
                      {role}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {menus.map((menu) => (
                  <tr
                    key={menu}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="p-4 text-sm font-bold text-slate-700 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Grid className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{menu}</span>
                      </div>
                    </td>

                    {roles.map((role) => (
                      <td
                        key={`${role}-${menu}`}
                        className="p-3 text-center border-l border-slate-100"
                      >
                        <div className="flex items-center justify-center gap-1.5">
                          {ACTIONS.map((act) => {
                            const active = hasPermission(role, menu, act.key);
                            return (
                              <button
                                key={act.key}
                                type="button"
                                title={t(act.titleKey)}
                                onClick={() =>
                                  togglePermission(role, menu, act.key)
                                }
                                className={`w-6 h-6 rounded flex items-center justify-center text-xs font-black border transition-all cursor-pointer ${
                                  active
                                    ? act.activeClass
                                    : "text-slate-400 bg-slate-100 border-slate-200 hover:bg-slate-200"
                                }`}
                              >
                                {act.key}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium">
              <span>
                <b className="text-emerald-700">C</b> = Create
              </span>
              <span>
                <b className="text-blue-700">R</b> = Read
              </span>
              <span>
                <b className="text-orange-700">U</b> = Update
              </span>
              <span>
                <b className="text-red-700">D</b> = Delete
              </span>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-8 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {saving ? t("settings.saving") : t("rolePerm.saveBtn")}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}