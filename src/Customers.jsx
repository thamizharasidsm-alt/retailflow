import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import { useAppContext } from './AppContext';

export default function Customers() {
  const { customers } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col gap-2" style={{ marginBottom: '2rem' }}>
        <h1 className="text-2xl font-bold">Customers</h1>
        <p className="text-muted text-sm">Manage your customer directory</p>
      </div>

      <div className="card flex justify-between items-center mb-6" style={{ marginBottom: '2rem' }}>
        <div className="input-group" style={{ width: '400px' }}>
          <Search className="input-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search customer by name, phone or email" 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="btn-primary" onClick={() => alert("Add customer explicitly not implemented yet, but billing adds them!")}>
          <Plus size={18} />
          Add Customer
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Total Purchases</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length === 0 ? (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No customers found. Generate an invoice with a new name!</td></tr>
            ) : filteredCustomers.map((customer) => (
              <tr key={customer.id}>
                <td className="font-medium">{customer.name}</td>
                <td>{customer.phone}</td>
                <td>{customer.email}</td>
                <td>{customer.totalPurchases}</td>
                <td>
                  <div className="action-btns">
                    <button className="btn-icon edit" title="Edit">
                      <Edit2 size={16} />
                    </button>
                    <button className="btn-icon delete" title="Delete">
                      <Trash2 size={16} />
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
