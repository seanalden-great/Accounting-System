// src/pages/PrintSaleQuotationPage.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type SaleItem = {
  id: number;
  product_sku: string;
  quantity: number;
  price: number;
  tax_rate: number;
  sub_total: number;
  product?: { name: string; unit?: string };
};

type Sale = {
  id: number;
  date: string;
  due_date: string;
  reference_no: string;
  total: number;
  total_tax: number;
  contact?: { name: string; address?: string; phone?: string };
  items?: SaleItem[];
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const formatRp = (v: number) => `Rp ${Math.round(v).toLocaleString("id-ID")}`;
const formatLongDate = (s: string) => {
  const d = new Date(s);
  return Number.isNaN(d.getTime())
    ? s
    : d.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
};

export default function PrintSaleQuotationPage() {
  const { id } = useParams<{ id: string }>();
  const [sale, setSale] = useState<Sale | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${API_BASE}/sales`, {
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
      .then((r) => r.json())
      .then((json) => {
        const list: Sale[] = json.data || [];
        const found = list.find((s) => String(s.id) === String(id)) || null;
        setSale(found);
        if (found) {
          document.title = `Penawaran Harga - ${found.reference_no || `#${found.id}`}`;
          setTimeout(() => window.print(), 300);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ padding: 24 }}>Memuat dokumen Penawaran...</div>;
  if (!sale) return <div style={{ padding: 24 }}>Dokumen Penawaran tidak ditemukan.</div>;

  const items = sale.items || [];
  const dppTotal = items.reduce((sum, it) => sum + it.quantity * it.price, 0);

  return (
    <div style={{ fontFamily: "'Helvetica', 'Arial', sans-serif", fontSize: 13, color: "#222", margin: 0, padding: 20, background: "#fff", minHeight: "100vh" }}>
      <style>{`
        @page { size: A4 portrait; margin: 15mm; }
        @media print { .no-print { display: none !important; } }
      `}</style>

      <button
        type="button"
        className="no-print"
        onClick={() => window.print()}
        style={{
          marginBottom: 25,
          padding: "10px 20px",
          cursor: "pointer",
          background: "#1e3a8a",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          fontWeight: "bold",
          fontSize: 14,
        }}
      >
        🖨️ Cetak PDF / Kirim ke Klien
      </button>

      {/* HEADER */}
      <div style={{ borderBottom: "2px solid #222", paddingBottom: 10, marginBottom: 30, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: "bold", fontFamily: "'Arial Black', sans-serif", letterSpacing: 1, color: "#1e3a8a" }}>
            PT. MEKATATA PERKASA MAKMUR
          </div>
          <div style={{ fontSize: 11, marginTop: 5, lineHeight: 1.5, color: "#555" }}>
            Jl. Contoh Alamat Perusahaan No. 123, Kota Anda<br />
            Telp: (021) 1234-5678 | Email: admin@mekatata.com
          </div>
        </div>
        <div style={{ fontSize: 24, fontWeight: "bold", letterSpacing: 2, color: "#222", textAlign: "right", lineHeight: 1.2 }}>
          QUOTATION<br />
          <span style={{ fontSize: 13, fontWeight: "normal", letterSpacing: 3, color: "#555" }}>
            PENAWARAN HARGA
          </span>
        </div>
      </div>

      {/* INFO GRID */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 40, backgroundColor: "#f8fafc", padding: 15, borderRadius: 8, border: "1px solid #e2e8f0" }}>
        <div style={{ width: "48%", lineHeight: 1.6 }}>
          <p style={{ margin: "0 0 5px 0", fontSize: 11, color: "#555", textTransform: "uppercase", fontWeight: "bold" }}>
            Penawaran Untuk:
          </p>
          <p style={{ margin: 0, fontSize: 16, color: "#111" }}>
            <b>{sale.contact?.name || "-"}</b>
          </p>
          <p style={{ margin: "5px 0" }}>{sale.contact?.address || "Alamat tidak tercatat"}</p>
          <p style={{ margin: 0 }}>Telp: {sale.contact?.phone || "-"}</p>
        </div>

        <div style={{ width: "48%", lineHeight: 1.6, textAlign: "right" }}>
          <p style={{ margin: 0 }}>
            <span style={{ color: "#555" }}>No. Dokumen:</span>{" "}
            <b style={{ fontSize: 14 }}>{sale.reference_no || `#${sale.id}`}</b>
            <br /><br />
            <span style={{ color: "#555" }}>Tanggal:</span>{" "}
            <b>{formatLongDate(sale.date)}</b>
            <br />
            <span style={{ color: "#555" }}>Masa Berlaku:</span>{" "}
            <b>{formatLongDate(sale.due_date || sale.date)}</b>
          </p>
        </div>
      </div>

      <p style={{ marginBottom: 12, color: "#333" }}>
        Dengan hormat,<br />
        Bersama ini kami sampaikan penawaran harga untuk barang-barang berikut:
      </p>

      {/* TABEL ITEM */}
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 30 }}>
        <thead>
          <tr>
            {["No.", "Deskripsi Barang", "Qty", "Harga Satuan", "PPN", "Subtotal"].map((h, i) => (
              <th
                key={h}
                style={{
                  border: "1px solid #cbd5e1",
                  padding: "10px 12px",
                  backgroundColor: "#1e3a8a",
                  color: "#fff",
                  textAlign: i === 5 ? "right" : "center",
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={item.id}>
              <td style={{ border: "1px solid #cbd5e1", padding: "10px 12px", textAlign: "center" }}>
                {idx + 1}
              </td>
              <td style={{ border: "1px solid #cbd5e1", padding: "10px 12px" }}>
                <b style={{ color: "#111" }}>{item.product?.name || "Produk tidak dikenal"}</b>
                <br />
                <span style={{ fontSize: 10, color: "#666" }}>SKU: {item.product_sku}</span>
              </td>
              <td style={{ border: "1px solid #cbd5e1", padding: "10px 12px", textAlign: "center", fontWeight: "bold" }}>
                {item.quantity.toLocaleString("id-ID")} {item.product?.unit || "Pcs"}
              </td>
              <td style={{ border: "1px solid #cbd5e1", padding: "10px 12px", textAlign: "right" }}>
                {formatRp(item.price)}
              </td>
              <td style={{ border: "1px solid #cbd5e1", padding: "10px 12px", textAlign: "center" }}>
                {item.tax_rate || 0}%
              </td>
              <td style={{ border: "1px solid #cbd5e1", padding: "10px 12px", textAlign: "right", fontWeight: "bold", color: "#111" }}>
                {formatRp(item.sub_total)}
              </td>
            </tr>
          ))}
        </tbody>
        <tbody>
          <tr>
            <td colSpan={4} style={{ border: "none", borderTop: "2px solid #1e3a8a", padding: "8px 12px", textAlign: "right", fontWeight: "bold" }}>
              Total Dasar Pengenaan Pajak (DPP)
            </td>
            <td colSpan={2} style={{ border: "1px solid #cbd5e1", borderTop: "2px solid #1e3a8a", padding: "8px 12px", textAlign: "right", fontWeight: "bold" }}>
              {formatRp(dppTotal)}
            </td>
          </tr>
          <tr>
            <td colSpan={4} style={{ border: "none", padding: "8px 12px", textAlign: "right", fontWeight: "bold" }}>
              Total Pajak (PPN)
            </td>
            <td colSpan={2} style={{ border: "1px solid #cbd5e1", padding: "8px 12px", textAlign: "right", fontWeight: "bold" }}>
              {formatRp(sale.total_tax || 0)}
            </td>
          </tr>
          <tr style={{ backgroundColor: "#f1f5f9", fontSize: 16, color: "#1e3a8a" }}>
            <td colSpan={4} style={{ border: "none", borderTop: "2px solid #1e3a8a", padding: "10px 12px", textAlign: "right", fontWeight: "bold" }}>
              GRAND TOTAL
            </td>
            <td colSpan={2} style={{ border: "1px solid #cbd5e1", borderTop: "2px solid #1e3a8a", padding: "10px 12px", textAlign: "right", fontWeight: "bold" }}>
              {formatRp(sale.total)}
            </td>
          </tr>
        </tbody>
      </table>

      {/* SYARAT & KETENTUAN */}
      <div style={{ fontSize: 11, color: "#555", lineHeight: 1.5, borderLeft: "4px solid #1e3a8a", paddingLeft: 15, marginBottom: 50 }}>
        <b>Syarat dan Ketentuan:</b><br />
        1. Harga yang tertera di atas dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya jika melewati masa berlaku.<br />
        2. Ketersediaan stok (inden/ready) bergantung pada saat konfirmasi pemesanan dilakukan (Purchase Order diterbitkan).<br />
        3. Pembayaran penuh atau Down Payment (DP) dilakukan ke rekening resmi perusahaan.
      </div>

      {/* TANDA TANGAN */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 50, textAlign: "center" }}>
        <div style={{ width: "35%" }}>
          <p style={{ margin: 0, color: "#555" }}>Hormat Kami,</p>
          <div style={{ borderTop: "1px solid #222", marginTop: 80, width: "90%", marginLeft: "auto", marginRight: "auto", paddingTop: 5, fontWeight: "bold", fontSize: 12 }}>
            Tim Sales / Pemasaran
          </div>
        </div>
      </div>
    </div>
  );
}