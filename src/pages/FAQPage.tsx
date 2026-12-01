// // src/pages/FAQ.tsx
// import { useState, useEffect, useCallback } from "react";
// import api from "../lib/axios";
// import { HelpCircle, Plus, X, Loader2, Search, ChevronDown, Trash2 } from "lucide-react";

// type FAQ = { id: number; category: string; question: string; answer: string; };

// export default function FAQPage() {
//   const [faqs, setFaqs] = useState<FAQ[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [openId, setOpenId] = useState<number | null>(null);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSaving, setIsSaving] = useState(false);
//   const [formData, setFormData] = useState({ category: "Umum", question: "", answer: "" });

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const res = await api.get('/faqs');
//       setFaqs(res.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data FAQ:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useEffect(() => { fetchData(); }, [fetchData]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSaving(true);
//     try {
//       await api.post('/faqs', formData);
//       setIsModalOpen(false);
//       setFormData({ category: "Umum", question: "", answer: "" });
//       fetchData();
//     } catch (error: any) {
//       alert(error.response?.data?.error || "Gagal menambahkan FAQ");
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDelete = async (id: number) => {
//     if(!confirm("Hapus pertanyaan ini dari pusat bantuan?")) return;
//     try {
//       await api.delete(`/faqs/${id}`);
//       fetchData();
//     } catch (error) {
//       alert("Gagal menghapus FAQ");
//     }
//   };

//   const filteredFaqs = faqs.filter(f => 
//     f.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     f.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     f.category.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="space-y-6 pb-10 max-w-4xl mx-auto">
//       <div className="flex justify-between items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <HelpCircle className="text-indigo-500" size={28} /> Pusat Bantuan (FAQ)
//           </h1>
//           <p className="text-slate-500 mt-1">Cari jawaban cepat untuk kendala sistem dan operasional</p>
//         </div>
//         <button 
//           onClick={() => setIsModalOpen(true)}
//           className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2"
//         >
//           <Plus size={18} /> Tambah FAQ
//         </button>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50">
//           <div className="relative w-full">
//             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input 
//               type="text" placeholder="Ketik kata kunci pertanyaan atau jawaban..." 
//               className="w-full pl-9 pr-4 py-3 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
//               value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="p-6">
//           {isLoading ? (
//             <div className="text-center text-slate-500 py-10">Memuat pusat bantuan...</div>
//           ) : filteredFaqs.length === 0 ? (
//             <div className="text-center text-slate-500 py-10">Tidak ada FAQ yang cocok dengan pencarian Anda.</div>
//           ) : (
//             <div className="space-y-3">
//               {filteredFaqs.map((faq) => {
//                 const isOpen = openId === faq.id;
//                 return (
//                   <div key={faq.id} className={`border rounded-lg transition-colors overflow-hidden ${isOpen ? 'border-indigo-200 bg-indigo-50/30' : 'border-slate-200 bg-white'}`}>
//                     <button 
//                       onClick={() => setOpenId(isOpen ? null : faq.id)}
//                       className="w-full flex items-center justify-between p-4 text-left focus:outline-none"
//                     >
//                       <div>
//                         <span className="text-xs font-bold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded mr-3">{faq.category}</span>
//                         <span className="font-semibold text-slate-800">{faq.question}</span>
//                       </div>
//                       <ChevronDown size={18} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
//                     </button>
                    
//                     {isOpen && (
//                       <div className="p-4 pt-0 text-slate-600 text-sm border-t border-indigo-100 mt-2 relative">
//                         <div className="pt-3 whitespace-pre-wrap pr-10">{faq.answer}</div>
//                         <button 
//                           onClick={() => handleDelete(faq.id)} 
//                           className="absolute right-4 top-4 text-slate-400 hover:text-red-500 p-1"
//                           title="Hapus FAQ"
//                         >
//                           <Trash2 size={16} />
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )
//               })}
//             </div>
//           )}
//         </div>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col">
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">Buat FAQ Baru</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700"><X size={24} /></button>
//             </div>
            
