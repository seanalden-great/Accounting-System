// // src/pages/SalesAgingPage.tsx
// import { useEffect, useState } from "react";
// import { PieChart, Printer } from "lucide-react";

// type AgingData = {
//   belum_jatuh_tempo: number;
//   "1_30_hari": number;
//   "31_60_hari": number;
//   "61_90_hari": number;
//   lebih_90_hari: number;
// };

// type AgingDetail = {
//   id: number;
//   reference_no: string;
//   customer: string;
//   phone: string;
//   due_date: string;
//   total: number;
//   category: string;
//   days_overdue: number;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "/api";
// const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

// export default function SalesAgingPage() {
//   const [agingData, setAgingData] = useState<AgingData>({
//     belum_jatuh_tempo: 0,
//     "1_30_hari": 0,
//     "31_60_hari": 0,
//     "61_90_hari": 0,
//     lebih_90_hari: 0,
//   });
//   const [details, setDetails] = useState<AgingDetail[]>([]);
//   const [totalPiutang, setTotalPiutang] = useState(0);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     fetch(`${API_BASE}/sales/aging`, {
//       headers: {
//         Accept: "application/json",
//         ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       },
//     })
//       .then((r) => r.json())
//       .then((json) => {
//         if (json.agingData) setAgingData(json.agingData);
//         setDetails(json.details || []);
//         setTotalPiutang(Number(json.totalPiutang || 0));
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const pct = (val: number) => (totalPiutang > 0 ? (val / totalPiutang) * 100 : 0);

//   return (
//     <div className="space-y-6 pb-10 text-slate-800">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <PieChart className="text-indigo-600 w-7 h-7" /> Laporan Umur Piutang
//           </h1>
//           <p className="text-slate-500 mt-1">
//             Account Receivable (AR) Aging - Ringkasan Tagihan Pelanggan
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => window.print()}
//           className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 print:hidden"
//         >
//           <Printer className="w-4 h-4" /> Cetak Laporan Penagihan
//         </button>
//       </div>

//       {/* 5 KOTAK METRIK */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//         <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-emerald-800 font-bold text-xs uppercase mb-1">Belum Jatuh Tempo</h4>
//           <p className="text-lg font-black text-emerald-600">{formatRp(agingData.belum_jatuh_tempo)}</p>
//         </div>
//         <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-amber-800 font-bold text-xs uppercase mb-1">Menunggak 1-30 Hari</h4>
//           <p className="text-lg font-black text-amber-600">{formatRp(agingData["1_30_hari"])}</p>
//         </div>
//         <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-orange-800 font-bold text-xs uppercase mb-1">Menunggak 31-60 Hari</h4>
//           <p className="text-lg font-black text-orange-600">{formatRp(agingData["31_60_hari"])}</p>
//         </div>
//         <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-rose-800 font-bold text-xs uppercase mb-1">Menunggak 61-90 Hari</h4>
//           <p className="text-lg font-black text-rose-600">{formatRp(agingData["61_90_hari"])}</p>
//         </div>
//         <div className="bg-red-50 border border-red-200 p-4 rounded-xl shadow-sm text-center">
//           <h4 className="text-red-900 font-bold text-xs uppercase mb-1">Macet &gt; 90 Hari</h4>
//           <p className="text-lg font-black text-red-700">{formatRp(agingData.lebih_90_hari)}</p>
//         </div>
//       </div>

//       {/* PROGRESS BAR AR HEALTH */}
//       <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm print:hidden">
//         <div className="flex justify-between items-center mb-3">
//           <h3 className="font-bold text-slate-700">Rasio Kesehatan Piutang Usaha (AR Health)</h3>
//           <span className="font-black text-indigo-700 text-lg">Total: {formatRp(totalPiutang)}</span>
//         </div>
//         <div className="w-full h-8 flex rounded-full overflow-hidden border border-slate-200">
//           {totalPiutang > 0 ? (
//             <>
//               <div style={{ width: `${pct(agingData.belum_jatuh_tempo)}%` }} className="bg-emerald-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData.belum_jatuh_tempo) > 10 && `${Math.round(pct(agingData.belum_jatuh_tempo))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData["1_30_hari"])}%` }} className="bg-amber-400 h-full flex items-center justify-center text-[10px] text-amber-900 font-bold">
//                 {pct(agingData["1_30_hari"]) > 10 && `${Math.round(pct(agingData["1_30_hari"]))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData["31_60_hari"])}%` }} className="bg-orange-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData["31_60_hari"]) > 10 && `${Math.round(pct(agingData["31_60_hari"]))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData["61_90_hari"])}%` }} className="bg-rose-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData["61_90_hari"]) > 10 && `${Math.round(pct(agingData["61_90_hari"]))}%`}
//               </div>
//               <div style={{ width: `${pct(agingData.lebih_90_hari)}%` }} className="bg-red-700 h-full flex items-center justify-center text-[10px] text-white font-bold">
//                 {pct(agingData.lebih_90_hari) > 10 && `${Math.round(pct(agingData.lebih_90_hari))}%`}
//               </div>
//             </>
//           ) : (
//             <div className="w-full bg-slate-100 h-full flex items-center justify-center text-xs font-bold text-slate-400">
//               SELURUH PIUTANG TELAH LUNAS
//             </div>
//           )}
//         </div>
//       </div>

