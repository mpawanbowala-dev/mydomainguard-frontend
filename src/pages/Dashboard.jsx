import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { domainAPI } from '../services/api';
import { 
  ShieldCheck, 
  LogOut, 
  Plus, 
  Search, 
  Server, 
  ExternalLink, 
  Edit2, 
  Trash2, 
  Calendar, 
  User as UserIcon, 
  Globe, 
  X,
  AlertTriangle,
  Clock,
  Sparkles,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [domains, setDomains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Search & Filtering State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDomain, setEditingDomain] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState('');
  
  // Form State
  const [clientName, setClientName] = useState('');
  const [domainUrl, setDomainUrl] = useState('');
  const [hostingProvider, setHostingProvider] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  // Toast System State
  const [toasts, setToasts] = useState([]);

  // Fetch all domains on mount
  useEffect(() => {
    fetchDomains();
  }, []);

  const fetchDomains = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await domainAPI.getDomains();
      // Backend එකෙන් එන දත්තය හරියටම පෙරා ගැනීම
      const data = response?.data || response; 
      setDomains(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError('Could not retrieve tracking list. Please make sure the backend is active.');
      addToast('Error fetching records', 'danger');
    } finally {
      setLoading(false);
    }
  };

  // Toast Helper
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Expiry Calculations
  const calculateDaysLeft = (expiryDateStr) => {
    if (!expiryDateStr) return 0; // Safeguard
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const expiry = new Date(expiryDateStr);
    expiry.setHours(0, 0, 0, 0);
    
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getExpiryStatus = (expiryDateStr) => {
    const daysLeft = calculateDaysLeft(expiryDateStr);
    if (daysLeft < 30) {
      return { 
        label: 'Urgent', 
        class: 'bg-red-50 text-red-700 border-red-200', 
        textClass: 'text-red-600',
        badge: 'bg-red-500',
        daysLeft 
      };
    } else if (daysLeft < 90) {
      return { 
        label: 'Upcoming', 
        class: 'bg-amber-50 text-amber-700 border-amber-200', 
        textClass: 'text-amber-600',
        badge: 'bg-amber-500',
        daysLeft 
      };
    } else {
      return { 
        label: 'Safe', 
        class: 'bg-emerald-50 text-emerald-700 border-emerald-200', 
        textClass: 'text-emerald-600',
        badge: 'bg-emerald-500',
        daysLeft 
      };
    }
  };

  // Form Validation
  const validateForm = () => {
    const errors = {};
    if (!clientName.trim()) errors.clientName = 'Client Name is required';
    
    const domainPattern = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9](?:\.[a-zA-Z]{2,})+$/;
    const cleanDomain = domainUrl.trim().replace(/^https?:\/\/(www\.)?/, '').replace(/^www\./, '');
    if (!domainUrl.trim()) {
      errors.domainUrl = 'Domain name / URL is required';
    } else if (cleanDomain.includes('/') ? false : !domainPattern.test(cleanDomain) && !domainUrl.includes('localhost')) {
      errors.domainUrl = 'Please enter a valid domain format (e.g., example.com)';
    }

    if (!hostingProvider.trim()) errors.hostingProvider = 'Hosting Provider is required';
    if (!expiryDate) errors.expiryDate = 'Expiry Date is required';

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Open Modal for Add
  const handleOpenAddModal = () => {
    setEditingDomain(null);
    setClientName('');
    setDomainUrl('');
    setHostingProvider('');
    setExpiryDate('');
    setValidationErrors({});
    setModalError('');
    setIsModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEditModal = (domain) => {
    setEditingDomain(domain);
    setClientName(domain.clientName);
    setDomainUrl(domain.domainUrl);
    setHostingProvider(domain.hostingProvider);
    const formattedDate = domain.expiryDate ? domain.expiryDate.split('T')[0] : '';
    setExpiryDate(formattedDate);
    setValidationErrors({});
    setModalError('');
    setIsModalOpen(true);
  };

  // Submit Add / Edit Form
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setModalError('');
    
    if (!validateForm()) return;

    setModalLoading(true);
    const domainData = {
      clientName: clientName.trim(),
      domainUrl: domainUrl.trim().replace(/^https?:\/\//i, ''), 
      hostingProvider: hostingProvider.trim(),
      expiryDate,
    };

    try {
      if (editingDomain) {
        // Edit Mode
        const response = await domainAPI.updateDomain(editingDomain._id || editingDomain.id, domainData);
        const updated = response?.data || response; // Safeguard
        setDomains(prev => prev.map(d => (d._id === editingDomain._id || d.id === editingDomain.id) ? updated : d));
        addToast(`Successfully updated ${domainData.clientName}'s domain.`, 'success');
      } else {
        // Add Mode
        const response = await domainAPI.addDomain(domainData);
        const created = response?.data || response; // Safeguard
        setDomains(prev => [created, ...prev]);
        addToast(`Successfully added tracker for ${domainData.clientName}.`, 'success');
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      setModalError(
        err.response?.data?.message || 
        err.response?.data?.error || 
        'Failed to save records. Please check inputs or try again.'
      );
    } finally {
      setModalLoading(false);
    }
  };

  // Delete Action
  const handleDeleteDomain = async (id, clientName) => {
    if (window.confirm(`Are you sure you want to stop tracking the domain for ${clientName}?`)) {
      try {
        await domainAPI.deleteDomain(id);
        setDomains(prev => prev.filter(d => (d._id || d.id) !== id));
        addToast(`Removed tracking for ${clientName}.`, 'danger');
      } catch (err) {
        console.error(err);
        addToast('Failed to delete tracking records', 'danger');
      }
    }
  };

  const getClickableUrl = (url) => {
    if (!url) return '#';
    if (!/^https?:\/\//i.test(url)) {
      return `https://${url}`;
    }
    return url;
  };

  // Filtered & Searched List (With Safeguards!)
  const filteredDomains = domains.filter((d) => {
    if (!d) return false; // Safeguard
    const query = searchTerm.toLowerCase().trim();
    
    // ?. සහ || '' පාවිච්චි කරලා error එක එන එක නවත්තලා තියෙන්නේ
    const matchesSearch = 
      (d?.clientName || '').toLowerCase().includes(query) || 
      (d?.domainUrl || '').toLowerCase().includes(query) || 
      (d?.hostingProvider || '').toLowerCase().includes(query);

    if (statusFilter === 'all') return matchesSearch;
    
    const status = getExpiryStatus(d?.expiryDate);
    const matchesFilter = status.label.toLowerCase() === statusFilter.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  const totalTracked = domains.length;
  const urgentCount = domains.filter(d => calculateDaysLeft(d?.expiryDate) < 30).length;
  const upcomingCount = domains.filter(d => {
    const days = calculateDaysLeft(d?.expiryDate);
    return days >= 30 && days < 90;
  }).length;
  const safeCount = domains.filter(d => calculateDaysLeft(d?.expiryDate) >= 90).length;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      
      {/* Toast Notification Popups */}
      <div className="fixed bottom-5 right-5 z-[2000] flex flex-col gap-2.5 pointer-events-none">
        {toasts.map((toast) => (
          <div 
            key={toast.id} 
            className={`pointer-events-auto p-4 rounded-xl border flex items-center gap-3 shadow-lg min-w-[280px] max-w-sm animate-slide-in-up bg-white ${
              toast.type === 'success' 
                ? 'border-emerald-100 border-l-4 border-l-emerald-500 text-emerald-800' 
                : toast.type === 'danger' 
                ? 'border-red-100 border-l-4 border-l-red-500 text-red-800' 
                : 'border-amber-100 border-l-4 border-l-amber-500 text-amber-800'
            }`}
          >
            {toast.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />}
            {toast.type === 'danger' && <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />}
            {toast.type === 'warning' && <Clock className="w-5 h-5 text-amber-500 flex-shrink-0" />}
            <span className="text-sm font-semibold flex-1">{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Top Navbar Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-[40]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-bold text-lg text-slate-900 tracking-tight leading-none block">MyDomainGuard</span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 leading-none">Smart Management</span>
              </div>
            </div>

            {/* Profile & Logout with Upgrade Button */}
            <div className="flex items-center gap-4">
              
              {/* --- NEW UPGRADE BUTTON --- */}
              <Link 
                to="/pricing" 
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm hover:shadow-md transition-all border border-orange-400/50"
              >
                <Sparkles className="w-4 h-4" />
                <span className="hidden sm:inline">Upgrade Plan</span>
              </Link>
              
              <div className="text-right hidden sm:block ml-2">
                <p className="text-sm font-semibold text-slate-800">{user?.name || 'Freelancer'}</p>
                <p className="text-xs text-slate-400">{user?.email || 'Active session'}</p>
              </div>
              <div className="w-[1px] h-6 bg-slate-200 hidden sm:block"></div>
              <button 
                onClick={logout}
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-slate-200 hover:border-red-200 hover:bg-red-50 text-slate-600 hover:text-red-700 rounded-lg text-xs font-bold transition-all"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Main Dashboard Portal Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold font-display text-slate-900 leading-tight">Dashboard Overview</h1>
            <p className="text-sm text-slate-500">Monitor domain registrations, hosting contracts, and alert states.</p>
          </div>
          <button 
            onClick={handleOpenAddModal}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm hover:shadow active:translate-y-[0.5px] transition-all"
          >
            <Plus className="w-4 h-4" />
            Add Tracked Domain
          </button>
        </div>

        {/* Aggregate statistics grid */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Total card */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Sites</p>
              <h3 className="text-2xl font-bold font-display text-slate-900">{totalTracked}</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-600">
              <Globe className="w-5 h-5" />
            </div>
          </div>

          {/* Urgent card */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between border-l-4 border-l-red-500">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Urgent (&lt;30d)</p>
              <h3 className="text-2xl font-bold font-display text-red-600">{urgentCount}</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>

          {/* Upcoming card */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between border-l-4 border-l-amber-500">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Upcoming (&lt;90d)</p>
              <h3 className="text-2xl font-bold font-display text-amber-600">{upcomingCount}</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
              <Clock className="w-5 h-5" />
            </div>
          </div>

          {/* Safe card */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between border-l-4 border-l-emerald-500">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Safe (&ge;90d)</p>
              <h3 className="text-2xl font-bold font-display text-emerald-600">{safeCount}</h3>
            </div>
            <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>

        </section>

        {/* Main List Section */}
        <section className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden flex flex-col min-h-[420px]">
          
          {/* Action filters bar */}
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-slate-50/20">
            <div>
              <h2 className="text-lg font-bold font-display text-slate-800">Domain tracking lists</h2>
              <p className="text-xs text-slate-400">Search and filter active domains under management.</p>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              {/* Search bar */}
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                  <Search className="w-4 h-4" />
                </span>
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search client or domain..."
                  className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 w-full sm:w-60 transition-all"
                />
              </div>

              {/* Filter */}
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-slate-200 rounded-lg text-sm bg-white py-2 pl-3 pr-8 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 text-slate-600 font-medium cursor-pointer"
              >
                <option value="all">All statuses</option>
                <option value="urgent">Urgent</option>
                <option value="upcoming">Upcoming</option>
                <option value="safe">Safe</option>
              </select>
            </div>
          </div>

          {/* Table Area */}
          <div className="overflow-x-auto flex-1 relative">
            
            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/70 z-[10]">
                <div className="w-9 h-9 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm font-semibold text-slate-400">Loading tracking data...</p>
              </div>
            ) : null}

            {error && !loading && (
              <div className="p-8 text-center flex flex-col items-center justify-center min-h-[300px] text-slate-500">
                <AlertTriangle className="w-12 h-12 text-red-500 mb-3" />
                <h3 className="text-base font-bold text-slate-700">Failed to load data</h3>
                <p className="text-sm mt-1 max-w-sm">{error}</p>
                <button 
                  onClick={fetchDomains}
                  className="mt-4 px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold rounded-lg transition-all"
                >
                  Try Re-connecting
                </button>
              </div>
            )}

            {!loading && !error && filteredDomains.length === 0 ? (
              <div className="py-16 text-center flex flex-col items-center justify-center min-h-[300px] text-slate-500">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 mb-4">
                  <Globe className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-slate-700">No domains found</h3>
                <p className="text-sm text-slate-400 mt-1 max-w-xs">
                  {searchTerm || statusFilter !== 'all' 
                    ? 'Try widening search inputs or checking spelling filters.' 
                    : 'Click "Add Tracked Domain" to begin organizing clients.'}
                </p>
              </div>
            ) : null}

            {!loading && !error && filteredDomains.length > 0 ? (
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100 text-xs text-slate-400 font-bold uppercase tracking-wider">
                    <th className="py-4 px-6">Client Name</th>
                    <th className="py-4 px-6">Domain URL</th>
                    <th className="py-4 px-6">Hosting Provider</th>
                    <th className="py-4 px-6">Expiry Date</th>
                    <th className="py-4 px-6">Days Left</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredDomains.map((d) => {
                    const id = d._id || d.id;
                    const status = getExpiryStatus(d.expiryDate);
                    
                    let daysLeftText = '';
                    if (status.daysLeft < 0) {
                      daysLeftText = `${Math.abs(status.daysLeft)} days ago`;
                    } else if (status.daysLeft === 0) {
                      daysLeftText = 'Expires Today';
                    } else {
                      daysLeftText = `${status.daysLeft} days`;
                    }

                    const formattedExpiry = new Date(d.expiryDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    });

                    return (
                      <tr key={id} className="hover:bg-slate-50/40 transition-colors">
                        <td className="py-3.5 px-6 font-semibold text-slate-900">{d.clientName}</td>
                        <td className="py-3.5 px-6">
                          <a 
                            href={getClickableUrl(d.domainUrl)} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-700 font-medium group"
                          >
                            <span>{d.domainUrl}</span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity translate-y-[-0.5px]" />
                          </a>
                        </td>
                        <td className="py-3.5 px-6 text-slate-600">{d.hostingProvider}</td>
                        <td className="py-3.5 px-6 font-medium text-slate-500">{formattedExpiry}</td>
                        <td className={`py-3.5 px-6 font-semibold ${status.textClass}`}>
                          {daysLeftText}
                        </td>
                        <td className="py-3.5 px-6">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-xs font-semibold ${status.class}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${status.badge}`}></span>
                            {status.label}
                          </span>
                        </td>
                        <td className="py-3.5 px-6 text-right">
                          <div className="inline-flex items-center gap-2 justify-end">
                            <button 
                              onClick={() => handleOpenEditModal(d)}
                              className="p-1.5 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-400 hover:text-slate-700 rounded-lg transition-all"
                              title="Edit Entry"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => handleDeleteDomain(id, d.clientName)}
                              className="p-1.5 border border-slate-200 hover:border-red-200 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-all"
                              title="Delete Entry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : null}

          </div>

        </section>

      </main>

      {/* Modal Dialog Form popup */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" 
            onClick={() => setIsModalOpen(false)}
          ></div>
          
          <div className="relative bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden z-[10] animate-scale-up">
            
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h2 className="text-lg font-bold font-display text-slate-900">
                {editingDomain ? 'Edit Domain Details' : 'Add Tracked Domain'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-500 p-1 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalError && (
              <div className="m-5 mb-0 rounded-lg bg-red-50 p-4 border border-red-100 flex gap-3 text-red-800 text-sm">
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <div>{modalError}</div>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="p-6 space-y-4" noValidate>
              
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Client Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                    <UserIcon className="w-4 h-4" />
                  </span>
                  <input 
                    type="text" 
                    value={clientName}
                    onChange={(e) => {
                      setClientName(e.target.value);
                      if (validationErrors.clientName) setValidationErrors(prev => ({ ...prev, clientName: '' }));
                    }}
                    placeholder="e.g., Acme Corporation"
                    className={`block w-full pl-9 pr-4 py-2 border text-sm rounded-xl focus:outline-none focus:ring-4 transition-all ${
                      validationErrors.clientName
                        ? 'border-red-300 focus:ring-red-500/10 focus:border-red-500'
                        : 'border-slate-200 focus:ring-indigo-500/10 focus:border-indigo-500'
                    }`}
                  />
                </div>
                {validationErrors.clientName && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{validationErrors.clientName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Domain Name / URL
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                    <Globe className="w-4 h-4" />
                  </span>
                  <input 
                    type="text" 
                    value={domainUrl}
                    onChange={(e) => {
                      setDomainUrl(e.target.value);
                      if (validationErrors.domainUrl) setValidationErrors(prev => ({ ...prev, domainUrl: '' }));
                    }}
                    placeholder="e.g., acme-corp.com"
                    className={`block w-full pl-9 pr-4 py-2 border text-sm rounded-xl focus:outline-none focus:ring-4 transition-all ${
                      validationErrors.domainUrl
                        ? 'border-red-300 focus:ring-red-500/10 focus:border-red-500'
                        : 'border-slate-200 focus:ring-indigo-500/10 focus:border-indigo-500'
                    }`}
                  />
                </div>
                {validationErrors.domainUrl && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{validationErrors.domainUrl}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Hosting Provider
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                    <Server className="w-4 h-4" />
                  </span>
                  <input 
                    type="text" 
                    value={hostingProvider}
                    onChange={(e) => {
                      setHostingProvider(e.target.value);
                      if (validationErrors.hostingProvider) setValidationErrors(prev => ({ ...prev, hostingProvider: '' }));
                    }}
                    placeholder="e.g., Hostinger, GoDaddy"
                    className={`block w-full pl-9 pr-4 py-2 border text-sm rounded-xl focus:outline-none focus:ring-4 transition-all ${
                      validationErrors.hostingProvider
                        ? 'border-red-300 focus:ring-red-500/10 focus:border-red-500'
                        : 'border-slate-200 focus:ring-indigo-500/10 focus:border-indigo-500'
                    }`}
                  />
                </div>
                {validationErrors.hostingProvider && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{validationErrors.hostingProvider}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  Expiry Date
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                    <Calendar className="w-4 h-4" />
                  </span>
                  <input 
                    type="date" 
                    value={expiryDate}
                    onChange={(e) => {
                      setExpiryDate(e.target.value);
                      if (validationErrors.expiryDate) setValidationErrors(prev => ({ ...prev, expiryDate: '' }));
                    }}
                    className={`block w-full pl-9 pr-4 py-2 border text-sm rounded-xl focus:outline-none focus:ring-4 transition-all ${
                      validationErrors.expiryDate
                        ? 'border-red-300 focus:ring-red-500/10 focus:border-red-500'
                        : 'border-slate-200 focus:ring-indigo-500/10 focus:border-indigo-500'
                    }`}
                  />
                </div>
                {validationErrors.expiryDate && (
                  <p className="mt-1 text-xs text-red-500 font-medium">{validationErrors.expiryDate}</p>
                )}
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100 mt-6">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-semibold rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={modalLoading}
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl hover:shadow active:translate-y-[0.5px] transition-all disabled:opacity-50"
                >
                  {modalLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Saving...
                    </span>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs text-slate-400 font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>&copy; 2026 MyDomainGuard. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/terms" className="hover:text-indigo-600 transition-colors">Terms & Conditions</Link>
            <Link to="/privacy" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;