//             <form onSubmit={handleSubmit} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Kategori</label>
//                 <select required className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
//                   value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
//                   <option value="Umum">Umum</option>
//                   <option value="Akuntansi">Akuntansi & Keuangan</option>
//                   <option value="Inventori">Inventori Gudang</option>
//                   <option value="Teknis Sistem">Teknis Sistem</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Pertanyaan</label>
//                 <input type="text" required placeholder="Cth: Bagaimana cara mencatat barang retur?" className="w-full border border-slate-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
//                   value={formData.question} onChange={(e) => setFormData({...formData, question: e.target.value})} />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">Jawaban Lengkap</label>
//                 <textarea required rows={5} placeholder="Tuliskan solusi atau langkah-langkah secara detail..." className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 resize-none text-sm leading-relaxed"
//                   value={formData.answer} onChange={(e) => setFormData({...formData, answer: e.target.value})} />
//               </div>

//               <div className="flex justify-end gap-3 pt-2">
//                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold">Batal</button>
//                 <button type="submit" disabled={isSaving} className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2">
//                   {isSaving ? <Loader2 size={18} className="animate-spin" /> : "Publikasikan FAQ"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // src/pages/FAQ.tsx
// import { useState, useEffect, useCallback, type FormEvent } from "react";
// import Swal from "sweetalert2";
// import api from "../lib/axios";
// import { useAuth } from "../../contexts/AuthContext";
// import {
//   HelpCircle,
//   Plus,
//   X,
//   Loader2,
//   Search,
//   ChevronDown,
//   Trash2,
//   Edit,
// } from "lucide-react";

// type FAQItem = {
//   id: number;
//   category: string;
//   question: string;
//   answer: string;
//   raw_category?: string;
//   raw_question?: string;
//   raw_answer?: string;
// };

// type AuthUserShape = {
//   user?: {
//     role?: string;
//   } | null;
// };

// const UI_TEXT = {
//   id: {
//     title: "Pusat Bantuan (FAQ)",
//     subtitle: "Cari jawaban cepat untuk kendala sistem dan operasional",
//     addBtn: "Tambah FAQ",
//     searchPlaceholder: "Ketik kata kunci pertanyaan atau jawaban...",
//     loading: "Memuat pusat bantuan...",
//     empty: "Tidak ada FAQ yang tersedia.",
//     emptySearch: "Tidak ada FAQ yang cocok dengan pencarian Anda.",
//     modalCreateTitle: "Buat FAQ Baru",
//     modalEditTitle: "Edit FAQ",
//     categoryLabel: "Kategori",
//     questionLabel: "Pertanyaan",
//     questionPlaceholder: "Cth: Bagaimana cara mencatat barang retur?",
//     answerLabel: "Jawaban Lengkap",
//     answerPlaceholder: "Tuliskan solusi atau langkah-langkah secara detail...",
//     cancel: "Batal",
//     publish: "Publikasikan FAQ",
//     saveChanges: "Simpan Perubahan",
//     editTooltip: "Edit FAQ",
//     deleteTooltip: "Hapus FAQ",
//     deleteConfirmTitle: "Hapus FAQ?",
//     deleteConfirmText: "Hapus pertanyaan ini dari pusat bantuan?",
//     deleteConfirmBtn: "Ya, Hapus!",
//     catUmum: "Umum",
//     catAkuntansi: "Akuntansi & Keuangan",
//     catInventori: "Inventori Gudang",
//     catTeknis: "Teknis Sistem",
//   },
//   en: {
//     title: "Help Center (FAQ)",
//     subtitle: "Find quick answers for system and operational issues",
//     addBtn: "Add FAQ",
//     searchPlaceholder: "Type keywords for questions or answers...",
//     loading: "Loading help center...",
//     empty: "No FAQs available.",
//     emptySearch: "No FAQs match your search.",
//     modalCreateTitle: "Create New FAQ",
//     modalEditTitle: "Edit FAQ",
//     categoryLabel: "Category",
//     questionLabel: "Question",
//     questionPlaceholder: "E.g.: How do I record returned goods?",
//     answerLabel: "Complete Answer",
//     answerPlaceholder: "Write the solution or steps in detail...",
//     cancel: "Cancel",
//     publish: "Publish FAQ",
//     saveChanges: "Save Changes",
//     editTooltip: "Edit FAQ",
//     deleteTooltip: "Delete FAQ",
//     deleteConfirmTitle: "Delete FAQ?",
//     deleteConfirmText: "Remove this question from the help center?",
//     deleteConfirmBtn: "Yes, Delete!",
//     catUmum: "General",
//     catAkuntansi: "Accounting & Finance",
//     catInventori: "Warehouse Inventory",
//     catTeknis: "System Technical",
//   },
// } as const;

