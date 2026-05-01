import { useState } from 'react';
import StaffLayout from '../layouts/StaffLayout';
import { useProcess } from '../hooks/useProcess';
import { useAuth } from '../hooks/useAuth';

export default function AdminDashboard() {
  const { allRequests, updateRequestStatus } = useProcess();
  const { user } = useAuth();
  const [selectedRequest, setSelectedRequest] = useState(null);
  
  // Calculate dynamic stats
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const dueToday = allRequests.filter(r => r.status === 'Pending').length;
  const completed = allRequests.filter(r => r.status === 'Approved' || r.status === 'Rejected').length;
  
  const handleReview = (req) => {
    setSelectedRequest(req);
  };
  
  const handleAction = (status) => {
    if (selectedRequest) {
      updateRequestStatus(selectedRequest.id, status, `Your request has been ${status.toLowerCase()} after review.`);
      setSelectedRequest(null);
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High Risk': return 'bg-error-container text-on-error-container';
      case 'Medium': return 'bg-tertiary-container text-on-tertiary-container';
      case 'Low': return 'bg-secondary-container text-on-secondary-container';
      default: return 'bg-surface-variant text-on-surface-variant';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'text-primary';
      case 'Approved': return 'text-secondary';
      case 'Rejected': return 'text-error';
      default: return 'text-on-surface';
    }
  };

  return (
    <StaffLayout>
      {/* Hero Section / Header */}
      <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <span className="text-[0.6875rem] font-bold tracking-[0.05em] uppercase text-primary block mb-2">Operational Overview</span>
          <h1 className="text-4xl font-black text-on-surface tracking-tighter leading-none">Operations Dashboard</h1>
          <p className="mt-2 text-on-surface-variant font-medium max-w-lg">Managing national digital infrastructure with architectural precision and transparency.</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-secondary-container/20 border border-secondary/30 px-4 py-2 rounded-xl flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <span className="text-sm font-bold text-secondary uppercase tracking-wider">System Live</span>
          </div>
        </div>
      </header>

      {/* Metric Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 group hover:bg-surface-container transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-primary-fixed-dim/20 rounded-lg text-primary">
              <span className="material-symbols-outlined">event_upcoming</span>
            </div>
            <span className="text-xs font-bold text-on-surface-variant opacity-60">Pending</span>
          </div>
          <h3 className="text-[0.6875rem] font-bold tracking-widest text-on-surface-variant uppercase mb-1">Awaiting Review</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-primary tracking-tighter">{dueToday}</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 group hover:bg-surface-container transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-secondary-fixed-dim/20 rounded-lg text-secondary">
              <span className="material-symbols-outlined">task_alt</span>
            </div>
            <span className="text-xs font-bold text-on-surface-variant opacity-60">Status</span>
          </div>
          <h3 className="text-[0.6875rem] font-bold tracking-widest text-on-surface-variant uppercase mb-1">Completed</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-primary tracking-tighter">{completed}</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 group hover:bg-surface-container transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-tertiary/20 rounded-lg text-tertiary">
              <span className="material-symbols-outlined">timer</span>
            </div>
            <span className="text-xs font-bold text-on-surface-variant opacity-60">Total</span>
          </div>
          <h3 className="text-[0.6875rem] font-bold tracking-widest text-on-surface-variant uppercase mb-1">Total Requests</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-primary tracking-tighter">{allRequests.length}</span>
          </div>
        </div>
      </section>

      {/* Main Content Areas */}
      <div className="grid grid-cols-12 gap-8 relative">
        {/* Review Modal Overlay */}
        {selectedRequest && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-scrim/40 backdrop-blur-sm">
            <div className="bg-surface p-8 rounded-2xl max-w-xl w-full shadow-2xl border border-outline-variant/20">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-black text-on-surface">{selectedRequest.service}</h2>
                  <p className="text-on-surface-variant text-sm mt-1">ID: {selectedRequest.id}</p>
                </div>
                <button onClick={() => setSelectedRequest(null)} className="text-on-surface-variant hover:text-on-surface bg-surface-container-low hover:bg-surface-container p-2 rounded-full transition-colors">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              
              <div className="space-y-6 mb-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
                    <span className="text-[0.625rem] font-bold uppercase tracking-widest text-on-surface-variant block mb-1">Citizen Name</span>
                    <span className="font-bold text-on-surface">{selectedRequest.citizenName}</span>
                  </div>
                  <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
                    <span className="text-[0.625rem] font-bold uppercase tracking-widest text-on-surface-variant block mb-1">Date Submitted</span>
                    <span className="font-bold text-on-surface">{new Date(selectedRequest.date).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
                  <span className="text-[0.625rem] font-bold uppercase tracking-widest text-on-surface-variant block mb-3">Form Data</span>
                  <div className="space-y-2">
                    {Object.entries(selectedRequest.data || {}).map(([key, val]) => (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="text-on-surface-variant">{key}:</span>
                        <span className="font-medium text-on-surface text-right break-words max-w-[60%]">{val || 'N/A'}</span>
                      </div>
                    ))}
                    {Object.keys(selectedRequest.data || {}).length === 0 && (
                      <span className="text-sm text-on-surface-variant italic">No extra data provided.</span>
                    )}
                  </div>
                </div>
              </div>

              {user?.role === 'staff' && selectedRequest.status === 'Pending' ? (
                <div className="flex gap-4">
                  <button 
                    onClick={() => handleAction('Verified')}
                    className="flex-1 bg-primary text-on-primary font-bold py-3 px-4 rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    Verify Documents
                  </button>
                  <button 
                    onClick={() => handleAction('Incomplete')}
                    className="flex-1 bg-error-container text-on-error-container font-bold py-3 px-4 rounded-xl hover:bg-error-container/90 transition-colors"
                  >
                    Notify Missing
                  </button>
                </div>
              ) : user?.role === 'head' && selectedRequest.status === 'Verified' ? (
                <div className="flex gap-4">
                  <button 
                    onClick={() => handleAction('Approved')}
                    className="flex-1 bg-primary text-on-primary font-bold py-3 px-4 rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    Approve Request
                  </button>
                  <button 
                    onClick={() => handleAction('Rejected')}
                    className="flex-1 bg-error-container text-on-error-container font-bold py-3 px-4 rounded-xl hover:bg-error-container/90 transition-colors"
                  >
                    Reject
                  </button>
                </div>
              ) : (
                <div className="flex gap-4">
                  <button 
                    onClick={() => setSelectedRequest(null)}
                    className="flex-1 bg-surface-container-highest text-on-surface font-bold py-3 px-4 rounded-xl hover:bg-surface-variant transition-colors"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Table/List Area */}
        <section className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant/10 overflow-hidden">
          <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
            <h2 className="text-lg font-bold text-on-surface">Queue Management</h2>
            <button className="text-sm font-bold text-primary hover:text-primary-fixed-dim transition-colors">Filters</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-surface-container/50">
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Citizen</th>
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Request Type</th>
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Status/Priority</th>
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {allRequests.map((req, idx) => (
                  <tr key={req.id || idx} className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center text-on-primary-container font-bold shrink-0">
                          {req.citizenName ? req.citizenName.substring(0, 2).toUpperCase() : 'CC'}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-on-surface">{req.citizenName}</div>
                          <div className="text-xs text-on-surface-variant">{new Date(req.date).toLocaleDateString()}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm font-medium text-on-surface">{req.service}</span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-col items-start gap-1">
                        <span className={`text-xs font-bold ${getStatusColor(req.status)}`}>{req.status}</span>
                        {req.status === 'Pending' && (
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[0.65rem] font-bold ${getPriorityColor(req.priority)}`}>
                            {req.priority || 'Medium'}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      {(user?.role === 'staff' && req.status === 'Pending') || (user?.role === 'head' && req.status === 'Verified') ? (
                        <button 
                          onClick={() => handleReview(req)}
                          className="text-primary hover:bg-primary/10 px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer"
                        >
                          Review
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleReview(req)}
                          className="text-on-surface-variant hover:bg-surface-variant/20 px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer"
                        >
                          View Details
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                
                {allRequests.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-8 text-center text-on-surface-variant text-sm">
                      No requests in the queue.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Sidebar (System Status & Links) */}
        <aside className="col-span-12 lg:col-span-4 space-y-6">
          {/* System Status */}
          <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10">
            <h3 className="text-[0.6875rem] font-black tracking-widest text-primary uppercase mb-4">Infrastructure Health</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-on-surface">Data Center 01</span>
                <span className="text-xs font-bold text-secondary uppercase">Operational</span>
              </div>
              <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
                <div className="bg-secondary h-full w-[94%]"></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-on-surface">Auth Service</span>
                <span className="text-xs font-bold text-secondary uppercase">Active</span>
              </div>
              <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
                <div className="bg-secondary h-full w-[99%]"></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-on-surface">Payment Gateway</span>
                <span className="text-xs font-bold text-tertiary uppercase">Latency Alert</span>
              </div>
              <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
                <div className="bg-tertiary-container h-full w-[72%]"></div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-primary-container p-8 rounded-xl relative overflow-hidden group border border-outline-variant/10">
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-on-primary-container tracking-tight mb-2">Staff Resources</h3>
              <p className="text-on-primary-container/80 text-sm mb-6 leading-relaxed">Access internal manuals, legal protocols, and operational guidelines.</p>
              <div className="space-y-3">
                <a className="flex items-center justify-between p-3 bg-on-primary-container/10 hover:bg-on-primary-container/20 rounded-lg transition-colors group/link" href="#">
                  <span className="text-sm font-bold text-on-primary-container">Standard Procedures</span>
                  <span className="material-symbols-outlined text-sm group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
                </a>
                <a className="flex items-center justify-between p-3 bg-on-primary-container/10 hover:bg-on-primary-container/20 rounded-lg transition-colors group/link" href="#">
                  <span className="text-sm font-bold text-on-primary-container">Security Protocols</span>
                  <span className="material-symbols-outlined text-sm group-hover/link:translate-x-1 transition-transform">arrow_forward</span>
                </a>
              </div>
            </div>
            {/* Decorative background glow */}
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary rounded-full blur-3xl opacity-20 group-hover:scale-125 transition-transform duration-700"></div>
          </div>

          {/* Visual Accent */}
          <div className="h-48 rounded-xl relative overflow-hidden border border-outline-variant/10">
            <img alt="Operational Center Backdrop" className="w-full h-full object-cover grayscale opacity-50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAnLa3Fcc43Omyh1hPhqpvN3q6s8eKESLGXMpLW6KAjN55yPRRBqLWK2uGqGmpgo48MVTCqIlwezC3xNw1jSHviRdG9qw8G0eAmOafcwdtOm4vTbaJD2h_BBivyxSuxmcAuO7dWCGGuUZsuuUhaBwCuNp9d1zR2UdpKLUnMrikrCzGdg7jiqZRyDPxlu9xwmao5BxPeLG5LyTLUCy63aigkpBWNpiylG8JLWjnudIQ89R9zVtNHGSF7yF-X4W9fz4mAzf2KQ31puI" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent flex flex-col justify-end p-6">
              <span className="text-[0.625rem] font-bold text-primary uppercase tracking-widest mb-1">Weekly Report</span>
              <h4 className="text-on-surface font-bold tracking-tight">Citizen Satisfaction: 98.4%</h4>
            </div>
          </div>
        </aside>
      </div>
    </StaffLayout>
  );
}
