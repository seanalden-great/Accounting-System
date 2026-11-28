// src/pages/PrintPurchaseQuotationPage.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type PurchaseItem = {
  id: number;
  product_sku: string;
  quantity: number;
  price: number;
  tax_rate: number;
  sub_total: number;
  product?: { name: string; unit?: string };
};

type Purchase = {
  id: number;
  date: string;
  due_date: string;
  reference_no: string;
  total: number;
  total_tax: number;
  contact?: { name: string; address?: string; phone?: string };
  items?: PurchaseItem[];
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

export default function PrintPurchaseQuotationPage() {
  const { id } = useParams<{ id: string }>();
  const [purchase, setPurchase] = useState<Purchase | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${API_BASE}/purchases`, {
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
      .then((r) => r.json())
      .then((json) => {
        const list: Purchase[] = json.data || [];
        const found = list.find((p) => String(p.id) === String(id)) || null;
        setPurchase(found);
        if (found) {
          document.title = `Request for Quotation - ${found.reference_no || `#${found.id}`}`;
          setTimeout(() => window.print(), 300);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ padding: 24 }}>Memuat dokumen RFQ...</div>;
  if (!purchase) return <div style={{ padding: 24 }}>Dokumen RFQ tidak ditemukan.</div>;

  const items = purchase.items || [];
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
          background: "#d97706",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          fontWeight: "bold",
          fontSize: 14,
        }}
      >
        🖨️ Cetak PDF / Kirim ke Supplier
      </button>

      {/* HEADER */}
      <div style={{ borderBottom: "2px solid #222", paddingBottom: 10, marginBottom: 30, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: "bold", fontFamily: "'Arial Black', sans-serif", letterSpacing: 1, color: "#d97706" }}>
            PT. MEKATATA PERKASA MAKMUR
          </div>
          <div style={{ fontSize: 11, marginTop: 5, lineHeight: 1.5, color: "#555" }}>
            Jl. Contoh Alamat Perusahaan No. 123, Kota Anda<br />
            Telp: (021) 1234-5678 | Email: admin@mekatata.com
          </div>
        </div>
        <div style={{ fontSize: 24, fontWeight: "bold", letterSpacing: 2, color: "#222", textAlign: "right", lineHeight: 1.2 }}>
          REQUEST FOR QUOTATION<br />
          <span style={{ fontSize: 13, fontWeight: "normal", letterSpacing: 3, color: "#555" }}>
            PERMINTAAN PENAWARAN HARGA
          </span>
        </div>
      </div>

      {/* INFO GRID */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 40, backgroundColor: "#fffbeb", padding: 15, borderRadius: 8, border: "1px solid #fef3c7" }}>
        <div style={{ width: "48%", lineHeight: 1.6 }}>
          <p style={{ margin: "0 0 5px 0", fontSize: 11, color: "#555", textTransform: "uppercase", fontWeight: "bold" }}>
            Permintaan Kepada:
          </p>
          <p style={{ margin: 0, fontSize: 16, color: "#111" }}>
            <b>{purchase.contact?.name || "-"}</b>
          </p>
          <p style={{ margin: "5px 0" }}>{purchase.contact?.address || "Alamat tidak tercatat"}</p>
          <p style={{ margin: 0 }}>Telp: {purchase.contact?.phone || "-"}</p>
        </div>

        <div style={{ width: "48%", lineHeight: 1.6, textAlign: "right" }}>
          <p style={{ margin: 0 }}>
            <span style={{ color: "#555" }}>No. Dokumen:</span>{" "}
            <b style={{ fontSize: 14 }}>{purchase.reference_no || `#${purchase.id}`}</b>
            <br /><br />
            <span style={{ color: "#555" }}>Tanggal Permintaan:</span>{" "}
            <b>{formatLongDate(purchase.date)}</b>
            <br />
            <span style={{ color: "#555" }}>Batas Waktu Penawaran:</span>{" "}
            <b>{formatLongDate(purchase.due_date || purchase.date)}</b>
          </p>
        </div>
      </div>

      <p style={{ marginBottom: 12, color: "#333" }}>
        Dengan hormat,<br />
        Bersama ini kami mengajukan permintaan penawaran harga dan ketersediaan stok untuk barang-barang berikut:
      </p>

      {/* TABEL ITEM */}
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 30 }}>
        <thead>
          <tr>
            {["No.", "Deskripsi Barang", "Qty", "Estimasi Harga", "PPN", "Subtotal"].map((h, i) => (
              <th
                key={h}
                style={{
                  border: "1px solid #e2e8f0",
                  padding: "10px 12px",
                  backgroundColor: "#d97706",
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
              <td style={{ border: "1px solid #e2e8f0", padding: "10px 12px", textAlign: "center" }}>
                {idx + 1}
              </td>
              <td style={{ border: "1px solid #e2e8f0", padding: "10px 12px" }}>
                <b style={{ color: "#111" }}>{item.product?.name || "Produk tidak dikenal"}</b>
                <br />
                <span style={{ fontSize: 10, color: "#666" }}>SKU: {item.product_sku}</span>
              </td>
              <td style={{ border: "1px solid #e2e8f0", padding: "10px 12px", textAlign: "center", fontWeight: "bold" }}>
                {item.quantity.toLocaleString("id-ID")} {item.product?.unit || "Pcs"}
              </td>
              <td style={{ border: "1px solid #e2e8f0", padding: "10px 12px", textAlign: "right" }}>
                {formatRp(item.price)}
              </td>
              <td style={{ border: "1px solid #e2e8f0", padding: "10px 12px", textAlign: "center" }}>
                {item.tax_rate || 0}%
              </td>
              <td style={{ border: "1px solid #e2e8f0", padding: "10px 12px", textAlign: "right", fontWeight: "bold", color: "#111" }}>
                {formatRp(item.sub_total)}
              </td>
            </tr>
          ))}
        </tbody>
        <tbody>
          <tr>
            <td colSpan={4} style={{ border: "none", borderTop: "2px solid #d97706", padding: "8px 12px", textAlign: "right", fontWeight: "bold" }}>
              Total Dasar Pengenaan Pajak (DPP)
            </td>
            <td colSpan={2} style={{ border: "1px solid #e2e8f0", borderTop: "2px solid #d97706", padding: "8px 12px", textAlign: "right", fontWeight: "bold" }}>
              {formatRp(dppTotal)}
            </td>
          </tr>
          <tr>
            <td colSpan={4} style={{ border: "none", padding: "8px 12px", textAlign: "right", fontWeight: "bold" }}>
              Total Pajak (PPN)
            </td>
            <td colSpan={2} style={{ border: "1px solid #e2e8f0", padding: "8px 12px", textAlign: "right", fontWeight: "bold" }}>
              {formatRp(purchase.total_tax || 0)}
            </td>
          </tr>
          <tr style={{ backgroundColor: "#fffbeb", fontSize: 16, color: "#b45309" }}>
            <td colSpan={4} style={{ border: "none", borderTop: "2px solid #d97706", padding: "10px 12px", textAlign: "right", fontWeight: "bold" }}>
              GRAND TOTAL ESTIMASI
            </td>
            <td colSpan={2} style={{ border: "1px solid #e2e8f0", borderTop: "2px solid #d97706", padding: "10px 12px", textAlign: "right", fontWeight: "bold" }}>
              {formatRp(purchase.total)}
            </td>
          </tr>
        </tbody>
      </table>

      {/* SYARAT & KETENTUAN */}
      <div style={{ fontSize: 11, color: "#555", lineHeight: 1.5, borderLeft: "4px solid #d97706", paddingLeft: 15, marginBottom: 50 }}>
        <b>Syarat dan Ketentuan:</b><br />
        1. Dokumen ini adalah Draf Permintaan (RFQ) dan belum mengikat secara hukum sebagai Purchase Order (PO).<br />
        2. Mohon balas dokumen ini dengan konfirmasi ketersediaan barang dan persetujuan harga.<br />
        3. Jika harga disepakati, kami akan menerbitkan dokumen PO resmi.
      </div>

      {/* TANDA TANGAN */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 50, textAlign: "center" }}>
        <div style={{ width: "35%" }}>
          <p style={{ margin: 0, color: "#555" }}>Hormat Kami,</p>
          <div style={{ borderTop: "1px solid #222", marginTop: 80, width: "90%", marginLeft: "auto", marginRight: "auto", paddingTop: 5, fontWeight: "bold", fontSize: 12 }}>
            Bagian Pembelian (Purchasing)
          </div>
        </div>
      </div>
    </div>
  );
}