// export default function FAQPage() {
//   const auth = useAuth() as AuthUserShape;
//   const userRole = auth?.user?.role || "Staff";
//   const canManageFaq = userRole === "Admin" || userRole === "Direktur";

//   const [locale, setLocale] = useState<"id" | "en">(() => {
//     if (typeof window === "undefined") return "id";
//     return localStorage.getItem("app-locale") === "en" ? "en" : "id";
//   });

//   const t = UI_TEXT[locale];

//   const [faqs, setFaqs] = useState<FAQItem[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   // Multi-open accordion sesuai perilaku toggleFaq(id) di Blade
//   const [openIds, setOpenIds] = useState<number[]>([]);

//   // Modal Create / Edit State
//   const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
//   const [editingId, setEditingId] = useState<number | null>(null);
//   const [isSaving, setIsSaving] = useState(false);
//   const [formData, setFormData] = useState({
//     category: "Umum",
//     question: "",
//     answer: "",
//   });

//   // Sinkronisasi perubahan bahasa dari Header.tsx
//   useEffect(() => {
//     const syncLocale = () => {
//       const next = localStorage.getItem("app-locale") === "en" ? "en" : "id";
//       setLocale(next);
//     };
//     window.addEventListener("app-locale-changed", syncLocale);
//     window.addEventListener("storage", syncLocale);
//     return () => {
//       window.removeEventListener("app-locale-changed", syncLocale);
//       window.removeEventListener("storage", syncLocale);
//     };
//   }, []);

//   const fetchData = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const res = await api.get("/faqs", { params: { locale } });
//       setFaqs(res.data.data || []);
//     } catch (error) {
//       console.error("Gagal mengambil data FAQ:", error);
//       Swal.fire({
//         icon: "error",
//         title: "Gagal Memuat",
//         text: "Tidak dapat mengambil data FAQ dari server.",
//         confirmButtonColor: "#ef4444",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   }, [locale]);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   const toggleFaq = (id: number) => {
//     setOpenIds((prev) =>
//       prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
//     );
//   };

//   const openCreateModal = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setFormData({ category: "Umum", question: "", answer: "" });
//   };

//   const openEditModal = (faq: FAQItem) => {
//     setModalMode("edit");
//     setEditingId(faq.id);
//     // Selalu gunakan teks sumber (raw_*) agar tidak menimpa DB dengan hasil auto-translate
//     setFormData({
//       category: faq.raw_category || faq.category || "Umum",
//       question: faq.raw_question || faq.question,
//       answer: faq.raw_answer || faq.answer,
//     });
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setIsSaving(true);
//     try {
//       const isEdit = modalMode === "edit" && editingId !== null;
//       const res = isEdit
//         ? await api.put(`/faqs/${editingId}`, formData)
//         : await api.post("/faqs", formData);

//       setModalMode(null);
//       setEditingId(null);
//       setFormData({ category: "Umum", question: "", answer: "" });
//       await fetchData();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text:
//           res.data.message ||
//           (isEdit ? "FAQ berhasil diperbarui!" : "FAQ berhasil ditambahkan!"),
//         timer: 3000,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errMsg =
//         (error as { response?: { data?: { error?: string } } })?.response?.data
//           ?.error || "Gagal menyimpan FAQ.";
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

//   const handleDelete = async (id: number) => {
//     const confirm = await Swal.fire({
//       title: t.deleteConfirmTitle,
//       text: t.deleteConfirmText,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#ef4444",
//       cancelButtonColor: "#64748b",
//       confirmButtonText: t.deleteConfirmBtn,
//       cancelButtonText: t.cancel,
//       reverseButtons: true,
//     });

//     if (!confirm.isConfirmed) return;

//     try {
//       const res = await api.delete(`/faqs/${id}`);
//       setOpenIds((prev) => prev.filter((item) => item !== id));
//       await fetchData();

//       Swal.fire({
//         icon: "success",
//         title: "Berhasil!",
//         text: res.data.message || "FAQ berhasil dihapus!",
//         timer: 2500,
//         timerProgressBar: true,
//         showConfirmButton: false,
//       });
//     } catch (error: unknown) {
//       const errMsg =
//         (error as { response?: { data?: { error?: string } } })?.response?.data
//           ?.error || "Gagal menghapus FAQ.";
//       Swal.fire({
//         icon: "error",
//         title: "Aksi Gagal!",
//         text: errMsg,
//         confirmButtonColor: "#ef4444",
//       });
//     }
//   };

