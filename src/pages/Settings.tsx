import React, { useState } from 'react';
import { 
  User, Shield, Bell, Key, CreditCard, 
  Save, CheckCircle, Smartphone, Globe, 
  Trash2, Copy, Eye, EyeOff 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToastStore } from '../store/useToastStore';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'api', label: 'API Keys', icon: Key },
  { id: 'billing', label: 'Billing', icon: CreditCard },
];

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const { addToast } = useToastStore();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      addToast("Settings updated successfully", "success");
    }, 1500);
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-dark">Account Settings</h1>
        <p className="text-text-muted mt-1">Manage your personal preferences and system security.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Navigation Tabs */}
        <div className="w-full md:w-64 flex flex-col gap-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${
                activeTab === tab.id 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-text-muted hover:bg-background hover:text-dark"
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card-premium p-8"
          >
            <AnimatePresence mode="wait">
              {activeTab === 'profile' && (
                <form key="profile" onSubmit={handleSave} className="space-y-6">
                  <div className="flex items-center gap-8 mb-8">
                    <div className="relative group">
                      <div className="w-24 h-24 rounded-full bg-background border-2 border-border overflow-hidden group-hover:opacity-70 transition-opacity">
                        <img src="https://api.dicebear.com/7.x/initials/svg?seed=AD" alt="Avatar" />
                      </div>
                      <button type="button" className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold text-dark">
                        Change
                      </button>
                    </div>
                    <div>
                      <h3 className="font-bold text-dark text-lg">Your Photo</h3>
                      <p className="text-sm text-text-muted">This will be displayed on your profile.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-dark">First Name</label>
                      <input type="text" className="input-premium" defaultValue="Admin" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-dark">Last Name</label>
                      <input type="text" className="input-premium" defaultValue="Demo" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-dark">Email Address</label>
                    <input type="email" className="input-premium" defaultValue="admin@demo.com" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-dark">Timezone</label>
                    <select className="input-premium bg-white">
                      <option>Pacific Standard Time (PST)</option>
                      <option>Eastern Standard Time (EST)</option>
                      <option>Greenwich Mean Time (GMT)</option>
                    </select>
                  </div>

                  <div className="pt-6 border-t border-border flex justify-end">
                    <button type="submit" disabled={isSaving} className="btn-primary flex items-center gap-2 min-w-[140px] justify-center">
                      {isSaving ? <Save className="w-4 h-4 animate-pulse" /> : <Save className="w-4 h-4" />}
                      {isSaving ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                </form>
              )}

              {activeTab === 'security' && (
                <div key="security" className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="font-bold text-dark text-lg">Change Password</h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-dark">Current Password</label>
                        <input type="password" title="current" className="input-premium" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-dark">New Password</label>
                        <input type="password" title="new" className="input-premium" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-dark">Confirm New Password</label>
                        <input type="password" title="confirm" className="input-premium" />
                      </div>
                    </div>
                    <button className="btn-primary">Update Password</button>
                  </div>

                  <div className="pt-8 border-t border-border">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-dark text-lg">Two-Factor Authentication</h3>
                        <p className="text-sm text-text-muted">Add an extra layer of security to your account.</p>
                      </div>
                      <div className="w-12 h-6 bg-secondary/20 rounded-full p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-secondary rounded-full" />
                      </div>
                    </div>
                    <div className="p-4 bg-background rounded-xl border border-border flex items-center gap-6">
                      <div className="w-24 h-24 bg-white p-2 border border-border rounded-lg">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Nexus2FA" alt="QR Code" className="w-full h-full" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-dark italic">Scan with Authenticator App</p>
                        <p className="text-xs text-text-muted">Use Google Authenticator or Authy to scan this code.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'api' && (
                <div key="api" className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-dark text-lg">API Access Keys</h3>
                    <button className="btn-primary text-xs px-3 py-1.5 flex items-center gap-2">
                      <Key className="w-3 h-3" /> Create New Key
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { name: "Production Dashboard", key: "nx_live_829374829374829374", date: "Created 2 days ago" },
                      { name: "Inventory Sync Bot", key: "nx_live_102938102938102938", date: "Created 1 month ago" },
                    ].map((key, i) => (
                      <div key={i} className="p-4 border border-border rounded-xl bg-background/50 space-y-4">
                        <div className="flex items-center justify-between">
                          <p className="font-bold text-dark">{key.name}</p>
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-white rounded-lg transition-all text-muted hover:text-accent">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-white border border-border rounded-lg px-4 py-2 font-mono text-xs text-text-muted overflow-hidden">
                            {showKey ? key.key : "••••••••••••••••••••••••••••••"}
                          </div>
                          <button onClick={() => setShowKey(!showKey)} className="p-2 hover:bg-white rounded-lg transition-all border border-border">
                            {showKey ? <EyeOff className="w-4 h-4 text-muted" /> : <Eye className="w-4 h-4 text-muted" />}
                          </button>
                          <button onClick={() => {
                            navigator.clipboard.writeText(key.key);
                            addToast("Key copied to clipboard", "info");
                          }} className="p-2 hover:bg-white rounded-lg transition-all border border-border">
                            <Copy className="w-4 h-4 text-muted" />
                          </button>
                        </div>
                        <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{key.date}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
