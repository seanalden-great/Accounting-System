// src/contexts/LanguageContext.tsx
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

export type Locale = "id" | "en";

const translations: Record<Locale, Record<string, string>> = {
  id: {
    // --- HEADER & QUICK PAY ---
    "header.notifTitle": "Pusat Notifikasi Keuangan",
    "header.overdue": "Lewat Tempo (Menunggak)",
    "header.today": "Jatuh Tempo Hari Ini",
    "header.upcoming": "Mendekati H-7",
    "header.poDebt": "Tagihan Pembelian (Hutang)",
    "header.soReceivable": "Tagihan Penjualan (Piutang)",
    "header.dueLabel": "Tempo:",
    "header.dueDateLabel": "Jatuh Tempo:",
    "header.noAlerts": "Selamat! Tidak ada tagihan mendesak.",
    "header.myProfile": "Profil Saya",
    "header.qpReceiveTitle": "Terima Pembayaran Piutang",
    "header.qpPayTitle": "Bayar Hutang Pemasok",
    "header.qpTotalBill": "Total Tagihan",
    "header.qpSelectAccount": "Pilih Rekening Transaksi",
    "header.qpSelectAccountPlaceholder": "-- Pilih Kas atau Bank --",
    "header.qpPaymentDate": "Tanggal Pelunasan",
    "header.qpInfo":
      "Transaksi ini akan memotong saldo tagihan dan langsung dicatat ke Jurnal Buku Besar Bank terpilih.",
    "header.qpConfirm": "Dana akan langsung dicatat ke Jurnal Bank. Lanjutkan?",
    "header.cancel": "Batal",
    "header.processing": "Memproses...",
    "header.payNow": "Lunasi",

    // --- DASHBOARD ---
    "dash.loading": "Memuat Dashboard Keuangan...",
    "dash.title": "Dashboard Keuangan",
    "dash.subtitle": "Ringkasan bisnis PT Mekatata Perkasa Makmur (Bulan {month})",
    "dash.getIcs": "Dapatkan Tautan Kalender (ICS)",
    "dash.alertOverdueTitle":
      "Peringatan Kritis! Terdapat {count} Tagihan Lewat Jatuh Tempo",
    "dash.alertOverdueDesc": "Tagihan ini sudah menunggak di luar jadwal.",
    "dash.icsLink": "Tautan ICS Google Calendar",
    "dash.alertTodayTitle": "Hari Ini! Terdapat {count} Tagihan Jatuh Tempo",
    "dash.alertTodayPrefix": "Sesuai sinkronisasi",
    "dash.icsCalendar": "Kalender ICS",
    "dash.alertTodaySuffix": ", mohon segera lunasi hari ini.",
    "dash.alertUpcomingTitle":
      "Perhatian! Terdapat {count} Tagihan Terjadwal (H-7)",
    "dash.alertUpcomingPrefix": "Tersedia di",
    "dash.icsSubscribe": "Tautan Berlangganan ICS",
    "dash.salesTarget": "Target Penjualan (Bulan Ini)",
    "dash.netProfitMargin": "Net Profit Margin",
    "dash.healthyRatio": "Batas rasio sehat standar industri > 10%",
    "dash.quickActions": "Jalan Pintas Operasional",
    "dash.createSO": "Buat Penjualan (SO)",
    "dash.createPO": "Buat Pembelian (PO)",
    "dash.recordExpense": "Catat Biaya (KBD)",
    "dash.stockMutation": "Stok & Mutasi Gudang",
    "dash.totalRevenue": "Total Pendapatan",
    "dash.salesThisMonth": "Penjualan bulan ini",
    "dash.totalExpense": "Total Pengeluaran",
    "dash.purchaseAndOp": "Pembelian & Biaya operasional",
    "dash.estNetProfit": "Laba Bersih Estimasi",
    "dash.currentPeriod": "Periode berjalan",
    "dash.cashBankBalance": "Saldo Kas & Bank",
    "dash.activeLiquid": "Total aset likuid aktif",
    "dash.cashFlow6M": "Arus Kas (6 Bulan Terakhir)",
    "dash.cashIn": "Uang Masuk (Kas)",
    "dash.cashOut": "Uang Keluar (Kas)",
    "dash.receivables": "Piutang Pelanggan",
    "dash.noReceivables": "Bagus! Tidak ada piutang.",
    "dash.payables": "Hutang Pemasok",
    "dash.noPayables": "Bagus! Tidak ada hutang.",
    "dash.lowStockAlert": "Peringatan Stok Menipis",
    "dash.remaining": "Tersisa",
    "dash.stockSafe": "Aman. Stok gudang mencukupi.",
    "dash.topProducts": "Produk Terlaris (Bulan Ini)",
    "dash.sold": "Terjual",
    "dash.noSalesData": "Belum ada data penjualan di bulan ini.",
    "dash.topCustomers": "Klien Terbaik (Bulan Ini)",
    "dash.generalCustomer": "Pelanggan Umum",
    "dash.totalSpent": "Total Belanja",
    "dash.noCustomerTx": "Belum ada transaksi pelanggan.",
    "dash.journalHistory": "Riwayat Jurnal",
    "dash.viewAll": "Lihat Semua",
    "dash.noJournal": "Belum ada aktivitas jurnal tercatat.",
    "dash.expenseStructure": "Struktur Pengeluaran (Bulan Ini)",
    "dash.poGoods": "Pembelian Brg (PO)",
    "dash.opExpense": "Biaya Operasional (KBD)",
    "dash.noExpenseMonth": "Belum ada pengeluaran bulan ini",
    "dash.expenseDesc": "Perbandingan belanja stok barang vs biaya operasional",
    "dash.bankLiquidity": "Distribusi Likuiditas Bank",
    "dash.noBalance": "Belum ada saldo",
    "dash.noData": "Belum ada data",
    "dash.bankDesc":
      "Persentase sebaran likuiditas perusahaan di berbagai rekening",
    "dash.modalOverdue": "Rincian Tagihan Menunggak (Overdue)",
    "dash.modalToday": "Rincian Jatuh Tempo Hari Ini",
    "dash.modalUpcoming": "Rincian Mendekati Jatuh Tempo (H-7)",
    "dash.poLabel": "Hutang Pemasok (PO)",
    "dash.soLabel": "Piutang Pelanggan (SO)",
    "dash.payArrow": "Bayar",
    "dash.collectArrow": "Tagih",

    // --- SIDEBAR ---
    "sidebar.expand": "Perluas Sidebar",
    "sidebar.collapse": "Perkecil Sidebar",
    "sidebar.home": "Beranda",
    "sidebar.approvals": "Pusat Persetujuan",
    "sidebar.sales": "Penjualan",
    "sidebar.analyticsOverview": "Overview Analitik",
    "sidebar.salesOrder": "Pesanan Penjualan",
    "sidebar.salesDelivery": "Pengiriman Penjualan",
    "sidebar.salesBill": "Tagihan Penjualan",
    "sidebar.salesAging": "Umur Piutang (AR)",
    "sidebar.purchases": "Pembelian",
    "sidebar.purchaseOrder": "Pesanan Pembelian",
    "sidebar.purchaseDelivery": "Penerimaan Pembelian",
    "sidebar.purchaseBill": "Tagihan Pembelian",
    "sidebar.purchaseAging": "Umur Hutang (AP)",
    "sidebar.expenses": "Biaya",
    "sidebar.products": "Produk",
    "sidebar.inventory": "Inventori",
    "sidebar.warehouses": "Data Gudang",
    "sidebar.stockAdjustments": "Stok & Penyesuaian",
    "sidebar.fixedAssets": "Aset Tetap",
    "sidebar.cashBank": "Kas & Bank",
    "sidebar.generalJournal": "Buku Jurnal Umum",
    "sidebar.generalLedger": "Buku Besar (Ledger)",
    "sidebar.bankReconciliation": "Rekonsiliasi Bank",
    "sidebar.coa": "Akun CoA",
    "sidebar.contacts": "Kontak",
    "sidebar.payroll": "Payroll",
    "sidebar.financialReports": "Laporan Keuangan",
    "sidebar.profitLoss": "Laba Rugi",
    "sidebar.balanceSheet": "Neraca",
    "sidebar.cashFlow": "Arus Kas (Cash Flow)",
    "sidebar.settings": "Pengaturan",
    "sidebar.faq": "Bantuan / FAQ",
    "sidebar.rolePrefix": "Role:",
    "sidebar.logoutTitle": "Keluar dari Sistem",
    "sidebar.logoutModalTitle": "Akhiri Sesi?",
    "sidebar.logoutModalDesc":
      "Sesi kerja Anda saat ini akan diakhiri dan Anda akan keluar dari sistem.",
    "sidebar.cancel": "Batal",
    "sidebar.confirmLogout": "Ya, Logout!",

    // --- APPROVALS ---
    "approvals.title": "Pusat Persetujuan",
    "approvals.subtitle":
      "Verifikasi dan otorisasi seluruh dokumen transaksional perusahaan di satu tempat.",
    "approvals.rejectSelected": "Tolak Terpilih",
    "approvals.approveSelected": "Setujui Terpilih (Approve All)",
    "approvals.pendingQueue": "Dokumen Menunggu Antrean",
    "approvals.selectedCount": "{count} terpilih",
    "approvals.colDate": "Tanggal",
    "approvals.colDocType": "Tipe Dokumen",
    "approvals.colRefNo": "No. Referensi",
    "approvals.colParty": "Pihak Terkait",
    "approvals.colAmount": "Nilai Transaksi",
    "approvals.colQuickAction": "Aksi Kilat",
    "approvals.loading": "Memuat dokumen menunggu persetujuan...",
    "approvals.docTypeSO": "Pesanan Penjualan (SO)",
    "approvals.docTypePO": "Pesanan Pembelian (PO)",
    "approvals.approve": "Setujui",
    "approvals.reject": "Tolak",
    "approvals.emptyTitle": "Meja kerja bersih!",
    "approvals.emptyDesc":
      "Tidak ada dokumen yang memerlukan persetujuan Anda saat ini.",
    "approvals.errLoad": "Gagal memuat antrean persetujuan.",
    "approvals.errGeneral": "Terjadi kesalahan.",
    "approvals.errProcess": "Gagal memproses dokumen.",
    "approvals.errNetwork": "Tidak dapat terhubung ke server.",
    "approvals.successProcess": "Dokumen berhasil diproses.",
    "approvals.confirmApproveSingle":
      "Anda yakin ingin menyetujui dokumen {ref}?",
    "approvals.confirmRejectSingle":
      "Anda yakin ingin menolak dokumen {ref}?",
    "approvals.selectAtLeastOne":
      "Silakan centang minimal satu dokumen terlebih dahulu!",
    "approvals.confirmApproveBulk":
      "Anda akan menyetujui {count} dokumen sekaligus. Lanjutkan?",
    "approvals.confirmRejectBulk":
      "Anda akan menolak {count} dokumen sekaligus. Lanjutkan?",
    "approvals.bulkResult":
      "{success} dokumen berhasil diproses, {fail} gagal.",
  },
  en: {
    // --- HEADER & QUICK PAY ---
    "header.notifTitle": "Financial Notification Center",
    "header.overdue": "Overdue Bills",
    "header.today": "Due Today",
    "header.upcoming": "Upcoming (Within 7 Days)",
    "header.poDebt": "Purchase Bill (Payable)",
    "header.soReceivable": "Sales Invoice (Receivable)",
    "header.dueLabel": "Due:",
    "header.dueDateLabel": "Due Date:",
    "header.noAlerts": "Great! No urgent bills at the moment.",
    "header.myProfile": "My Profile",
    "header.qpReceiveTitle": "Receive Receivable Payment",
    "header.qpPayTitle": "Pay Supplier Debt",
    "header.qpTotalBill": "Total Amount",
    "header.qpSelectAccount": "Select Transaction Account",
    "header.qpSelectAccountPlaceholder": "-- Select Cash or Bank --",
    "header.qpPaymentDate": "Payment Date",
    "header.qpInfo":
      "This transaction will settle the bill balance and automatically post to the selected Bank Ledger.",
    "header.qpConfirm":
      "Funds will be posted directly to the Bank Journal. Continue?",
    "header.cancel": "Cancel",
    "header.processing": "Processing...",
    "header.payNow": "Settle",

    // --- DASHBOARD ---
    "dash.loading": "Loading Financial Dashboard...",
    "dash.title": "Financial Dashboard",
    "dash.subtitle": "Business summary of PT Mekatata Perkasa Makmur ({month})",
    "dash.getIcs": "Get Calendar Feed (ICS)",
    "dash.alertOverdueTitle":
      "Critical Warning! {count} Overdue Bill(s) Found",
    "dash.alertOverdueDesc": "These bills are past their scheduled due date.",
    "dash.icsLink": "Google Calendar ICS Link",
    "dash.alertTodayTitle": "Due Today! {count} Bill(s) Need Attention",
    "dash.alertTodayPrefix": "Synced with",
    "dash.icsCalendar": "ICS Calendar",
    "dash.alertTodaySuffix": ", please settle them today.",
    "dash.alertUpcomingTitle":
      "Heads Up! {count} Scheduled Bill(s) Due Within 7 Days",
    "dash.alertUpcomingPrefix": "Available on",
    "dash.icsSubscribe": "ICS Subscription Link",
    "dash.salesTarget": "Sales Target (This Month)",
    "dash.netProfitMargin": "Net Profit Margin",
    "dash.healthyRatio": "Healthy industry benchmark > 10%",
    "dash.quickActions": "Operational Quick Actions",
    "dash.createSO": "Create Sales (SO)",
    "dash.createPO": "Create Purchase (PO)",
    "dash.recordExpense": "Record Expense (KBD)",
    "dash.stockMutation": "Stock & Warehouse",
    "dash.totalRevenue": "Total Revenue",
    "dash.salesThisMonth": "Sales this month",
    "dash.totalExpense": "Total Expenses",
    "dash.purchaseAndOp": "Purchases & operational costs",
    "dash.estNetProfit": "Estimated Net Profit",
    "dash.currentPeriod": "Current period",
    "dash.cashBankBalance": "Cash & Bank Balance",
    "dash.activeLiquid": "Total active liquid assets",
    "dash.cashFlow6M": "Cash Flow (Last 6 Months)",
    "dash.cashIn": "Cash Inflow",
    "dash.cashOut": "Cash Outflow",
    "dash.receivables": "Customer Receivables",
    "dash.noReceivables": "Great! No outstanding receivables.",
    "dash.payables": "Supplier Payables",
    "dash.noPayables": "Great! No outstanding payables.",
    "dash.lowStockAlert": "Low Stock Alert",
    "dash.remaining": "Left",
    "dash.stockSafe": "Safe. Warehouse stock is sufficient.",
    "dash.topProducts": "Top Products (This Month)",
    "dash.sold": "Sold",
    "dash.noSalesData": "No sales data for this month yet.",
    "dash.topCustomers": "Top Clients (This Month)",
    "dash.generalCustomer": "General Customer",
    "dash.totalSpent": "Total Spent",
    "dash.noCustomerTx": "No customer transactions yet.",
    "dash.journalHistory": "Journal History",
    "dash.viewAll": "View All",
    "dash.noJournal": "No journal entries recorded yet.",
    "dash.expenseStructure": "Expense Structure (This Month)",
    "dash.poGoods": "Inventory Purchases (PO)",
    "dash.opExpense": "Operational Expenses (KBD)",
    "dash.noExpenseMonth": "No expenses this month",
    "dash.expenseDesc": "Comparison of inventory purchases vs operational costs",
    "dash.bankLiquidity": "Bank Liquidity Distribution",
    "dash.noBalance": "No balance yet",
    "dash.noData": "No data yet",
    "dash.bankDesc": "Liquidity distribution across company bank accounts",
    "dash.modalOverdue": "Overdue Bills Details",
    "dash.modalToday": "Bills Due Today",
    "dash.modalUpcoming": "Upcoming Bills (Next 7 Days)",
    "dash.poLabel": "Supplier Payable (PO)",
    "dash.soLabel": "Customer Receivable (SO)",
    "dash.payArrow": "Pay",
    "dash.collectArrow": "Collect",

    // --- SIDEBAR ---
    "sidebar.expand": "Expand Sidebar",
    "sidebar.collapse": "Collapse Sidebar",
    "sidebar.home": "Dashboard",
    "sidebar.approvals": "Approval Center",
    "sidebar.sales": "Sales",
    "sidebar.analyticsOverview": "Analytics Overview",
    "sidebar.salesOrder": "Sales Orders",
    "sidebar.salesDelivery": "Sales Deliveries",
    "sidebar.salesBill": "Sales Invoices",
    "sidebar.salesAging": "Receivable Aging (AR)",
    "sidebar.purchases": "Purchases",
    "sidebar.purchaseOrder": "Purchase Orders",
    "sidebar.purchaseDelivery": "Purchase Receipts",
    "sidebar.purchaseBill": "Purchase Bills",
    "sidebar.purchaseAging": "Payable Aging (AP)",
    "sidebar.expenses": "Expenses",
    "sidebar.products": "Products",
    "sidebar.inventory": "Inventory",
    "sidebar.warehouses": "Warehouses",
    "sidebar.stockAdjustments": "Stock & Adjustments",
    "sidebar.fixedAssets": "Fixed Assets",
    "sidebar.cashBank": "Cash & Bank",
    "sidebar.generalJournal": "General Journal",
    "sidebar.generalLedger": "General Ledger",
    "sidebar.bankReconciliation": "Bank Reconciliation",
    "sidebar.coa": "Chart of Accounts",
    "sidebar.contacts": "Contacts",
    "sidebar.payroll": "Payroll",
    "sidebar.financialReports": "Financial Reports",
    "sidebar.profitLoss": "Profit & Loss",
    "sidebar.balanceSheet": "Balance Sheet",
    "sidebar.cashFlow": "Cash Flow",
    "sidebar.settings": "Settings",
    "sidebar.faq": "Help / FAQ",
    "sidebar.rolePrefix": "Role:",
    "sidebar.logoutTitle": "Log Out",
    "sidebar.logoutModalTitle": "End Session?",
    "sidebar.logoutModalDesc":
      "Your current work session will end and you will be logged out of the system.",
    "sidebar.cancel": "Cancel",
    "sidebar.confirmLogout": "Yes, Logout!",

    // --- APPROVALS ---
    "approvals.title": "Approval Center",
    "approvals.subtitle":
      "Verify and authorize all company transactional documents in one place.",
    "approvals.rejectSelected": "Reject Selected",
    "approvals.approveSelected": "Approve Selected (Approve All)",
    "approvals.pendingQueue": "Pending Documents",
    "approvals.selectedCount": "{count} selected",
    "approvals.colDate": "Date",
    "approvals.colDocType": "Document Type",
    "approvals.colRefNo": "Reference No.",
    "approvals.colParty": "Related Party",
    "approvals.colAmount": "Transaction Amount",
    "approvals.colQuickAction": "Quick Actions",
    "approvals.loading": "Loading pending documents...",
    "approvals.docTypeSO": "Sales Order (SO)",
    "approvals.docTypePO": "Purchase Order (PO)",
    "approvals.approve": "Approve",
    "approvals.reject": "Reject",
    "approvals.emptyTitle": "All caught up!",
    "approvals.emptyDesc":
      "There are no documents requiring your approval at the moment.",
    "approvals.errLoad": "Failed to load approval queue.",
    "approvals.errGeneral": "An error occurred.",
    "approvals.errProcess": "Failed to process document.",
    "approvals.errNetwork": "Unable to connect to the server.",
    "approvals.successProcess": "Document processed successfully.",
    "approvals.confirmApproveSingle":
      "Are you sure you want to approve document {ref}?",
    "approvals.confirmRejectSingle":
      "Are you sure you want to reject document {ref}?",
    "approvals.selectAtLeastOne":
      "Please select at least one document first!",
    "approvals.confirmApproveBulk":
      "You are about to approve {count} documents at once. Continue?",
    "approvals.confirmRejectBulk":
      "You are about to reject {count} documents at once. Continue?",
    "approvals.bulkResult":
      "{success} document(s) processed successfully, {fail} failed.",
  },
};

type LanguageContextType = {
  locale: Locale;
  setLocale: (lang: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === "undefined") return "id";
    return (localStorage.getItem("app-locale") as Locale) || "id";
  });

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (lang: Locale) => {
    setLocaleState(lang);
    localStorage.setItem("app-locale", lang);
  };

  const t = (key: string, params?: Record<string, string | number>): string => {
    let text = translations[locale][key] ?? translations.id[key] ?? key;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, String(v));
      });
    }
    return text;
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage harus dipakai di dalam <LanguageProvider>");
  }
  return ctx;
}