//   const filteredFaqs = faqs.filter((f) => {
//     const q = searchTerm.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       f.question.toLowerCase().includes(q) ||
//       f.answer.toLowerCase().includes(q) ||
//       f.category.toLowerCase().includes(q)
//     );
//   });

//   return (
//     <div className="space-y-6 pb-10 max-w-4xl mx-auto text-slate-800">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <HelpCircle className="w-7 h-7 text-indigo-500" /> {t.title}
//           </h1>
//           <p className="text-slate-500 mt-1">{t.subtitle}</p>
//         </div>

//         {/* Hanya Admin / Direktur yang bisa tambah FAQ */}
//         {canManageFaq && (
//           <button
//             type="button"
//             onClick={openCreateModal}
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
//           >
//             <Plus className="w-4 h-4" /> {t.addBtn}
//           </button>
//         )}
//       </div>

//       {/* KONTEN FAQ */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="p-4 border-b border-slate-200 bg-slate-50">
//           <div className="relative w-full">
//             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//             <input
//               type="text"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               placeholder={t.searchPlaceholder}
//               className="w-full pl-9 pr-4 py-3 border border-slate-300 bg-white text-slate-800 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
//             />
//           </div>
//         </div>

//         <div className="p-6">
//           {isLoading ? (
//             <div className="text-center text-slate-500 py-10 animate-pulse">
//               {t.loading}
//             </div>
//           ) : faqs.length === 0 ? (
//             <div className="text-center text-slate-500 py-10">{t.empty}</div>
//           ) : filteredFaqs.length === 0 ? (
//             <div className="text-center text-slate-500 py-10">
//               {t.emptySearch}
//             </div>
//           ) : (
//             <div className="space-y-3">
//               {filteredFaqs.map((faq) => {
//                 const isOpen = openIds.includes(faq.id);
//                 return (
//                   <div
//                     key={faq.id}
//                     className={`border rounded-lg transition-colors overflow-hidden ${
//                       isOpen
//                         ? "border-indigo-200 bg-indigo-50/20"
//                         : "border-slate-200 bg-white"
//                     }`}
//                   >
//                     <button
//                       type="button"
//                       onClick={() => toggleFaq(faq.id)}
//                       className="w-full flex items-center justify-between gap-3 p-4 text-left focus:outline-none hover:bg-slate-50 transition-colors cursor-pointer"
//                     >
//                       <div className="flex flex-wrap items-center gap-y-1">
//                         <span className="text-xs font-bold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded mr-3">
//                           {faq.category}
//                         </span>
//                         <span className="font-semibold text-slate-800">
//                           {faq.question}
//                         </span>
//                       </div>
//                       <ChevronDown
//                         className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
//                           isOpen ? "rotate-180" : ""
//                         }`}
//                       />
//                     </button>

//                     {isOpen && (
//                       <div className="p-4 pt-0 text-slate-600 text-sm border-t border-indigo-100 mt-2 relative">
//                         <div className="pt-3 whitespace-pre-wrap pr-16 leading-relaxed">
//                           {faq.answer}
//                         </div>

//                         {canManageFaq && (
//                           <div className="absolute right-4 top-3.5 flex items-center gap-1">
//                             <button
//                               type="button"
//                               onClick={() => openEditModal(faq)}
//                               title={t.editTooltip}
//                               className="text-slate-400 hover:text-blue-600 hover:bg-blue-50 p-1.5 rounded transition-colors cursor-pointer"
//                             >
//                               <Edit className="w-4 h-4" />
//                             </button>
//                             <button
//                               type="button"
//                               onClick={() => handleDelete(faq.id)}
//                               title={t.deleteTooltip}
//                               className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded transition-colors cursor-pointer"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* MODAL TAMBAH / EDIT FAQ */}
//       {modalMode && (
//         <div
//           className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
//           onClick={() => setModalMode(null)}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-indigo-600"
//           >
//             <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
//               <h3 className="text-xl font-bold text-slate-800">
//                 {modalMode === "edit" ? t.modalEditTitle : t.modalCreateTitle}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setModalMode(null)}
//                 className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-6 space-y-5">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t.categoryLabel}
//                 </label>
//                 {/* Value tetap disimpan dalam Bahasa Indonesia agar konsisten di DB */}
//                 <select
//                   required
//                   value={formData.category}
//                   onChange={(e) =>
//                     setFormData({ ...formData, category: e.target.value })
//                   }
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
//                 >
//                   <option value="Umum">{t.catUmum}</option>
//                   <option value="Akuntansi">{t.catAkuntansi}</option>
//                   <option value="Inventori">{t.catInventori}</option>
//                   <option value="Teknis Sistem">{t.catTeknis}</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t.questionLabel}
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   placeholder={t.questionPlaceholder}
//                   value={formData.question}
//                   onChange={(e) =>
//                     setFormData({ ...formData, question: e.target.value })
//                   }
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1">
//                   {t.answerLabel}
//                 </label>
//                 <textarea
//                   required
//                   rows={5}
//                   placeholder={t.answerPlaceholder}
//                   value={formData.answer}
//                   onChange={(e) =>
//                     setFormData({ ...formData, answer: e.target.value })
//                   }
//                   className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 resize-none text-sm leading-relaxed"
//                 />
//               </div>

