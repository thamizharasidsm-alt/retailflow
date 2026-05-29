import React, { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

const defaultProducts = [
  { id: '1', name: 'Rise (1kg)', sku: 'RIC001', price: 90, stock: 150, gst: '5%' },
  { id: '2', name: 'Milk (1L)', sku: 'MLK001', price: 40, stock: 80, gst: '5%' },
  { id: '3', name: 'Bread', sku: 'BRD001', price: 50, stock: 120, gst: '5%' },
  { id: '4', name: 'Egg (12pc)', sku: 'EGG001', price: 46, stock: 100, gst: '5%' },
];

export function AppProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('rf_products');
    return saved ? JSON.parse(saved) : defaultProducts;
  });

  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem('rf_invoices');
    return saved ? JSON.parse(saved) : [];
  });

  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('rf_customers');
    return saved ? JSON.parse(saved) : [];
  });

  // Global tab navigation — any component can call setActiveTab to switch pages
  const [activeTab, setActiveTab] = useState('Dashboard');

  useEffect(() => {
    localStorage.setItem('rf_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('rf_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('rf_customers', JSON.stringify(customers));
  }, [customers]);

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now().toString() }]);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const createInvoice = (invoiceData) => {
    const newInvoice = {
      id: `INV-${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'Paid',
      ...invoiceData,
    };
    setInvoices([newInvoice, ...invoices]);
    
    // Automatically add customer if it's a new name (simple logic for now)
    if (invoiceData.customer && !customers.find(c => c.name === invoiceData.customer)) {
      setCustomers([...customers, { 
        id: Date.now().toString(), 
        name: invoiceData.customer, 
        phone: 'N/A', 
        email: 'N/A', 
        totalPurchases: invoiceData.amount 
      }]);
    }
  };

  return (
    <AppContext.Provider value={{
      products, addProduct, deleteProduct,
      invoices, createInvoice,
      customers,
      activeTab, setActiveTab,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
