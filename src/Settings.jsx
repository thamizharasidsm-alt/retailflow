import React, { useState } from 'react';
import { Upload, Sun, Moon } from 'lucide-react';
import './Settings.css';

export default function Settings() {
  const [activeTheme, setActiveTheme] = useState('light');

  return (
    <div className="settings-container">
      <div className="flex flex-col gap-2" style={{ marginBottom: '1rem' }}>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted text-sm">Manage your shop settings and preferences</p>
      </div>

      <div className="settings-card">
        <h3 className="settings-section-title">Shop Information</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Shop Name *</label>
            <input type="text" className="form-input" placeholder="Enter your Shop name" />
          </div>
          <div className="form-group">
            <label>Owner Name *</label>
            <input type="text" className="form-input" placeholder="Enter your owner name" />
          </div>
          <div className="form-group">
            <label>Phone Number *</label>
            <input type="text" className="form-input" defaultValue="+91 6756489302" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="text" className="form-input" defaultValue="shop@example.com" />
          </div>
          <div className="form-group full-width">
            <label>Shop Address</label>
            <textarea className="form-input" placeholder="Enter your Shop address"></textarea>
          </div>
          <div className="form-group">
            <label>GST Number (Optional)</label>
            <input type="text" className="form-input" defaultValue="22AAAAA0000A1Z5" />
          </div>
          <div className="form-group">
            <label>Upload Logo (Optional)</label>
            <div className="upload-zone">
              <Upload className="icon" size={24} />
              <div style={{ fontSize: '12px', fontWeight: '500' }}>Click to upload or drag and drop</div>
              <div style={{ fontSize: '10px' }}>PNG, JPG up to 2MB</div>
            </div>
          </div>
        </div>
      </div>

      <div className="settings-card">
        <h3 className="settings-section-title">Tax Settings</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Default GST %</label>
            <input type="text" className="form-input" defaultValue="5%" />
          </div>
          <div className="form-group">
            <label>Invoice Prefix</label>
            <input type="text" className="form-input" defaultValue="INV" />
          </div>
        </div>
      </div>

      <div className="settings-card">
        <h3 className="settings-section-title">Invoice Template</h3>
        <div className="template-list">
          <div className="template-item">
            <div>
              <div className="template-info-title">Classic Template</div>
              <div className="template-info-desc">Simple and professional invoice layout</div>
            </div>
            <button className="btn-status active">Active</button>
          </div>
          <div className="template-item">
            <div>
              <div className="template-info-title">Modern Template</div>
              <div className="template-info-desc">Contemporary design with vibrant colors</div>
            </div>
            <button className="btn-status available">Available</button>
          </div>
        </div>
      </div>

      <div className="settings-card">
        <h3 className="settings-section-title">Voice Command Settings</h3>
        <div className="toggle-list">
          <div className="toggle-item">
            <div>
              <div className="template-info-title">Enable Voice Billing</div>
              <div className="template-info-desc">Use microphone for quick product entry</div>
            </div>
            <div className="toggle-switch"></div>
          </div>
          <div className="toggle-item">
            <div>
              <div className="template-info-title">Auto-save Invoices</div>
              <div className="template-info-desc">Automatically save invoices as drafts</div>
            </div>
            <div className="toggle-switch"></div>
          </div>
        </div>
      </div>

      <div className="settings-card">
        <h3 className="settings-section-title">Appearance</h3>
        <div className="appearance-grid">
          <div 
            className={`appearance-card ${activeTheme === 'light' ? 'active' : ''}`}
            onClick={() => setActiveTheme('light')}
          >
            <div className="appearance-left">
              <Sun className="appearance-icon" size={24} />
              <div>
                <div className="template-info-title">Light Mode</div>
                <div className="template-info-desc">Clean and bright interface</div>
              </div>
            </div>
            <div className="radio-circle"></div>
          </div>

          <div 
            className={`appearance-card ${activeTheme === 'dark' ? 'active' : ''}`}
            onClick={() => setActiveTheme('dark')}
          >
            <div className="appearance-left">
              <Moon className="appearance-icon" size={24} />
              <div>
                <div className="template-info-title">Dark Mode</div>
                <div className="template-info-desc">Easy on the eyes</div>
              </div>
            </div>
            <div className="radio-circle"></div>
          </div>
        </div>
      </div>

    </div>
  );
}