//       {/* TABEL RINCIAN */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50 print:hidden">
//           <h3 className="font-bold text-slate-800">Daftar Tagihan Belum Lunas (Prioritas Penagihan)</h3>
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead className="bg-slate-100 border-b border-slate-200">
//               <tr>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Pelanggan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Telepon / Kontak</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">No. Referensi (SO)</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600">Jatuh Tempo</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-center">Status &amp; Keterlambatan</th>
//                 <th className="p-4 text-sm font-semibold text-slate-600 text-right">Sisa Tagihan (Rp)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500 animate-pulse">
//                     Memuat laporan umur piutang...
//                   </td>
//                 </tr>
//               ) : details.length > 0 ? (
//                 details.map((row) => (
//                   <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50">
//                     <td className="p-4 text-sm font-bold text-slate-800">{row.customer}</td>
//                     <td className="p-4 text-sm text-slate-600">{row.phone || "Tidak ada nomor"}</td>
//                     <td className="p-4 text-sm font-bold text-indigo-700">{row.reference_no}</td>
//                     <td className="p-4 text-sm text-slate-600">
//                       {new Date(row.due_date).toLocaleDateString("id-ID")}
//                     </td>
//                     <td className="p-4 text-center">
//                       {row.category === "belum_jatuh_tempo" ? (
//                         <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
//                           Aman (Tunggu)
//                         </span>
//                       ) : row.category === "1_30_hari" ? (
//                         <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold">
//                           Telat {row.days_overdue} Hari
//                         </span>
//                       ) : row.category === "31_60_hari" ? (
//                         <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">
//                           Telat {row.days_overdue} Hari
//                         </span>
//                       ) : row.category === "61_90_hari" ? (
//                         <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-bold">
//                           Telat {row.days_overdue} Hari
//                         </span>
//                       ) : (
//                         <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">
//                           MACET ({row.days_overdue} Hari)
//                         </span>
//                       )}
//                     </td>
//                     <td className="p-4 text-sm font-black text-slate-800 text-right">
//                       {Math.round(row.total).toLocaleString("id-ID")}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={6} className="p-10 text-center text-slate-500 font-bold">
//                     Hebat! Tidak ada piutang yang belum tertagih saat ini.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/pages/SalesAgingPage.tsx
import { useEffect, useState } from "react";
import { PieChart, Printer } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

type AgingData = {
  belum_jatuh_tempo: number;
  "1_30_hari": number;
  "31_60_hari": number;
  "61_90_hari": number;
  lebih_90_hari: number;
};

