import React, { useState, useEffect } from 'react';
import saApi from '../../services/superAdminApi';
import { CreditCard, Calendar, CheckCircle2, Clock, Plus, Trash2, Edit } from 'lucide-react';

const Billing = () => {
  const [activeTab, setActiveTab] = useState('plans');
  const [invoices, setInvoices] = useState([]);
  const [plans, setPlans] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '', price: '', duration: '/month', description: '', features: '', buttonText: 'Get Started', isPopular: false
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchInvoices();
    fetchPlans();
  }, []);

  const fetchInvoices = () => {
    saApi.get('/billing/invoices').then(res => setInvoices(res.data)).catch(console.error);
  };

  const fetchPlans = () => {
    saApi.get('/plans').then(res => setPlans(res.data)).catch(console.error);
  };

  const handleSavePlan = async () => {
    try {
      const data = {
        ...formData,
        features: formData.features.split(',').map(f => f.trim()).filter(f => f),
      };
      if (editingId) {
        await saApi.put(`/plan/${editingId}`, data);
      } else {
        await saApi.post('/plan', data);
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ name: '', price: '', duration: '/month', description: '', features: '', buttonText: 'Get Started', isPopular: false });
      fetchPlans();
    } catch (err) {
      console.error(err);
      alert('Error saving plan');
    }
  };

  const editPlan = (p) => {
    let parsedFeatures = [];
    if (p.features) {
      if (Array.isArray(p.features)) parsedFeatures = p.features;
      else {
        try { parsedFeatures = JSON.parse(p.features); } catch(e) {}
      }
    }

    setFormData({
      ...p,
      features: parsedFeatures.join(', '),
      isPopular: !!p.isPopular
    });
    setEditingId(p.id);
    setShowModal(true);
  };

  const deletePlan = async (id) => {
    if (window.confirm('Are you sure you want to delete this plan?')) {
      await saApi.delete(`/plan/${id}`);
      fetchPlans();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center no-print">
        <div>
          <h1 className="text-xl font-black text-slate-800 uppercase tracking-tighter">Plan & Billing</h1>
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">Manage Pricing Plans and Active Subscriptions</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button onClick={() => setActiveTab('plans')} className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'plans' ? 'bg-white text-primary shadow-sm' : 'text-slate-500'}`}>Plans</button>
          <button onClick={() => setActiveTab('billing')} className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'billing' ? 'bg-white text-primary shadow-sm' : 'text-slate-500'}`}>Billing</button>
        </div>
      </div>

      {activeTab === 'plans' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-800">Pricing Plans</h2>
            <button onClick={() => { setEditingId(null); setFormData({ name: '', price: '', duration: '/month', description: '', features: '', buttonText: 'Get Started', isPopular: false }); setShowModal(true); }} className="btn-primary px-4 py-2 flex items-center gap-2 text-xs">
              <Plus size={14} /> Create Plan
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {plans.map(p => (
              <div key={p.id} className={`p-6 bg-white rounded-2xl shadow-sm border relative ${p.isPopular ? 'border-primary/50 shadow-primary/10' : 'border-slate-100'}`}>
                {p.isPopular && <div className="absolute -top-3 left-4 bg-primary text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full">Popular</div>}
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-black text-slate-800 text-lg">{p.name}</h3>
                  <div className="flex gap-2">
                    <button onClick={() => editPlan(p)} className="text-slate-400 hover:text-primary"><Edit size={14} /></button>
                    <button onClick={() => deletePlan(p.id)} className="text-slate-400 hover:text-rose-500"><Trash2 size={14} /></button>
                  </div>
                </div>
                <div className="mb-4">
                  <span className="text-3xl font-extrabold text-slate-800">{p.price}</span><span className="text-slate-400 font-bold text-sm">{p.duration}</span>
                </div>
                <p className="text-xs text-slate-500 mb-4 h-10">{p.description}</p>
                <div className="space-y-2 mb-4 h-32 overflow-y-auto">
                  {(() => {
                    let fList = [];
                    if (p.features) {
                      fList = Array.isArray(p.features) ? p.features : JSON.parse(p.features || '[]');
                    }
                    return fList.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-600"><CheckCircle2 size={12} className="text-emerald-500"/> {f}</div>
                    ));
                  })()}
                </div>
                <div className="w-full py-2 bg-slate-50 text-center rounded-xl text-xs font-black text-slate-500 uppercase tracking-widest border border-slate-100">{p.buttonText}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'billing' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-100">
                <tr>
                  <th className="p-4 font-black text-[10px] uppercase tracking-widest">Company</th>
                  <th className="p-4 font-black text-[10px] uppercase tracking-widest">Plan Details</th>
                  <th className="p-4 font-black text-[10px] uppercase tracking-widest">Amount</th>
                  <th className="p-4 font-black text-[10px] uppercase tracking-widest">Billing Cycle</th>
                  <th className="p-4 font-black text-[10px] uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {invoices.map(inv => (
                  <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold text-slate-800">{inv.company_name || 'Unknown Company'}</td>
                    <td className="p-4">
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[9px] font-black uppercase tracking-widest border border-indigo-100">{inv.plan_name}</span>
                      <p className="text-[9px] font-bold text-slate-400 mt-2 uppercase tracking-widest flex items-center gap-1"><Calendar size={10} /> Expires: {inv.end_date ? new Date(inv.end_date).toLocaleDateString() : 'N/A'}</p>
                    </td>
                    <td className="p-4 font-black text-slate-700">${parseFloat(inv.amount).toFixed(2)}</td>
                    <td className="p-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">{inv.billing_cycle || 'Monthly'}</td>
                    <td className="p-4">
                      <span className={`flex w-max items-center gap-1 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border shadow-sm ${inv.payment_status === 'paid' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                        {inv.payment_status === 'paid' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                        {inv.payment_status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-lg font-black text-slate-800">{editingId ? 'Edit Plan' : 'Create New Plan'}</h3>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-200 text-slate-500 hover:bg-rose-100 hover:text-rose-600 transition-colors">&times;</button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Plan Name</label><input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20" placeholder="e.g. Pro Plan" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Price</label><input type="text" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20" placeholder="e.g. ₹499" /></div>
                <div><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Duration</label><input type="text" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20" placeholder="e.g. /month" /></div>
              </div>
              <div><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</label><input type="text" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20" /></div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Features (Comma Separated)</label>
                <textarea value={formData.features} onChange={e => setFormData({...formData, features: e.target.value})} className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20" rows="3" placeholder="Up to 5 Employees, Basic Attendance, API Access"></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Button Text</label><input type="text" value={formData.buttonText} onChange={e => setFormData({...formData, buttonText: e.target.value})} className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20" /></div>
                <div className="flex items-center gap-2 mt-6">
                  <input type="checkbox" checked={formData.isPopular} onChange={e => setFormData({...formData, isPopular: e.target.checked})} id="popular" className="w-4 h-4 text-primary" />
                  <label htmlFor="popular" className="text-xs font-bold text-slate-600 cursor-pointer">Mark as Popular</label>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest text-slate-500 hover:bg-slate-200 transition-colors">Cancel</button>
              <button onClick={handleSavePlan} className="btn-primary px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest">{editingId ? 'Update Plan' : 'Create Plan'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;
