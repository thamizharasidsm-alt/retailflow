import React, { useState } from 'react';
import { Search, Plus, Trash2, X } from 'lucide-react';
import { useAppContext } from './AppContext';

const EMPTY_PRODUCT = { name: '', sku: '', price: '', stock: '', gst: '' };
const EMPTY_ERRORS  = { name: '', sku: '', price: '', stock: '', gst: '' };

export default function Products() {
  const { products, addProduct, deleteProduct } = useAppContext();
  const [searchQuery, setSearchQuery]   = useState('');
  const [showModal, setShowModal]       = useState(false);
  const [newProduct, setNewProduct]     = useState(EMPTY_PRODUCT);
  const [errors, setErrors]             = useState(EMPTY_ERRORS);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- validation ---
  const validate = () => {
    const e = { ...EMPTY_ERRORS };
    let valid = true;

    if (!newProduct.name.trim()) {
      e.name = 'Product name is required.'; valid = false;
    }
    if (!newProduct.sku.trim()) {
      e.sku = 'Barcode / SKU is required.'; valid = false;
    }
    if (!newProduct.stock.toString().trim()) {
      e.stock = 'Stock quantity is required.'; valid = false;
    } else if (isNaN(newProduct.stock) || Number(newProduct.stock) < 0) {
      e.stock = 'Enter a valid stock quantity.'; valid = false;
    }
    if (!newProduct.price.toString().trim()) {
      e.price = 'Price is required.'; valid = false;
    } else if (isNaN(newProduct.price) || Number(newProduct.price) <= 0) {
      e.price = 'Enter a valid price greater than 0.'; valid = false;
    }
    if (!newProduct.gst.trim()) {
      e.gst = 'GST % is required.'; valid = false;
    }

    setErrors(e);
    return valid;
  };

  const handleChange = (field, value) => {
    setNewProduct(prev => ({ ...prev, [field]: value }));
    // clear error on change
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    addProduct({
      name:  newProduct.name.trim(),
      sku:   newProduct.sku.trim(),
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
      gst:   newProduct.gst,
    });

    setNewProduct(EMPTY_PRODUCT);
    setErrors(EMPTY_ERRORS);
    setShowModal(false);
  };

  const handleCancel = () => {
    setNewProduct(EMPTY_PRODUCT);
    setErrors(EMPTY_ERRORS);
    setShowModal(false);
  };

  return (
    <div>
      <div className="flex flex-col gap-2" style={{ marginBottom: '2rem' }}>
        <h1 className="text-2xl font-bold">Products</h1>
        <p className="text-muted text-sm">Manage your product inventory</p>
      </div>

      <div className="card flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <div className="input-group" style={{ width: '400px' }}>
          <Search className="input-icon" size={18} />
          <input
            type="text"
            placeholder="Search product by name or SKU"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <button id="add-product-btn" className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Price</th>
              <th>Stock</th>
              <th>GST %</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No products found.</td></tr>
            ) : filteredProducts.map(product => (
              <tr key={product.id}>
                <td className="font-medium">{product.name}</td>
                <td>{product.sku}</td>
                <td>₹{product.price}</td>
                <td>{product.stock}</td>
                <td>{product.gst}</td>
                <td>
                  <div className="action-btns">
                    <button className="btn-icon delete" title="Delete" onClick={() => deleteProduct(product.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ---- Add New Product Modal ---- */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCancel}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="modal-header">
              <h2 className="modal-title">Add New Product</h2>
              <button className="modal-close-btn" onClick={handleCancel} title="Close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Product Name */}
              <div className="modal-field">
                <label className="modal-label">Product Name <span className="required-star">*</span></label>
                <input
                  id="product-name"
                  type="text"
                  className={`modal-input ${errors.name ? 'input-error' : ''}`}
                  placeholder="e.g. Basmati Rice 1kg"
                  value={newProduct.name}
                  onChange={e => handleChange('name', e.target.value)}
                />
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </div>

              {/* Barcode / SKU  +  Stock Quantity */}
              <div className="modal-row">
                <div className="modal-field">
                  <label className="modal-label">Barcode / SKU <span className="required-star">*</span></label>
                  <input
                    id="product-sku"
                    type="text"
                    className={`modal-input ${errors.sku ? 'input-error' : ''}`}
                    placeholder="e.g. RIC001"
                    value={newProduct.sku}
                    onChange={e => handleChange('sku', e.target.value)}
                  />
                  {errors.sku && <span className="error-msg">{errors.sku}</span>}
                </div>
                <div className="modal-field">
                  <label className="modal-label">Stock Quantity <span className="required-star">*</span></label>
                  <input
                    id="product-stock"
                    type="number"
                    min="0"
                    className={`modal-input ${errors.stock ? 'input-error' : ''}`}
                    placeholder="e.g. 100"
                    value={newProduct.stock}
                    onChange={e => handleChange('stock', e.target.value)}
                  />
                  {errors.stock && <span className="error-msg">{errors.stock}</span>}
                </div>
              </div>

              {/* Price */}
              <div className="modal-field">
                <label className="modal-label">Price (₹) <span className="required-star">*</span></label>
                <input
                  id="product-price"
                  type="number"
                  min="0"
                  step="0.01"
                  className={`modal-input ${errors.price ? 'input-error' : ''}`}
                  placeholder="e.g. 180"
                  value={newProduct.price}
                  onChange={e => handleChange('price', e.target.value)}
                />
                {errors.price && <span className="error-msg">{errors.price}</span>}
              </div>

              {/* GST % */}
              <div className="modal-field">
                <label className="modal-label">GST % <span className="required-star">*</span></label>
                <select
                  id="product-gst"
                  className={`modal-input ${errors.gst ? 'input-error' : ''}`}
                  value={newProduct.gst}
                  onChange={e => handleChange('gst', e.target.value)}
                >
                  <option value="">-- Select GST rate --</option>
                  <option value="0%">0%</option>
                  <option value="5%">5%</option>
                  <option value="12%">12%</option>
                  <option value="18%">18%</option>
                  <option value="28%">28%</option>
                </select>
                {errors.gst && <span className="error-msg">{errors.gst}</span>}
              </div>

              {/* Actions */}
              <div className="modal-actions">
                <button type="button" className="modal-btn-cancel" onClick={handleCancel}>Cancel</button>
                <button type="submit" className="modal-btn-save">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
