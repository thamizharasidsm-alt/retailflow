import React, { useState } from 'react';
import { Search, Mic, Trash2, FileText, Save, Printer } from 'lucide-react';
import { useAppContext } from './AppContext';
import GeneratedBill from './GeneratedBill';
import './Billing.css';

export default function Billing() {
  const { products, createInvoice, invoices } = useAppContext();

  const [searchQuery, setSearchQuery]       = useState('');
  const [customerName, setCustomerName]     = useState('');
  const [invoiceItems, setInvoiceItems]     = useState([]);
  const [generatedInvoice, setGeneratedInvoice] = useState(null); // ← bill preview

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addItemToInvoice = (product) => {
    const existingItem = invoiceItems.find(item => item.id === product.id);
    if (existingItem) {
      setInvoiceItems(invoiceItems.map(item =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setInvoiceItems([...invoiceItems, { ...product, qty: 1 }]);
    }
  };

  const updateItemQty = (id, delta) => {
    setInvoiceItems(invoiceItems.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setInvoiceItems(invoiceItems.filter(item => item.id !== id));
  };

  // Calculations
  const subtotal = invoiceItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const totalGst = invoiceItems.reduce((sum, item) => {
    const gstPercent = parseFloat(item.gst) || 0;
    return sum + ((item.price * item.qty) * (gstPercent / 100));
  }, 0);

  const grandTotal = subtotal + totalGst;

  const handleGenerateInvoice = () => {
    if (invoiceItems.length === 0) {
      alert('Please add items to the invoice first.');
      return;
    }

    const invoiceData = {
      customer: customerName || 'Walk-in Customer',
      amount:   `₹${grandTotal.toFixed(2)}`,
      items:    invoiceItems,
      subtotal: subtotal,
      gst:      totalGst,
      discount: 0,
    };

    createInvoice(invoiceData);

    // Build a preview object — use the next invoice number
    const nextId = `INV-${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`;
    const date   = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    setGeneratedInvoice({ id: nextId, date, ...invoiceData, status: 'Paid' });
  };

  const handleCloseBill = () => {
    setGeneratedInvoice(null);
    setInvoiceItems([]);
    setCustomerName('');
  };

  return (
    <div>
      <div className="flex flex-col gap-2" style={{ marginBottom: '2rem' }}>
        <h1 className="text-2xl font-bold">Billing</h1>
        <p className="text-muted text-sm">Create new invoices quickly</p>
      </div>

      <div className="billing-container">
        {/* Left Column - Products */}
        <div className="billing-left">
          <div className="search-with-mic">
            <div className="input-group">
              <Search className="input-icon" size={18} />
              <input
                type="text"
                placeholder="Search product by name or sku"
                style={{ border: 'none' }}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="mic-btn" title="Voice search">
              <Mic size={20} />
            </button>
          </div>

          <div className="products-list-card">
            <h3 className="products-list-header">Available Products</h3>
            <div className="products-grid">
              {filteredProducts.length === 0 ? (
                <div className="text-muted p-4 text-center">No products found.</div>
              ) : filteredProducts.map(product => (
                <div className="product-item" key={product.id} onClick={() => addItemToInvoice(product)}>
                  <div className="product-item-left">
                    <span className="product-item-name">{product.name}</span>
                    <span className="product-item-gst">GST {product.gst}</span>
                  </div>
                  <div className="product-item-price">₹{product.price}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Invoice */}
        <div className="billing-right">
          <div className="customer-input-card">
            <label>Customer Name (Optional)</label>
            <input
              type="text"
              placeholder="Enter customer name"
              value={customerName}
              onChange={e => setCustomerName(e.target.value)}
            />
          </div>

          <div className="invoice-items-card">
            <div className="invoice-header">
              <span className="invoice-title">Invoice Items</span>
              <span className="invoice-count">{invoiceItems.length} Items</span>
            </div>

            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              <table className="invoice-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceItems.length === 0 && (
                    <tr><td colSpan="4" style={{ textAlign: 'center', padding: '2rem' }}>Cart is empty</td></tr>
                  )}
                  {invoiceItems.map(item => (
                    <tr key={item.id}>
                      <td>
                        <div className="font-medium">{item.name}</div>
                      </td>
                      <td>
                        <div className="qty-control">
                          <button className="qty-btn" onClick={() => updateItemQty(item.id, -1)}>-</button>
                          <span>{item.qty}</span>
                          <button className="qty-btn" onClick={() => updateItemQty(item.id, 1)}>+</button>
                        </div>
                      </td>
                      <td>₹{item.price}</td>
                      <td style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span>₹{item.price * item.qty}</span>
                        <button className="btn-icon delete" onClick={() => removeItem(item.id)}>
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="invoice-summary">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Discount:</span>
                <span>₹0.00</span>
              </div>
              <div className="summary-row">
                <span>Total GST:</span>
                <span>₹{totalGst.toFixed(2)}</span>
              </div>
              <div className="summary-row total">
                <span>Grand Total</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="invoice-actions">
              <button id="generate-invoice-btn" className="action-btn-large generate" onClick={handleGenerateInvoice}>
                <FileText size={24} />
                <span>Generate</span>
              </button>
              <button className="action-btn-large save" onClick={() => alert('Save as draft — coming soon!')}>
                <Save size={24} />
                <span>Save</span>
              </button>
              <button className="action-btn-large print" onClick={() => window.print()}>
                <Printer size={24} />
                <span>Print</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ---- Generated Bill Preview (modal overlay) ---- */}
      {generatedInvoice && (
        <GeneratedBill invoice={generatedInvoice} onClose={handleCloseBill} />
      )}
    </div>
  );
}