//               <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() => setModalMode(null)}
//                   className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors cursor-pointer"
//                 >
//                   {t.cancel}
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSaving}
//                   className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors cursor-pointer"
//                 >
//                   {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
//                   {modalMode === "edit" ? t.saveChanges : t.publish}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// src/pages/FAQ.tsx
import { useState, useEffect, useCallback, type FormEvent } from "react";
import Swal from "sweetalert2";
import api from "../lib/axios";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import {
  HelpCircle,
  Plus,
  X,
  Loader2,
  Search,
  ChevronDown,
  Trash2,
  Edit,
} from "lucide-react";

type FAQItem = {
  id: number;
  category: string;
  question: string;
  answer: string;
  raw_category?: string;
  raw_question?: string;
  raw_answer?: string;
};

type AuthUserShape = {
  user?: {
    role?: string;
  } | null;
};

export default function FAQPage() {
  const { locale, t } = useLanguage();
  const auth = useAuth() as AuthUserShape;
  const userRole = auth?.user?.role || "Staff";
  const canManageFaq = userRole === "Admin" || userRole === "Direktur";

  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [openIds, setOpenIds] = useState<number[]>([]);

  // Modal Create / Edit State
  const [modalMode, setModalMode] = useState<"create" | "edit" | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    category: "Umum",
    question: "",
    answer: "",
  });

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/faqs", { params: { locale } });
      setFaqs(res.data.data || []);
    } catch (error) {
      console.error("Gagal mengambil data FAQ:", error);
      Swal.fire({
        icon: "error",
        title: t("faq.swalLoadFailTitle"),
        text: t("faq.swalLoadFailText"),
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setIsLoading(false);
    }
  }, [locale, t]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const toggleFaq = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openCreateModal = () => {
    setModalMode("create");
    setEditingId(null);
    setFormData({ category: "Umum", question: "", answer: "" });
  };

  const openEditModal = (faq: FAQItem) => {
    setModalMode("edit");
    setEditingId(faq.id);
    // Selalu gunakan teks sumber (raw_*) agar tidak menimpa DB dengan hasil auto-translate
    setFormData({
      category: faq.raw_category || faq.category || "Umum",
      question: faq.raw_question || faq.question,
      answer: faq.raw_answer || faq.answer,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const isEdit = modalMode === "edit" && editingId !== null;
      const res = isEdit
        ? await api.put(`/faqs/${editingId}`, formData)
        : await api.post("/faqs", formData);

      setModalMode(null);
      setEditingId(null);
      setFormData({ category: "Umum", question: "", answer: "" });
      await fetchData();

      Swal.fire({
        icon: "success",
        title: t("faq.swalSuccessTitle"),
        text:
          res.data.message ||
          (isEdit ? t("faq.swalUpdated") : t("faq.swalCreated")),
        timer: 3000,
        timerProgressBar: true,
        showConfirmButton: false,
      });
    } catch (error: unknown) {
      const errMsg =
        (error as { response?: { data?: { error?: string } } })?.response?.data
          ?.error || t("faq.swalSaveFail");
      Swal.fire({
        icon: "error",
        title: t("faq.swalErrorTitle"),
        text: errMsg,
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    const confirm = await Swal.fire({
      title: t("faq.deleteConfirmTitle"),
      text: t("faq.deleteConfirmText"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#64748b",
      confirmButtonText: t("faq.deleteConfirmBtn"),
      cancelButtonText: t("faq.cancel"),
      reverseButtons: true,
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await api.delete(`/faqs/${id}`);
      setOpenIds((prev) => prev.filter((item) => item !== id));
      await fetchData();

      Swal.fire({
        icon: "success",
        title: t("faq.swalSuccessTitle"),
        text: res.data.message || t("faq.swalDeleted"),
        timer: 2500,
        timerProgressBar: true,
        showConfirmButton: false,
      });
    } catch (error: unknown) {
      const errMsg =
        (error as { response?: { data?: { error?: string } } })?.response?.data
          ?.error || t("faq.swalDeleteFail");
      Swal.fire({
        icon: "error",
        title: t("faq.swalErrorTitle"),
        text: errMsg,
        confirmButtonColor: "#ef4444",
      });
    }
  };

  const filteredFaqs = faqs.filter((f) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      f.question.toLowerCase().includes(q) ||
      f.answer.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 pb-10 max-w-4xl mx-auto text-slate-800">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <HelpCircle className="w-7 h-7 text-indigo-500" /> {t("faq.title")}
          </h1>
          <p className="text-slate-500 mt-1">{t("faq.subtitle")}</p>
        </div>

        {/* Hanya Admin / Direktur yang bisa tambah FAQ */}
        {canManageFaq && (
          <button
            type="button"
            onClick={openCreateModal}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> {t("faq.addBtn")}
          </button>
        )}
      </div>

      {/* KONTEN FAQ */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t("faq.searchPlaceholder")}
              className="w-full pl-9 pr-4 py-3 border border-slate-300 bg-white text-slate-800 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
            />
          </div>
        </div>

        <div className="p-6">
          {isLoading ? (
            <div className="text-center text-slate-500 py-10 animate-pulse">
              {t("faq.loading")}
            </div>
          ) : faqs.length === 0 ? (
            <div className="text-center text-slate-500 py-10">
              {t("faq.empty")}
            </div>
          ) : filteredFaqs.length === 0 ? (
            <div className="text-center text-slate-500 py-10">
              {t("faq.emptySearch")}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = openIds.includes(faq.id);
                return (
                  <div
                    key={faq.id}
                    className={`border rounded-lg transition-colors overflow-hidden ${
                      isOpen
                        ? "border-indigo-200 bg-indigo-50/20"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between gap-3 p-4 text-left focus:outline-none hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-y-1">
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded mr-3">
                          {faq.category}
                        </span>
                        <span className="font-semibold text-slate-800">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="p-4 pt-0 text-slate-600 text-sm border-t border-indigo-100 mt-2 relative">
                        <div className="pt-3 whitespace-pre-wrap pr-16 leading-relaxed">
                          {faq.answer}
                        </div>

                        {canManageFaq && (
                          <div className="absolute right-4 top-3.5 flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEditModal(faq)}
                              title={t("faq.editTooltip")}
                              className="text-slate-400 hover:text-blue-600 hover:bg-blue-50 p-1.5 rounded transition-colors cursor-pointer"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(faq.id)}
                              title={t("faq.deleteTooltip")}
                              className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* MODAL TAMBAH / EDIT FAQ */}
      {modalMode && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setModalMode(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col border-t-4 border-indigo-600"
          >
            <div className="flex justify-between items-center p-5 border-b border-slate-200 bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800">
                {modalMode === "edit"
                  ? t("faq.modalEditTitle")
                  : t("faq.modalCreateTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("faq.categoryLabel")}
                </label>
                {/* Value tetap disimpan dalam Bahasa Indonesia agar konsisten di DB */}
                <select
                  required
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Umum">{t("faq.catUmum")}</option>
                  <option value="Akuntansi">{t("faq.catAkuntansi")}</option>
                  <option value="Inventori">{t("faq.catInventori")}</option>
                  <option value="Teknis Sistem">{t("faq.catTeknis")}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("faq.questionLabel")}
                </label>
                <input
                  type="text"
                  required
                  placeholder={t("faq.questionPlaceholder")}
                  value={formData.question}
                  onChange={(e) =>
                    setFormData({ ...formData, question: e.target.value })
                  }
                  className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  {t("faq.answerLabel")}
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder={t("faq.answerPlaceholder")}
                  value={formData.answer}
                  onChange={(e) =>
                    setFormData({ ...formData, answer: e.target.value })
                  }
                  className="w-full border border-slate-300 bg-white text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 resize-none text-sm leading-relaxed"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-bold transition-colors cursor-pointer"
                >
                  {t("faq.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-lg font-bold shadow-md flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {modalMode === "edit"
                    ? t("faq.saveChanges")
                    : t("faq.publish")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}