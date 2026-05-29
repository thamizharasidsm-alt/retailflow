import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, FileText, Package, Users, Plus, Box } from 'lucide-react';
import { useAppContext } from './AppContext';

export default function Dashboard() {
  const { invoices, products, customers, setActiveTab } = useAppContext();

  // Calculate dynamic stats
  const totalSales = invoices.reduce((sum, inv) => {
    const amountStr = String(inv.amount).replace(/[^0-9.]/g, '');
    return sum + (Number(amountStr) || 0);
  }, 0);

  const totalInvoices = invoices.length;
  const totalProducts = products.length;
  const totalCustomers = customers.length;

  // Placeholder data for charts (could be dynamically grouped by date in a real app)
  const revenueData = [
    { name: 'Mon', value: 4000 },
    { name: 'Tue', value: 3800 },
    { name: 'Wed', value: 5000 },
    { name: 'Thu', value: 4800 },
    { name: 'Fri', value: 6800 },
    { name: 'Sat', value: totalSales > 7500 ? totalSales : 7500 }, // Slight dynamic touch
  ];

  const topProductsData = [
    { name: 'Rise (1kg)', sales: 200 },
    { name: 'Milk (1L)', sales: 180 },
    { name: 'Bread', sales: 160 },
    { name: 'Eggs', sales: 140 },
    { name: 'Sugar', sales: 120 },
  ];

  return (
    <div>
      <div className="flex flex-col gap-2" style={{ marginBottom: '2rem' }}>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted text-sm">Welcome back! Here's your business overview.</p>
      </div>

      <div className="stats-grid">
        <div className="card stat-card">
          <div className="stat-card-header">
            <div className="stat-icon green">
              <TrendingUp size={20} />
            </div>
            <span className="text-sm font-semibold" style={{ color: '#16a34a' }}>Live</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold">₹{totalSales.toLocaleString()}</h2>
            <p className="text-muted text-sm mt-1">Total Sales</p>
          </div>
        </div>
        
        <div className="card stat-card">
          <div className="stat-card-header">
            <div className="stat-icon orange">
              <FileText size={20} />
            </div>
            <span className="text-sm font-semibold" style={{ color: '#16a34a' }}>Live</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold">{totalInvoices}</h2>
            <p className="text-muted text-sm mt-1">Total Invoices</p>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-card-header">
            <div className="stat-icon blue">
              <Package size={20} />
            </div>
            <span className="text-sm font-semibold" style={{ color: '#64748b' }}>Live</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold">{totalProducts}</h2>
            <p className="text-muted text-sm mt-1">Product{totalProducts !== 1 && 's'}</p>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-card-header">
            <div className="stat-icon purple">
              <Users size={20} />
            </div>
            <span className="text-sm font-semibold" style={{ color: '#64748b' }}>Live</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold">{totalCustomers}</h2>
            <p className="text-muted text-sm mt-1">Customer{totalCustomers !== 1 && 's'}</p>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="card">
          <h3 className="text-lg font-bold mb-4">Weekly Revenue</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#52a033" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#52a033" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#52a033" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold mb-4">Top Selling Products</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProductsData} layout="vertical" margin={{ top: 10, right: 10, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="sales" fill="#f59e0b" radius={[0, 4, 4, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
        <div className="quick-actions-grid">
          <button id="dashboard-create-invoice-btn" className="action-card" onClick={() => setActiveTab('Billing')}>
            <div className="icon-wrapper green">
              <Plus size={24} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div className="font-semibold text-main">Create Invoice</div>
              <div className="text-xs text-muted mt-1">Start new billing</div>
            </div>
          </button>
          <button id="dashboard-add-product-btn" className="action-card" onClick={() => setActiveTab('Products')}>
            <div className="icon-wrapper orange">
              <Box size={24} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div className="font-semibold text-main">Add Product</div>
              <div className="text-xs text-muted mt-1">Manage Inventory</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
