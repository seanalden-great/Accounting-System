// src/pages/ProductDetailPage.tsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Box,
  Printer,
  FileText,
  Download,
  ShoppingBag,
  ShoppingCart,
  Settings,
} from "lucide-react";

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
};

type TxRow = {
  id: number;
  date: string;
  reference_no: string;
  contact_name: string;
  quantity: number;
  price: number;
};

type AdjRow = {
  id: number;
  date: string;
  type: string;
  quantity: number;
  reason: string;
};

type LedgerRow = {
  date: string;
  type: string;
  ref: string;
  contact: string;
  qty_in: number;
  qty_out: number;
  balance: number;
  price: number;
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [purchaseHistory, setPurchaseHistory] = useState<TxRow[]>([]);
  const [saleHistory, setSaleHistory] = useState<TxRow[]>([]);
  const [adjustments, setAdjustments] = useState<AdjRow[]>([]);
  const [ledger, setLedger] = useState<LedgerRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${API_BASE}/products/${id}`, {
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
      .then((r) => r.json())
      .then((json) => {
        setProduct(json.product || null);
        setPurchaseHistory(json.purchaseHistory || []);
        setSaleHistory(json.saleHistory || []);
        setAdjustments(json.adjustments || []);
        setLedger(json.ledger || []);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="p-10 text-center text-slate-500 animate-pulse">Memuat Kartu Stok...</div>;
  }
  if (!product) {
    return <div className="p-10 text-center text-slate-500">Produk tidak ditemukan.</div>;
  }

  const handleExportCsv = () => {
    const reportTitle = `KARTU STOK (BIN CARD) - ${product.name.toUpperCase()}`;
    const dateExport = new Date().toLocaleString("id-ID");
    const lines = [
      `"PT. MEKATATA PERKASA MAKMUR"`,
      `"${reportTitle}"`,
      `"SKU: ${product.sku}","Kategori: ${product.category || "-"}"`,
      `"Diekspor pada: ${dateExport}"`,
      "",
      "Tanggal,No. Referensi,Keterangan,Kontak / Gudang,Masuk (Qty),Keluar (Qty),Saldo Sisa,Harga Ref (Rp)",
      ...ledger.map(
        (r) =>
          `${new Date(r.date).toLocaleDateString("id-ID")},"${r.ref}","${r.type}","${r.contact}",${r.qty_in},${r.qty_out},${r.balance},${r.price}`
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Kartu_Stok_${product.sku}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintLedger = () => {
    const reportTitle = `KARTU STOK (BIN CARD) - ${product.name.toUpperCase()}`;
    const dateExport = new Date().toLocaleString("id-ID");
    const rowsHtml = ledger
      .map((r) => {
        const bg =
          r.type === "Barang Masuk (PO)"
            ? "#ecfdf5"
            : r.type === "Barang Keluar (SO)"
            ? "#fff1f2"
            : "#f8fafc";
        return `<tr style="background:${bg};">
          <td style="text-align:center;">${new Date(r.date).toLocaleDateString("id-ID")}</td>
          <td style="text-align:center;font-weight:bold;">${r.ref}</td>
          <td><b>${r.type}</b><br><span style="font-size:10px;color:#555;">${r.contact}</span></td>
          <td style="text-align:center;font-weight:bold;color:#059669;">${r.qty_in > 0 ? `+${r.qty_in}` : "-"}</td>
          <td style="text-align:center;font-weight:bold;color:#e11d48;">${r.qty_out > 0 ? `-${r.qty_out}` : "-"}</td>
          <td style="text-align:center;font-weight:bold;font-size:13px;color:#1e40af;">${r.balance}</td>
          <td style="text-align:right;">${r.price > 0 ? formatRp(r.price) : "-"}</td>
        </tr>`;
      })
      .join("");

    const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Kartu Stok - ${product.sku}</title>
  <style>
    @page { size: A4 portrait; margin: 15mm; }
    body { font-family: Helvetica, Arial, sans-serif; font-size: 12px; color: #222; padding: 16px; }
    table { width: 100%; border-collapse: collapse; margin-top: 15px; }
    th, td { border: 1px solid #cbd5e1; padding: 8px 10px; }
    th { background: #1e40af; color: #fff; text-align: center; font-size: 11px; text-transform: uppercase; }
    @media print { .no-print { display: none; } }
  </style>
</head>
<body onload="window.print()">
  <button class="no-print" onclick="window.print()" style="margin-bottom:16px;padding:8px 14px;background:#1e40af;color:#fff;border:none;border-radius:4px;font-weight:bold;cursor:pointer;">🖨️ Cetak Laporan (PDF)</button>
  <div style="border-bottom:2px solid #1e40af;padding-bottom:10px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:flex-end;">
    <div style="font-size:20px;font-weight:bold;color:#1e40af;">PT. MEKATATA PERKASA MAKMUR</div>
    <div style="font-size:16px;font-weight:bold;text-align:right;">${reportTitle}</div>
  </div>
  <div style="display:flex;justify-content:space-between;background:#f8fafc;padding:10px 15px;border:1px solid #e2e8f0;">
    <div>Nama Barang: <b style="font-size:15px;">${product.name}</b><br>SKU: <b>${product.sku}</b> | Kategori: <b>${product.category || "-"}</b></div>
    <div style="text-align:right;">Waktu Cetak:<br><b>${dateExport}</b></div>
  </div>
  <table>
    <thead>
      <tr>
        <th>Tanggal</th><th>No. Dokumen</th><th>Keterangan / Relasi</th>
        <th>Masuk</th><th>Keluar</th><th>Saldo Sisa</th><th style="text-align:right;">Harga Ref.</th>
      </tr>
    </thead>
    <tbody>${rowsHtml || '<tr><td colspan="7" style="text-align:center;padding:20px;">Belum ada pergerakan transaksi.</td></tr>'}</tbody>
  </table>
</body>
</html>`;

    const win = window.open("", "_blank");
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    }
  };

  return (
    <div className="space-y-6 pb-10 text-slate-800">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-4">
          <Link
            to="/produk"
            className="text-slate-400 hover:text-blue-600 bg-white p-2 rounded-lg shadow-sm border border-slate-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
              <Box className="text-blue-600 w-6 h-6" /> Detail Kartu Stok: {product.name}
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">
              SKU: <span className="font-mono font-bold">{product.sku}</span> | Kategori:{" "}
              {product.category || "-"}
            </p>
          </div>
        </div>

        <div className="relative group z-20">
          <button
            type="button"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-sm flex items-center gap-2"
          >
            <Printer className="w-4 h-4" /> Ekspor Kartu Stok
          </button>
          <div className="absolute right-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
            <div className="px-3 py-2 bg-slate-50 border-b font-bold text-xs text-slate-500 uppercase">
              Pilih Format Cetak
            </div>
            <button
              type="button"
              onClick={handlePrintLedger}
              className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 border-b flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-indigo-500" /> Cetak Dokumen (PDF)
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="w-full text-left px-4 py-3 text-sm font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-emerald-500" /> Unduh Excel (CSV)
            </button>
          </div>
        </div>
      </div>

      {/* METRIK */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <p className="text-xs text-slate-500 font-bold uppercase mb-1">Total Stok Beredar</p>
          <h3 className={`text-2xl font-black ${product.stock <= 0 ? "text-red-500" : "text-emerald-600"}`}>
            {product.stock ?? 0}{" "}
            <span className="text-sm font-medium text-slate-400">{product.unit}</span>
          </h3>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 border-l-4 border-l-orange-500">
          <p className="text-xs text-slate-500 font-bold uppercase mb-1">HPP (Moving Average)</p>
          <h3 className="text-xl font-bold text-orange-600">{formatRp(product.hpp)}</h3>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <p className="text-xs text-slate-500 font-bold uppercase mb-1">Harga Jual Acuan</p>
          <h3 className="text-xl font-bold text-slate-700">{formatRp(product.sell_price)}</h3>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <p className="text-xs text-slate-500 font-bold uppercase mb-1">Harga Beli Akhir</p>
          <h3 className="text-xl font-bold text-slate-700">{formatRp(product.buy_price)}</h3>
        </div>
      </div>

      {/* HISTORI PENJUALAN */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-indigo-100 bg-indigo-50 font-bold text-indigo-800 flex items-center gap-2 text-sm uppercase">
          <ShoppingBag className="w-4 h-4" /> Histori Penjualan (Barang Keluar)
        </div>
        <div className="overflow-x-auto max-h-64">
          <table className="w-full text-left text-sm">
            <thead className="bg-white sticky top-0 border-b">
              <tr>
                <th className="p-3 text-slate-500">Tanggal</th>
                <th className="p-3 text-slate-500">Customer</th>
                <th className="p-3 text-slate-500 text-center">Qty Keluar</th>
                <th className="p-3 text-slate-500 text-right">Harga Satuan</th>
              </tr>
            </thead>
            <tbody>
              {saleHistory.length > 0 ? (
                saleHistory.map((sh) => (
                  <tr key={sh.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-3">{new Date(sh.date).toLocaleDateString("id-ID")}</td>
                    <td className="p-3 font-bold">
                      {sh.contact_name}
                      <span className="block text-[10px] text-slate-400 font-mono">{sh.reference_no}</span>
                    </td>
                    <td className="p-3 text-center font-black text-indigo-600 text-lg">{sh.quantity}</td>
                    <td className="p-3 text-right font-semibold">{formatRp(sh.price)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-slate-500">
                    Belum ada riwayat penjualan produk ini.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* HISTORI PEMBELIAN */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-orange-100 bg-orange-50 font-bold text-orange-800 flex items-center gap-2 text-sm uppercase">
          <ShoppingCart className="w-4 h-4" /> Histori Pembelian (Barang Masuk)
        </div>
        <div className="overflow-x-auto max-h-64">
          <table className="w-full text-left text-sm">
            <thead className="bg-white sticky top-0 border-b">
              <tr>
                <th className="p-3 text-slate-500">Tanggal</th>
                <th className="p-3 text-slate-500">Supplier</th>
                <th className="p-3 text-slate-500 text-center">Qty Masuk</th>
                <th className="p-3 text-slate-500 text-right">Harga Beli</th>
              </tr>
            </thead>
            <tbody>
              {purchaseHistory.length > 0 ? (
                purchaseHistory.map((ph) => (
                  <tr key={ph.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-3">{new Date(ph.date).toLocaleDateString("id-ID")}</td>
                    <td className="p-3 font-bold">
                      {ph.contact_name}
                      <span className="block text-[10px] text-slate-400 font-mono">{ph.reference_no}</span>
                    </td>
                    <td className="p-3 text-center font-black text-orange-600 text-lg">{ph.quantity}</td>
                    <td className="p-3 text-right font-semibold">{formatRp(ph.price)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-slate-500">
                    Belum ada riwayat pembelian produk ini.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* HISTORI STOCK OPNAME */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-teal-100 bg-teal-50 font-bold text-teal-800 flex items-center gap-2 text-sm uppercase">
          <Settings className="w-4 h-4" /> Histori Stock Opname (Penyesuaian)
        </div>
        <div className="overflow-x-auto max-h-64">
          <table className="w-full text-left text-sm">
            <thead className="bg-white sticky top-0 border-b">
              <tr>
                <th className="p-3 text-slate-500">Tanggal</th>
                <th className="p-3 text-slate-500 text-center">Mutasi</th>
                <th className="p-3 text-slate-500">Catatan / Alasan</th>
              </tr>
            </thead>
            <tbody>
              {adjustments.length > 0 ? (
                adjustments.map((adj) => (
                  <tr key={adj.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-3">{new Date(adj.date).toLocaleDateString("id-ID")}</td>
                    <td
                      className={`p-3 text-center font-black text-lg ${
                        adj.type === "Penambahan" ? "text-teal-600" : "text-red-600"
                      }`}
                    >
                      {adj.type === "Penambahan" ? "+" : "-"}
                      {adj.quantity}
                    </td>
                    <td className="p-3 text-xs text-slate-600 italic">{adj.reason}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="p-6 text-center text-slate-500">
                    Belum ada riwayat penyesuaian stok.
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