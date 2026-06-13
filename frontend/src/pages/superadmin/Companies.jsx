import React, { useState, useEffect } from 'react';
import saApi from '../../services/superAdminApi';
import { Plus, Edit, Trash2, Eye, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'view'
  const [formData, setFormData] = useState({
    company_name: '',
    owner_name: '',
    email: '',
    phone: '',
    plan: 'Basic',
    employee_limit: 50,
    status: 'active'
  });
  const [currentId, setCurrentId] = useState(null);
  
  useEffect(() => { fetchCompanies(); }, []);
  
  const fetchCompanies = () => {
    saApi.get('/companies').then(res => setCompanies(res.data)).catch(console.error);
  };

  const openModal = (mode, company = null) => {
    setModalMode(mode);
    if (company) {
      setCurrentId(company.id);
      setFormData({
        company_name: company.company_name,
        owner_name: company.owner_name,
        email: company.email,
        phone: company.phone,
        plan: company.active_plan || company.plan,
        employee_limit: company.employee_limit,
        status: company.status,
        admin_count: company.admin_count,
        employee_count: company.employee_count,
        password: ''
      });
    } else {
      setCurrentId(null);
      setFormData({
        company_name: '',
        owner_name: '',
        email: '',
        phone: '',
        plan: 'Basic',
        employee_limit: 50,
        status: 'active',
        password: ''
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalMode === 'add') {
        await saApi.post('/company', formData);
      } else if (modalMode === 'edit') {
        await saApi.put(`/company/${currentId}`, formData);
      }
      fetchCompanies();
      closeModal();
    } catch (err) {
      console.error(err);
      alert('Error saving company');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this company? All associated data will be lost.')) {
      try {
        await saApi.delete(`/company/${id}`);
        fetchCompanies();
      } catch (err) {
        console.error(err);
        alert('Error deleting company');
      }
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="space-y-4 relative">
      <div className="flex justify-between items-center no-print">
        <div>
          <h1 className="text-xl font-black text-slate-800 uppercase tracking-tighter">Companies</h1>
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">Manage platform clients</p>
        </div>
        <button onClick={() => openModal('add')} className="btn-primary flex items-center gap-2 text-[11px] font-black uppercase tracking-widest px-4 py-2">
          <Plus size={16}/> Add Company
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-100">
              <tr>
                <th className="p-4 font-black text-[10px] uppercase tracking-widest">Name</th>
                <th className="p-4 font-black text-[10px] uppercase tracking-widest">Owner</th>
                <th className="p-4 font-black text-[10px] uppercase tracking-widest">Email</th>
                <th className="p-4 font-black text-[10px] uppercase tracking-widest">Plan</th>
                <th className="p-4 font-black text-[10px] uppercase tracking-widest">Status</th>
                <th className="p-4 font-black text-[10px] uppercase tracking-widest text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {companies.map(c => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-bold text-slate-800">{c.company_name}</td>
                  <td className="p-4 font-semibold text-slate-600">{c.owner_name}</td>
                  <td className="p-4 text-slate-500">{c.email}</td>
                  <td className="p-4"><span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[9px] font-black uppercase tracking-widest border border-indigo-100">{c.active_plan || c.plan || 'No Plan'}</span></td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border shadow-sm ${c.status === 'active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="p-4 flex gap-3 justify-center items-center">
                    <button onClick={() => openModal('view', c)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors tooltip" title="View Details">
                      <Eye size={16}/>
                    </button>
                    <button onClick={() => openModal('edit', c)} className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors tooltip" title="Edit Company">
                      <Edit size={16}/>
                    </button>
                    <button onClick={() => handleDelete(c.id)} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors tooltip" title="Delete Company">
                      <Trash2 size={16}/>
                    </button>
                  </td>
                </tr>
              ))}
              {companies.length === 0 && <tr><td colSpan="6" className="p-8 text-center text-[11px] font-black text-slate-400 uppercase tracking-widest">No companies found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40" onClick={closeModal} />
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh] pointer-events-auto">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-t-2xl">
                  <h2 className="text-lg font-black text-slate-800 uppercase tracking-tighter">
                    {modalMode === 'add' ? 'Add New Company' : modalMode === 'edit' ? 'Edit Company' : 'Company Details'}
                  </h2>
                  <button onClick={closeModal} className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"><X size={20}/></button>
                </div>
                
                <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
                  {modalMode === 'view' ? (
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Company Name</p>
                        <p className="font-bold text-slate-800">{formData.company_name}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Owner Name</p>
                        <p className="font-bold text-slate-800">{formData.owner_name}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email Address</p>
                        <p className="font-bold text-slate-800">{formData.email}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Phone Number</p>
                        <p className="font-bold text-slate-800">{formData.phone || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Subscription Plan</p>
                        <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-indigo-100">{formData.plan}</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border shadow-sm ${formData.status === 'active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>{formData.status}</span>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Employee Limit</p>
                        <p className="font-bold text-slate-800">{formData.employee_limit}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Admin Count</p>
                        <p className="font-bold text-slate-800">{formData.admin_count || 0}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Staff Count</p>
                        <p className="font-bold text-slate-800">{formData.employee_count || 0}</p>
                      </div>
                    </div>
                  ) : (
                    <form id="companyForm" onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Company Name *</label>
                          <input required type="text" name="company_name" value={formData.company_name} onChange={handleChange} className="input-field w-full" placeholder="Enter company name" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Owner Name *</label>
                          <input required type="text" name="owner_name" value={formData.owner_name} onChange={handleChange} className="input-field w-full" placeholder="Enter owner name" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email *</label>
                          <input required type="email" name="email" value={formData.email} onChange={handleChange} className="input-field w-full" placeholder="contact@company.com" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Phone</label>
                          <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="input-field w-full" placeholder="+1 234 567 8900" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                            {modalMode === 'add' ? 'Admin Password *' : 'Admin Password (leave blank to keep current)'}
                          </label>
                          <input 
                            required={modalMode === 'add'} 
                            type="password" 
                            name="password" 
                            value={formData.password || ''} 
                            onChange={handleChange} 
                            className="input-field w-full" 
                            placeholder="••••••••" 
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Subscription Plan</label>
                          <select name="plan" value={formData.plan} onChange={handleChange} className="input-field w-full cursor-pointer">
                            <option value="Basic">Basic (Up to 50)</option>
                            <option value="Pro">Pro (Up to 200)</option>
                            <option value="Enterprise">Enterprise (Unlimited)</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Employee Limit</label>
                          <input type="number" name="employee_limit" value={formData.employee_limit} onChange={handleChange} className="input-field w-full" />
                        </div>
                        <div className="space-y-1 md:col-span-2">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Account Status</label>
                          <select name="status" value={formData.status} onChange={handleChange} className="input-field w-full cursor-pointer">
                            <option value="active">Active (Full Access)</option>
                            <option value="inactive">Inactive (Suspended)</option>
                          </select>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
                
                {modalMode !== 'view' && (
                  <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50 rounded-b-2xl">
                    <button type="button" onClick={closeModal} className="px-5 py-2.5 text-[11px] font-black text-slate-600 hover:bg-slate-200 rounded-xl transition-colors uppercase tracking-widest">Cancel</button>
                    <button type="submit" form="companyForm" className="btn-primary px-6 py-2.5 text-[11px] font-black uppercase tracking-widest shadow-md hover:shadow-lg">
                      {modalMode === 'add' ? 'Create Company' : 'Save Changes'}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Companies;