type AgingDetail = {
  id: number;
  reference_no: string;
  customer: string;
  phone: string;
  due_date: string;
  total: number;
  category: string;
  days_overdue: number;
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

export default function SalesAgingPage() {
  const { locale, t } = useLanguage();
  const [agingData, setAgingData] = useState<AgingData>({
    belum_jatuh_tempo: 0,
    "1_30_hari": 0,
    "31_60_hari": 0,
    "61_90_hari": 0,
    lebih_90_hari: 0,
  });
  const [details, setDetails] = useState<AgingDetail[]>([]);
  const [totalPiutang, setTotalPiutang] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${API_BASE}/sales/aging`, {
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
      .then((r) => r.json())
      .then((json) => {
        if (json.agingData) setAgingData(json.agingData);
        setDetails(json.details || []);
        setTotalPiutang(Number(json.totalPiutang || 0));
      })
      .finally(() => setLoading(false));
  }, []);

  const pct = (val: number) => (totalPiutang > 0 ? (val / totalPiutang) * 100 : 0);

  return (
    <div className="space-y-6 pb-10 text-slate-800">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <PieChart className="text-indigo-600 w-7 h-7" /> {t("salesAging.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("salesAging.subtitle")}</p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2 print:hidden"
        >
          <Printer className="w-4 h-4" /> {t("salesAging.printBtn")}
        </button>
      </div>

      {/* 5 KOTAK METRIK */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl shadow-sm text-center">
          <h4 className="text-emerald-800 font-bold text-xs uppercase mb-1">{t("salesAging.notDue")}</h4>
          <p className="text-lg font-black text-emerald-600">{formatRp(agingData.belum_jatuh_tempo)}</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl shadow-sm text-center">
          <h4 className="text-amber-800 font-bold text-xs uppercase mb-1">{t("salesAging.overdue1_30")}</h4>
          <p className="text-lg font-black text-amber-600">{formatRp(agingData["1_30_hari"])}</p>
        </div>
        <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl shadow-sm text-center">
          <h4 className="text-orange-800 font-bold text-xs uppercase mb-1">{t("salesAging.overdue31_60")}</h4>
          <p className="text-lg font-black text-orange-600">{formatRp(agingData["31_60_hari"])}</p>
        </div>
        <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl shadow-sm text-center">
          <h4 className="text-rose-800 font-bold text-xs uppercase mb-1">{t("salesAging.overdue61_90")}</h4>
          <p className="text-lg font-black text-rose-600">{formatRp(agingData["61_90_hari"])}</p>
        </div>
        <div className="bg-red-50 border border-red-200 p-4 rounded-xl shadow-sm text-center">
          <h4 className="text-red-900 font-bold text-xs uppercase mb-1">{t("salesAging.overdue90Plus")}</h4>
          <p className="text-lg font-black text-red-700">{formatRp(agingData.lebih_90_hari)}</p>
        </div>
      </div>

      {/* PROGRESS BAR AR HEALTH */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm print:hidden">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-slate-700">{t("salesAging.healthTitle")}</h3>
          <span className="font-black text-indigo-700 text-lg">
            {t("salesAging.totalLabel")} {formatRp(totalPiutang)}
          </span>
        </div>
        <div className="w-full h-8 flex rounded-full overflow-hidden border border-slate-200">
          {totalPiutang > 0 ? (
            <>
              <div style={{ width: `${pct(agingData.belum_jatuh_tempo)}%` }} className="bg-emerald-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
                {pct(agingData.belum_jatuh_tempo) > 10 && `${Math.round(pct(agingData.belum_jatuh_tempo))}%`}
              </div>
              <div style={{ width: `${pct(agingData["1_30_hari"])}%` }} className="bg-amber-400 h-full flex items-center justify-center text-[10px] text-amber-900 font-bold">
                {pct(agingData["1_30_hari"]) > 10 && `${Math.round(pct(agingData["1_30_hari"]))}%`}
              </div>
              <div style={{ width: `${pct(agingData["31_60_hari"])}%` }} className="bg-orange-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
                {pct(agingData["31_60_hari"]) > 10 && `${Math.round(pct(agingData["31_60_hari"]))}%`}
              </div>
              <div style={{ width: `${pct(agingData["61_90_hari"])}%` }} className="bg-rose-500 h-full flex items-center justify-center text-[10px] text-white font-bold">
                {pct(agingData["61_90_hari"]) > 10 && `${Math.round(pct(agingData["61_90_hari"]))}%`}
              </div>
              <div style={{ width: `${pct(agingData.lebih_90_hari)}%` }} className="bg-red-700 h-full flex items-center justify-center text-[10px] text-white font-bold">
                {pct(agingData.lebih_90_hari) > 10 && `${Math.round(pct(agingData.lebih_90_hari))}%`}
              </div>
            </>
          ) : (
            <div className="w-full bg-slate-100 h-full flex items-center justify-center text-xs font-bold text-slate-400">
              {t("salesAging.allPaid")}
            </div>
          )}
        </div>
      </div>

      {/* TABEL RINCIAN */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 print:hidden">
          <h3 className="font-bold text-slate-800">{t("salesAging.tableTitle")}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-100 border-b border-slate-200">
              <tr>
                <th className="p-4 text-sm font-semibold text-slate-600">{t("salesAging.colCustomer")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600">{t("salesAging.colPhone")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600">{t("salesAging.colRefNo")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600">{t("salesAging.colDueDate")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-center">{t("salesAging.colStatusOverdue")}</th>
                <th className="p-4 text-sm font-semibold text-slate-600 text-right">{t("salesAging.colRemaining")}</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-slate-500 animate-pulse">
                    {t("salesAging.loading")}
                  </td>
                </tr>
              ) : details.length > 0 ? (
                details.map((row) => (
                  <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4 text-sm font-bold text-slate-800">{row.customer}</td>
                    <td className="p-4 text-sm text-slate-600">{row.phone || t("salesAging.noPhone")}</td>
                    <td className="p-4 text-sm font-bold text-indigo-700">{row.reference_no}</td>
                    <td className="p-4 text-sm text-slate-600">
                      {new Date(row.due_date).toLocaleDateString(locale === "id" ? "id-ID" : "en-GB")}
                    </td>
                    <td className="p-4 text-center">
                      {row.category === "belum_jatuh_tempo" ? (
                        <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
                          {t("salesAging.statusSafe")}
                        </span>
                      ) : row.category === "1_30_hari" ? (
                        <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold">
                          {t("salesAging.statusLate", { days: row.days_overdue })}
                        </span>
                      ) : row.category === "31_60_hari" ? (
                        <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">
                          {t("salesAging.statusLate", { days: row.days_overdue })}
                        </span>
                      ) : row.category === "61_90_hari" ? (
                        <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-bold">
                          {t("salesAging.statusLate", { days: row.days_overdue })}
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">
                          {t("salesAging.statusBadDebt", { days: row.days_overdue })}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-sm font-black text-slate-800 text-right">
                      {Math.round(row.total).toLocaleString("id-ID")}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-slate-500 font-bold">
                    {t("salesAging.empty")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}