import React, { useRef } from 'react';
import { ShoppingCart, Download, Printer, X } from 'lucide-react';
import './GeneratedBill.css';

const STORE = {
  name: 'RetailFlow',
  tagline: 'Smart retail billing',
  address: '123 Market Street',
  cityState: 'City, State 400001',
  phone: '+91 98765 43210',
  gst: '22AAAAA0000A1Z5',
};

export default function GeneratedBill({ invoice, onClose }) {
  const billRef = useRef(null);

  /* ---- Print / Download PDF ---- */
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    const originalTitle = document.title;
    document.title = `${invoice.id}`;
    window.print();
    document.title = originalTitle;
  };

  /* ---- Derived totals from invoice ---- */
  const subtotal   = invoice.subtotal ?? 0;
  const totalGst   = invoice.gst     ?? 0;
  const discount   = invoice.discount ?? 0;
  const grandTotal = subtotal + totalGst - discount;

  return (
    <div className="bill-overlay" id="generated-bill-overlay">
      {/* ====== Printable area ====== */}
      <div className="bill-page" ref={billRef} id="bill-print-area">

        {/* ---- Header ---- */}
        <div className="bill-header">
          {/* Left: logo + store info */}
          <div className="bill-store">
            <div className="bill-logo">
              <div className="bill-logo-icon">
                <ShoppingCart size={18} />
              </div>
              <div className="bill-logo-text">
                <span className="bill-store-name">
                  <strong>Retail</strong>Flow
                </span>
                <span className="bill-store-tagline">{STORE.tagline}</span>
              </div>
            </div>
            <div className="bill-store-details">
              <p>{STORE.address}</p>
              <p>{STORE.cityState}</p>
              <p>Phone: {STORE.phone}</p>
              <p>GST: {STORE.gst}</p>
            </div>
          </div>

          {/* Right: invoice meta */}
          <div className="bill-meta">
            <h2 className="bill-invoice-title">INVOICE</h2>
            <table className="bill-meta-table">
              <tbody>
                <tr>
                  <td className="bill-meta-key">Invoice No:</td>
                  <td className="bill-meta-val">{invoice.id}</td>
                </tr>
                <tr>
                  <td className="bill-meta-key">Date:</td>
                  <td className="bill-meta-val">{invoice.date}</td>
                </tr>
                <tr>
                  <td className="bill-meta-key">Customer Details:</td>
                  <td className="bill-meta-val">{invoice.customer}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ---- Divider ---- */}
        <hr className="bill-divider" />

        {/* ---- Items Table ---- */}
        <table className="bill-table">
          <thead>
            <tr>
              <th>Item</th>
              <th className="text-center">Qty</th>
              <th className="text-right">Price</th>
              <th className="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {(invoice.items || []).map((item, i) => (
              <tr key={i}>
                <td>{item.name}</td>
                <td className="text-center">{item.qty}</td>
                <td className="text-right">₹{Number(item.price).toFixed(2)}</td>
                <td className="text-right">₹{(item.price * item.qty).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ---- Summary ---- */}
        <div className="bill-summary-section">
          <table className="bill-summary-table">
            <tbody>
              <tr>
                <td>Subtotal:</td>
                <td className="text-right">₹{subtotal.toFixed(2)}</td>
              </tr>
              <tr>
                <td>Discount:</td>
                <td className="text-right">₹{discount.toFixed(2)}</td>
              </tr>
              <tr>
                <td>GST:</td>
                <td className="text-right">
                  {invoice.items && invoice.items.length > 0
                    ? invoice.items.map(i => i.gst).filter((v, idx, arr) => arr.indexOf(v) === idx).join(', ')
                    : '0%'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <hr className="bill-divider" />

        {/* ---- Grand Total ---- */}
        <div className="bill-grand-total">
          <span>Grand Total</span>
          <span>₹{grandTotal.toFixed(2)}</span>
        </div>

        {/* ---- Footer note (print only) ---- */}
        <p className="bill-footer-note">Thank you for shopping with us!</p>
      </div>

      {/* ====== Action buttons (hidden on print) ====== */}
      <div className="bill-actions no-print" id="bill-action-buttons">
        <button className="bill-btn bill-btn-download" id="bill-download-btn" onClick={handleDownloadPDF}>
          <Download size={18} />
          Download PDF
        </button>
        <button className="bill-btn bill-btn-print" id="bill-print-btn" onClick={handlePrint}>
          <Printer size={18} />
          Print
        </button>
        <button className="bill-btn bill-btn-close" id="bill-close-btn" onClick={onClose}>
          <X size={18} />
          Close
        </button>
      </div>
    </div>
  );
}
