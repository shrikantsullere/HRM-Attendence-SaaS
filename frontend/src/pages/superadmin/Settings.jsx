import React, { useState } from 'react';
import { Save, Globe, Bell, Building2, Mail, Clock, DollarSign, BellRing, BellOff, MessageSquare, AlertTriangle, CheckCircle2, CreditCard, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../utils/axios';
const Toggle = ({ checked, onChange, id }) => (
  <button
    id={id}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 focus:outline-none ${
      checked ? 'bg-primary' : 'bg-slate-200'
    }`}
  >
    <span
      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
        checked ? 'translate-x-5' : 'translate-x-1'
      }`}
    />
  </button>
);

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [saved, setSaved] = useState(false);

  // General Settings State
  const [general, setGeneral] = useState({
    platformName: 'Kiaan HRM Pro',
    supportEmail: 'support@kiaanhrm.com',
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    dateFormat: 'DD/MM/YYYY',
    language: 'English',
  });

  // Notification Settings State
  const [notifications, setNotifications] = useState({
    emailNewCompany: true,
    emailCompanyRequest: true,
    emailPaymentReceived: true,
    emailPaymentFailed: false,
    systemNewLogin: true,
    systemCompanyExpiry: true,
    systemLowStorage: false,
    digestFrequency: 'daily',
  });

  const [currentPlan, setCurrentPlan] = useState(null);
  const [availablePlans, setAvailablePlans] = useState([]);
  const [isRequesting, setIsRequesting] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: <Globe size={15} /> },
    { id: 'plan', label: 'Plan & Billing', icon: <DollarSign size={15} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={15} /> },
  ];

  React.useEffect(() => {
    // Fetch user's current plan based on company
    api.get('/settings/current-plan')
      .then(res => setCurrentPlan(res.data))
      .catch(err => console.error(err));
    
    api.get('/plans')
      .then(res => setAvailablePlans(res.data))
      .catch(err => console.error(err));
  }, []);

  const handlePlanRequest = async (planName) => {
    try {
      setIsRequesting(true);
      await api.post('/settings/plan-request', { plan: planName });
      setIsRequesting(false);
      alert('Plan upgrade request submitted successfully!');
    } catch (err) {
      setIsRequesting(false);
      alert('Failed to submit request');
    }
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-black text-slate-800 uppercase tracking-tighter">
            Platform Settings
          </h1>
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">
            Configure global platform preferences
          </p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 text-[11px] font-black uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-sm transition-all duration-300 ${
            saved
              ? 'bg-green-500 text-white shadow-green-200'
              : 'btn-primary shadow-primary/20'
          }`}
        >
          {saved ? <CheckCircle2 size={15} /> : <Save size={15} />}
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Tab Sidebar */}
        <div className="w-full lg:w-52 shrink-0">
          <div className="card bg-white rounded-2xl shadow-sm border border-slate-100 p-2 space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-[11px] font-black uppercase tracking-widest ${
                  activeTab === tab.id
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >

              {/* ─── GENERAL TAB ─── */}
              {activeTab === 'general' && (
                <div className="space-y-4">
                  {/* Platform Identity */}
                  <div className="card bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-100">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <Building2 size={14} />
                      </div>
                      <h3 className="text-[12px] font-black text-slate-700 uppercase tracking-widest">
                        Platform Identity
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                          Platform Name
                        </label>
                        <input
                          type="text"
                          className="input-field w-full"
                          value={general.platformName}
                          onChange={e => setGeneral({ ...general, platformName: e.target.value })}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                          Support Email
                        </label>
                        <div className="relative">
                          <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input
                            type="email"
                            className="input-field w-full pl-9"
                            value={general.supportEmail}
                            onChange={e => setGeneral({ ...general, supportEmail: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Localization */}
                  <div className="card bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-100">
                      <div className="w-7 h-7 rounded-lg bg-violet-50 text-violet-500 flex items-center justify-center">
                        <Globe size={14} />
                      </div>
                      <h3 className="text-[12px] font-black text-slate-700 uppercase tracking-widest">
                        Localization
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                          Default Timezone
                        </label>
                        <div className="relative">
                          <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                          <select
                            className="input-field w-full pl-9 cursor-pointer"
                            value={general.timezone}
                            onChange={e => setGeneral({ ...general, timezone: e.target.value })}
                          >
                            <option value="Asia/Kolkata">Asia/Kolkata (IST +5:30)</option>
                            <option value="America/New_York">America/New_York (EST)</option>
                            <option value="Europe/London">Europe/London (GMT)</option>
                            <option value="Asia/Dubai">Asia/Dubai (GST +4:00)</option>
                            <option value="America/Los_Angeles">America/Los_Angeles (PST)</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                          Default Currency
                        </label>
                        <div className="relative">
                          <DollarSign size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                          <select
                            className="input-field w-full pl-9 cursor-pointer"
                            value={general.currency}
                            onChange={e => setGeneral({ ...general, currency: e.target.value })}
                          >
                            <option value="INR">INR — Indian Rupee (₹)</option>
                            <option value="USD">USD — US Dollar ($)</option>
                            <option value="EUR">EUR — Euro (€)</option>
                            <option value="GBP">GBP — British Pound (£)</option>
                            <option value="AED">AED — UAE Dirham (د.إ)</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                          Date Format
                        </label>
                        <select
                          className="input-field w-full cursor-pointer"
                          value={general.dateFormat}
                          onChange={e => setGeneral({ ...general, dateFormat: e.target.value })}
                        >
                          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                          Language
                        </label>
                        <select
                          className="input-field w-full cursor-pointer"
                          value={general.language}
                          onChange={e => setGeneral({ ...general, language: e.target.value })}
                        >
                          <option value="English">English</option>
                          <option value="Hindi">Hindi</option>
                          <option value="Arabic">Arabic</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ─── PLAN & BILLING TAB ─── */}
              {activeTab === 'plan' && (
                <div className="space-y-6">
                  {/* Current Active Plan Section */}
                  <div className="card bg-white rounded-2xl shadow-sm border border-slate-100 p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
                    
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <CreditCard size={16} />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">
                          Current Subscription
                        </h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                          Manage your active plan and billing
                        </p>
                      </div>
                    </div>

                    {currentPlan ? (
                      <div className="flex flex-col md:flex-row justify-between items-center bg-slate-50 border border-slate-100 p-5 rounded-xl">
                        <div>
                          <div className="flex items-center gap-3">
                            <h4 className="text-xl font-black text-slate-800 uppercase">
                              {currentPlan.plan_name}
                            </h4>
                            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-md text-[9px] font-black uppercase tracking-widest border border-emerald-200">
                              Active
                            </span>
                          </div>
                          
                          <div className="mt-4 space-y-2">
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                              <Calendar size={14} className="text-slate-400" />
                              Valid Until: <span className="text-slate-700">{new Date(currentPlan.end_date).toLocaleDateString('en-GB')}</span>
                            </p>
                            {(() => {
                              const diffTime = new Date(currentPlan.end_date) - new Date();
                              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                              const isExpiringSoon = diffDays <= 7;
                              return (
                                <p className={`text-xs font-black uppercase tracking-wider flex items-center gap-2 ${isExpiringSoon ? 'text-rose-500' : 'text-primary'}`}>
                                  <Clock size={14} className={isExpiringSoon ? 'text-rose-400' : 'text-primary/70'} />
                                  {diffDays > 0 ? `${diffDays} Days Left` : 'Expired'}
                                  {diffDays <= 7 && diffDays > 0 && ' (Expiring Soon)'}
                                </p>
                              );
                            })()}
                          </div>
                        </div>
                        
                        <div className="mt-5 md:mt-0 text-center md:text-right">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Billing Amount</p>
                          <p className="text-2xl font-black text-slate-800">${parseFloat(currentPlan.amount || 0).toFixed(2)}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Per {currentPlan.billing_cycle || 'Month'}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="p-5 bg-amber-50 border border-amber-100 rounded-xl text-center">
                        <AlertTriangle size={24} className="text-amber-500 mx-auto mb-2" />
                        <p className="text-xs font-black text-amber-800 uppercase tracking-widest">No Active Subscription Found</p>
                        <p className="text-[10px] font-bold text-amber-600/80 mt-1 uppercase tracking-wider">Please select a plan below to activate your account.</p>
                      </div>
                    )}
                  </div>

                  {/* Available Plans Grid */}
                  <div className="card bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <div className="mb-6">
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">
                        Available Plans
                      </h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                        Upgrade or change your current subscription
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                      {availablePlans.map((p) => {
                        const isCurrent = currentPlan?.plan_name === p.name;
                        let fList = [];
                        if (p.features) {
                          fList = Array.isArray(p.features) ? p.features : JSON.parse(p.features || '[]');
                        }

                        return (
                          <div 
                            key={p.id} 
                            className={`relative p-6 rounded-2xl border-2 transition-all duration-300 flex flex-col ${
                              isCurrent 
                                ? 'border-primary bg-primary/5 shadow-md shadow-primary/10' 
                                : p.isPopular 
                                  ? 'border-indigo-500 shadow-xl shadow-indigo-100' 
                                  : 'border-slate-100 bg-white hover:border-slate-200'
                            }`}
                          >
                            {p.isPopular && !isCurrent && (
                              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-[9px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-sm">
                                Most Popular
                              </div>
                            )}
                            {isCurrent && (
                              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[9px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-sm">
                                Current Plan
                              </div>
                            )}

                            <div className="text-center mb-5">
                              <h4 className="text-lg font-black text-slate-800 uppercase tracking-tight">{p.name}</h4>
                              <div className="mt-3 flex items-baseline justify-center gap-1">
                                <span className="text-3xl font-black text-slate-900">{p.price}</span>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{p.duration}</span>
                              </div>
                              <p className="text-[10px] font-bold text-slate-500 mt-3 h-8 leading-relaxed px-2 uppercase tracking-wider">
                                {p.description}
                              </p>
                            </div>

                            <div className="flex-1 space-y-3 mb-6 bg-slate-50/50 p-4 rounded-xl border border-slate-50">
                              {fList.map((f, i) => (
                                <div key={i} className="flex items-start gap-2.5">
                                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider leading-relaxed">{f}</span>
                                </div>
                              ))}
                            </div>

                            <button
                              disabled={isCurrent || isRequesting}
                              onClick={() => handlePlanRequest(p.name)}
                              className={`w-full py-3.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
                                isCurrent
                                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                                  : p.isPopular
                                    ? 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-0.5'
                                    : 'btn-primary shadow-primary/20 hover:-translate-y-0.5'
                              }`}
                            >
                              {isCurrent ? 'Active Plan' : isRequesting ? 'Processing...' : p.buttonText || 'Upgrade Now'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ─── NOTIFICATIONS TAB ─── */}
              {activeTab === 'notifications' && (
                <div className="space-y-4">
                  {/* Email Notifications */}
                  <div className="card bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-100">
                      <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center">
                        <Mail size={14} />
                      </div>
                      <div>
                        <h3 className="text-[12px] font-black text-slate-700 uppercase tracking-widest">
                          Email Notifications
                        </h3>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                          Alerts sent to your support email
                        </p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      {[
                        { key: 'emailNewCompany', label: 'New Company Registered', desc: 'When a new company is added to the platform' },
                        { key: 'emailCompanyRequest', label: 'Company Request Received', desc: 'When a new company request comes from landing page' },
                        { key: 'emailPaymentReceived', label: 'Payment Received', desc: 'When a subscription payment is successfully processed' },
                        { key: 'emailPaymentFailed', label: 'Payment Failed', desc: 'When a subscription payment fails or is declined' },
                      ].map(item => (
                        <div key={item.key} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                          <div>
                            <p className="text-[11px] font-black text-slate-700 uppercase tracking-widest">
                              {item.label}
                            </p>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                          <Toggle
                            id={`toggle-${item.key}`}
                            checked={notifications[item.key]}
                            onChange={val => setNotifications({ ...notifications, [item.key]: val })}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* System Alerts */}
                  <div className="card bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-100">
                      <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-500 flex items-center justify-center">
                        <AlertTriangle size={14} />
                      </div>
                      <div>
                        <h3 className="text-[12px] font-black text-slate-700 uppercase tracking-widest">
                          System Alerts
                        </h3>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                          Critical system-level events
                        </p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      {[
                        { key: 'systemNewLogin', label: 'New Admin Login', desc: 'Notify when any admin logs in to the dashboard' },
                        { key: 'systemCompanyExpiry', label: 'Subscription Expiry Alert', desc: 'Alert 7 days before a company subscription expires' },
                        { key: 'systemLowStorage', label: 'Low Storage Warning', desc: 'Alert when server storage drops below 20%' },
                      ].map(item => (
                        <div key={item.key} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                          <div>
                            <p className="text-[11px] font-black text-slate-700 uppercase tracking-widest">
                              {item.label}
                            </p>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                          <Toggle
                            id={`toggle-${item.key}`}
                            checked={notifications[item.key]}
                            onChange={val => setNotifications({ ...notifications, [item.key]: val })}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Digest */}
                  <div className="card bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-100">
                      <div className="w-7 h-7 rounded-lg bg-green-50 text-green-500 flex items-center justify-center">
                        <MessageSquare size={14} />
                      </div>
                      <div>
                        <h3 className="text-[12px] font-black text-slate-700 uppercase tracking-widest">
                          Summary Digest
                        </h3>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                          Receive periodic summary reports
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {['daily', 'weekly', 'never'].map(opt => (
                        <button
                          key={opt}
                          onClick={() => setNotifications({ ...notifications, digestFrequency: opt })}
                          className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 transition-all ${
                            notifications.digestFrequency === opt
                              ? 'border-primary bg-primary/5 text-primary'
                              : 'border-slate-100 text-slate-400 hover:border-slate-200 hover:text-slate-500'
                          }`}
                        >
                          {opt === 'daily' && <BellRing size={14} className="mx-auto mb-1.5" />}
                          {opt === 'weekly' && <Bell size={14} className="mx-auto mb-1.5" />}
                          {opt === 'never' && <BellOff size={14} className="mx-auto mb-1.5" />}
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Settings;
