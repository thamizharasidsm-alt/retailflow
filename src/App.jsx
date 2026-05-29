import React from 'react';
import { ShoppingCart, LayoutDashboard, Package, Users, Receipt, FileText, Settings as SettingsIcon } from 'lucide-react';
import { useAppContext } from './AppContext';
import Dashboard from './Dashboard';
import Products from './Products';
import Customers from './Customers';
import Billing from './Billing';
import Invoices from './Invoices';
import Settings from './Settings';

export default function App() {
  const { activeTab, setActiveTab } = useAppContext();

  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Products', icon: <Package size={20} /> },
    { name: 'Customers', icon: <Users size={20} /> },
    { name: 'Billing', icon: <Receipt size={20} /> },
    { name: 'Invoices', icon: <FileText size={20} /> },
    { name: 'Settings', icon: <SettingsIcon size={20} /> },
  ];

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo-section">
          <div className="logo-icon">
            <ShoppingCart size={22} />
          </div>
          <div className="logo-text">
            RetailFlow
            <span>Smart retail billing</span>
          </div>
        </div>

        <nav className="nav-links">
          {navItems.map((item) => (
            <a
              key={item.name}
              href="#"
              className={`nav-item ${activeTab === item.name ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveTab(item.name);
              }}
            >
              <span className="icon">{item.icon}</span>
              {item.name}
            </a>
          ))}
        </nav>

        <div className="user-profile">
          <div className="avatar">Rs</div>
          <div className="user-info">
            <span className="font-semibold text-sm">Retail Shop</span>
            <span className="text-muted text-xs">Owner</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'Dashboard' && <Dashboard />}
        {activeTab === 'Products' && <Products />}
        {activeTab === 'Customers' && <Customers />}
        {activeTab === 'Billing' && <Billing />}
        {activeTab === 'Invoices' && <Invoices />}
        {activeTab === 'Settings' && <Settings />}
        
        {/* Placeholder for other tabs */}
        {activeTab !== 'Dashboard' && activeTab !== 'Products' && activeTab !== 'Customers' && activeTab !== 'Billing' && activeTab !== 'Invoices' && activeTab !== 'Settings' && (
          <div className="flex items-center justify-center h-full">
            <h2 className="text-2xl text-muted">{activeTab} Page Coming Soon</h2>
          </div>
        )}
      </main>
    </div>
  );
}
