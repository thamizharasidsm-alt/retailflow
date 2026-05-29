import React, { useState } from 'react';
import { Search, Eye, Plus } from 'lucide-react';
import { useAppContext } from './AppContext';

const getStatusColor = (status) => {
  switch (status) {
    case 'Paid':
      return '#16a34a';
    case 'Pending':
      return '#f97316';
    case 'Cancelled':
      return '#ef4444';
    default:
      return '#64748b';
  }
};

export default function Invoices() {
  const { invoices, setActiveTab } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredInvoices = invoices.filter(inv => 
    inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (inv.customer && inv.customer.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div>
      <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold">Invoices</h1>
          <p className="text-muted text-sm">View and manage all your invoices</p>
        </div>
        <button
          className="btn-primary"
          id="create-invoice-btn"
          onClick={() => setActiveTab('Billing')}
        >
          <Plus size={18} />
          Create Invoice
        </button>
      </div>

      <div className="card flex justify-between items-center mb-6" style={{ marginBottom: '2rem' }}>
        <div className="input-group" style={{ width: '100%' }}>
          <Search className="input-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search invoice by ID, customer name or date" 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvoices.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No invoices found. Generate one in Billing!</td></tr>
            ) : filteredInvoices.map((invoice, index) => (
              <tr key={index}>
                <td className="font-medium">{invoice.id}</td>
                <td>{invoice.customer}</td>
                <td>{invoice.amount}</td>
                <td>{invoice.date}</td>
                <td style={{ color: getStatusColor(invoice.status), fontWeight: '500' }}>
                  {invoice.status}
                </td>
                <td>
                  <div className="action-btns">
                    <button 
                      className="btn-icon view" 
                      title="View" 
                      style={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center', 
                        gap: '2px', 
                        color: 'var(--primary)',
                        padding: '0.25rem 0.5rem'
                      }}
                      onClick={() => alert(`Viewing details for ${invoice.id}:\n${JSON.stringify(invoice.items, null, 2)}`)}
                    >
                      <Eye size={16} />
                      <span style={{ fontSize: '10px', fontWeight: '500' }}>View</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
