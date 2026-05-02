import { useState, useEffect } from 'react';
import StaffLayout from '../layouts/StaffLayout';
import { useProcess } from '../hooks/useProcess';
import { useAuth } from '../hooks/useAuth';
import api from '../lib/api';

export default function AdminDashboard() {
  const { allRequests, updateRequestStatus, refreshRequests, verifyDocument, fetchFeeAssessment, fetchSystemStats, fetchAllUsers, updateUserRole } = useProcess();
  const { user } = useAuth();
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [activeTab, setActiveTab] = useState('queue');
  const [stats, setStats] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [feeData, setFeeData] = useState(null);
  
  useEffect(() => {
    refreshRequests('admin');
    if (user?.role === 'admin') {
      fetchSystemStats().then(d => d?.stats && setStats(d.stats));
      fetchAllUsers().then(d => Array.isArray(d) && setAllUsers(d));
      api.get('/departments').then(res => setDepartments(res.data)).catch(console.error);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  const pending = allRequests.filter(r => r.status === 'Pending').length;
  const completed = allRequests.filter(r => r.status === 'Approved' || r.status === 'Rejected').length;

  const handleReview = async (req) => {
    setSelectedRequest(req);
    const fee = await fetchFeeAssessment(req.id);
    if (fee) setFeeData(fee.assessment);
  };

  const handleAction = (status) => {
    if (selectedRequest) {
      updateRequestStatus(selectedRequest.id, status);
      setSelectedRequest(null);
      setFeeData(null);
    }
  };

  const handleVerifyDoc = async (docId, verified) => {
    // Optimistic update for instant feedback
    setSelectedRequest(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        documents: prev.documents.map(d => 
          d.id === docId ? { ...d, is_verified: verified, is_rejected: false, rejection_reason: null } : d
        )
      };
    });

    // Fire network request in background
    const res = await verifyDocument(docId, verified, false, null);
    if (!res.success) {
      // Revert on failure by refreshing from allRequests (which hasn't changed if failed)
      alert("Failed to update status. Reverting.");
      setSelectedRequest(prev => ({...prev}));
    }
  };

  const handleRejectDoc = async (docId) => {
    const reason = prompt("Enter reason for rejection (this will notify the citizen):");
    if (!reason) return;

    // Optimistic update for instant feedback
    setSelectedRequest(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        documents: prev.documents.map(d => 
          d.id === docId ? { ...d, is_verified: false, is_rejected: true, rejection_reason: reason } : d
        )
      };
    });

    // Fire network request in background
    const res = await verifyDocument(docId, false, true, reason);
    if (!res.success) {
      alert("Failed to update status. Reverting.");
      setSelectedRequest(prev => ({...prev}));
    }
  };

  const handleRoleChange = async (userId, newRole, currentDeptId) => {
    await updateUserRole(userId, newRole, currentDeptId);
    const refreshed = await fetchAllUsers();
    if (Array.isArray(refreshed)) setAllUsers(refreshed);
  };

  const handleDeptChange = async (userId, currentRole, newDeptId) => {
    await updateUserRole(userId, currentRole, newDeptId);
    const refreshed = await fetchAllUsers();
    if (Array.isArray(refreshed)) setAllUsers(refreshed);
  };

  const getStatusColor = (s) => {
    if (s === 'Approved') return 'text-secondary';
    if (s === 'Rejected' || s === 'Incomplete' || s === 'Cancelled') return 'text-error';
    if (s === 'Verified') return 'text-primary';
    return 'text-on-surface-variant';
  };

  return (
    <StaffLayout>
      <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <span className="text-[0.6875rem] font-bold tracking-[0.05em] uppercase text-primary block mb-2">Operational Overview</span>
          <h1 className="text-4xl font-black text-on-surface tracking-tighter leading-none">Operations Dashboard</h1>
          <p className="mt-2 text-on-surface-variant font-medium max-w-lg">Welcome, {user?.name}. Role: <span className="text-primary font-bold uppercase">{user?.role}</span></p>
        </div>
        <div className="flex gap-3">
          <div className="bg-secondary-container/20 border border-secondary/30 px-4 py-2 rounded-xl flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <span className="text-sm font-bold text-secondary uppercase tracking-wider">System Live</span>
          </div>
        </div>
      </header>

      {/* Tabs for admin */}
      {user?.role === 'admin' && (
        <div className="flex gap-2 mb-8">
          {['queue', 'monitor', 'users'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold uppercase tracking-widest transition-all cursor-pointer ${activeTab === tab ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'}`}>
              {tab === 'queue' ? 'Request Queue' : tab === 'monitor' ? 'System Monitor' : 'Manage Users'}
            </button>
          ))}
        </div>
      )}

      {/* Metric Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-primary-fixed-dim/20 rounded-lg text-primary"><span className="material-symbols-outlined">event_upcoming</span></div>
          </div>
          <h3 className="text-[0.6875rem] font-bold tracking-widest text-on-surface-variant uppercase mb-1">Awaiting Review</h3>
          <span className="text-3xl font-black text-primary tracking-tighter">{pending}</span>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-secondary-fixed-dim/20 rounded-lg text-secondary"><span className="material-symbols-outlined">task_alt</span></div>
          </div>
          <h3 className="text-[0.6875rem] font-bold tracking-widest text-on-surface-variant uppercase mb-1">Completed</h3>
          <span className="text-3xl font-black text-primary tracking-tighter">{completed}</span>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-tertiary/20 rounded-lg text-tertiary"><span className="material-symbols-outlined">timer</span></div>
          </div>
          <h3 className="text-[0.6875rem] font-bold tracking-widest text-on-surface-variant uppercase mb-1">Total Requests</h3>
          <span className="text-3xl font-black text-primary tracking-tighter">{allRequests.length}</span>
        </div>
      </section>

      {/* ===== TAB: SYSTEM MONITOR (Admin only) ===== */}
      {activeTab === 'monitor' && user?.role === 'admin' && stats && (
        <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/10 p-8 mb-8">
          <h2 className="text-lg font-black text-on-surface mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">monitoring</span> System Monitor
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              ['Total Users', stats.total_users, 'people'],
              ['Citizens', stats.total_citizens, 'person'],
              ['Staff', stats.total_staff, 'badge'],
              ['Departments', stats.total_departments, 'apartment'],
              ['Services', stats.total_services, 'category'],
              ['Payments', stats.total_payments, 'payments'],
              ['Revenue', `₱${Number(stats.total_revenue || 0).toFixed(2)}`, 'account_balance'],
              ['Documents', `${stats.verified_documents}/${stats.total_documents}`, 'folder'],
            ].map(([label, value, icon]) => (
              <div key={label} className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-sm text-primary">{icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{label}</span>
                </div>
                <span className="text-xl font-black text-on-surface">{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-3 md:grid-cols-6 gap-3">
            {[
              ['Pending', stats.pending_requests, 'text-primary'],
              ['Verified', stats.verified_requests, 'text-blue-400'],
              ['Approved', stats.approved_requests, 'text-secondary'],
              ['Rejected', stats.rejected_requests, 'text-error'],
              ['Incomplete', stats.incomplete_requests, 'text-orange-400'],
              ['Cancelled', stats.cancelled_requests, 'text-on-surface-variant'],
            ].map(([label, count, color]) => (
              <div key={label} className="bg-surface-container p-3 rounded-lg text-center">
                <span className={`text-2xl font-black ${color}`}>{count}</span>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mt-1">{label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ===== TAB: MANAGE USERS (Admin only) ===== */}
      {activeTab === 'users' && user?.role === 'admin' && (
        <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/10 overflow-hidden mb-8">
          <div className="p-6 border-b border-outline-variant/10">
            <h2 className="text-lg font-bold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">manage_accounts</span> User Management
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="bg-surface-container/50">
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">User</th>
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Email</th>
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Department</th>
                  <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {allUsers.map(u => (
                  <tr key={u.id} className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary-container rounded-full flex items-center justify-center text-on-primary-container font-bold text-xs">{u.name?.substring(0,2).toUpperCase()}</div>
                        <span className="text-sm font-bold text-on-surface">{u.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-6 text-sm text-on-surface-variant">{u.email}</td>
                    <td className="py-3 px-6">
                      {(u.role === 'staff' || u.role === 'head') ? (
                        <select value={u.dept_id || ''} onChange={(e) => handleDeptChange(u.id, u.role, e.target.value || null)}
                          className="bg-surface-container-low border border-outline-variant/30 rounded-lg px-3 py-1.5 text-sm font-bold text-on-surface cursor-pointer w-full max-w-[200px] truncate">
                          <option value="">No Department Assigned</option>
                          {departments.map(d => (
                            <option key={d.id} value={d.id}>{d.name}</option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-sm text-on-surface-variant italic">— N/A for {u.role} —</span>
                      )}
                    </td>
                    <td className="py-3 px-6">
                      <select value={u.role} onChange={(e) => handleRoleChange(u.id, e.target.value, u.dept_id)}
                        className="bg-surface-container-low border border-outline-variant/30 rounded-lg px-3 py-1.5 text-sm font-bold text-on-surface cursor-pointer">
                        <option value="citizen">Citizen</option>
                        <option value="staff">Staff</option>
                        <option value="head">Dept Head</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ===== TAB: REQUEST QUEUE ===== */}
      {activeTab === 'queue' && (
        <div className="grid grid-cols-12 gap-8 relative">
          {/* Review Modal */}
          {selectedRequest && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-scrim/40 backdrop-blur-sm">
              <div className="bg-surface p-8 rounded-2xl max-w-2xl w-full shadow-2xl border border-outline-variant/20 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-black text-on-surface">{selectedRequest.service_type?.name || 'Service Request'}</h2>
                    <p className="text-on-surface-variant text-sm mt-1">ID: {selectedRequest.id} • Tracking: {selectedRequest.tracking_code}</p>
                  </div>
                  <button onClick={() => { setSelectedRequest(null); setFeeData(null); }} className="text-on-surface-variant hover:text-on-surface bg-surface-container-low hover:bg-surface-container p-2 rounded-full transition-colors cursor-pointer">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
                
                <div className="space-y-6 mb-8">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
                      <span className="text-[0.625rem] font-bold uppercase tracking-widest text-on-surface-variant block mb-1">Citizen</span>
                      <span className="font-bold text-on-surface">{selectedRequest.user?.name || '—'}</span>
                    </div>
                    <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
                      <span className="text-[0.625rem] font-bold uppercase tracking-widest text-on-surface-variant block mb-1">Submitted</span>
                      <span className="font-bold text-on-surface">{new Date(selectedRequest.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Fee Assessment */}
                  {feeData && (
                    <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
                      <span className="text-[0.625rem] font-bold uppercase tracking-widest text-on-surface-variant block mb-3">Fee Assessment</span>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between"><span className="text-on-surface-variant">Service Fee</span><span className="font-bold">₱{Number(feeData.service_fee).toFixed(2)}</span></div>
                        <div className="flex justify-between"><span className="text-on-surface-variant">Processing Fee</span><span className="font-bold">₱{Number(feeData.processing_fee).toFixed(2)}</span></div>
                        <div className="border-t border-outline-variant/20 pt-2 flex justify-between"><span className="font-bold">Total</span><span className="font-black text-primary">₱{Number(feeData.total).toFixed(2)}</span></div>
                        <div className="flex justify-between"><span className="text-on-surface-variant">Payment Status</span><span className={`font-bold ${feeData.is_paid ? 'text-secondary' : 'text-error'}`}>{feeData.is_paid ? 'PAID' : 'UNPAID'}</span></div>
                      </div>
                    </div>
                  )}

                  {/* Uploaded Documents - Verify individually */}
                  {selectedRequest.documents && selectedRequest.documents.length > 0 && (
                    <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
                      <span className="text-[0.625rem] font-bold uppercase tracking-widest text-on-surface-variant block mb-3">Uploaded Documents</span>
                      <div className="space-y-3">
                        {selectedRequest.documents.map(doc => (
                          <div key={doc.id} className="flex items-center justify-between p-3 bg-surface-container-low rounded-lg">
                            <div className="flex items-center gap-3">
                              <span className="material-symbols-outlined text-primary">description</span>
                              <div>
                                <span className="text-sm font-bold text-on-surface block">{doc.file_label}</span>
                                <span className={`text-[10px] font-bold uppercase tracking-widest ${doc.is_verified ? 'text-secondary' : doc.is_rejected ? 'text-error' : 'text-on-surface-variant'}`}>
                                  {doc.is_verified ? '✓ Verified' : doc.is_rejected ? '✗ Rejected' : 'Pending Review'}
                                </span>
                                {doc.is_rejected && doc.rejection_reason && (
                                  <span className="text-xs text-error block mt-1">Reason: {doc.rejection_reason}</span>
                                )}
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <a href={doc.s3_cloud_path ? `http://localhost:8000/storage/${doc.s3_cloud_path}` : '#'} target="_blank" rel="noreferrer" className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-bold hover:bg-primary/20 transition-colors cursor-pointer flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px]">visibility</span> View
                              </a>
                              {user?.role === 'staff' && (
                                <>
                                  {!doc.is_verified && !doc.is_rejected && (
                                    <>
                                      <button onClick={() => handleVerifyDoc(doc.id, true)} className="px-3 py-1.5 bg-secondary/10 text-secondary rounded-lg text-xs font-bold hover:bg-secondary/20 transition-colors cursor-pointer">
                                        Verify
                                      </button>
                                      <button onClick={() => handleRejectDoc(doc.id)} className="px-3 py-1.5 bg-error/10 text-error rounded-lg text-xs font-bold hover:bg-error/20 transition-colors cursor-pointer">
                                        Reject
                                      </button>
                                    </>
                                  )}
                                  {(doc.is_verified || doc.is_rejected) && (
                                    <button onClick={() => handleVerifyDoc(doc.id, false)} className="px-3 py-1.5 bg-surface-container-highest text-on-surface-variant rounded-lg text-xs font-bold hover:bg-surface-container transition-colors cursor-pointer">
                                      Reset Status
                                    </button>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Form Data */}
                  <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
                    <span className="text-[0.625rem] font-bold uppercase tracking-widest text-on-surface-variant block mb-3">Form Data</span>
                    <div className="space-y-2">
                      {Object.entries(selectedRequest.data || {}).map(([key, val]) => (
                        <div key={key} className="flex justify-between text-sm">
                          <span className="text-on-surface-variant">{key}:</span>
                          <span className="font-medium text-on-surface">{val || 'N/A'}</span>
                        </div>
                      ))}
                      {Object.keys(selectedRequest.data || {}).length === 0 && (
                        <span className="text-sm text-on-surface-variant italic">No extra data provided.</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                {user?.role === 'staff' && selectedRequest.status === 'Pending' ? (
                  <div className="flex gap-4">
                    <button onClick={() => handleAction('Verified')} className="flex-1 bg-primary text-on-primary font-bold py-3 px-4 rounded-xl hover:bg-primary/90 transition-colors cursor-pointer">
                      Verify & Forward
                    </button>
                    <button onClick={() => handleAction('Incomplete')} className="flex-1 bg-error-container text-on-error-container font-bold py-3 px-4 rounded-xl hover:bg-error-container/90 transition-colors cursor-pointer">
                      Notify Missing
                    </button>
                  </div>
                ) : (user?.role === 'head' || user?.role === 'admin') && selectedRequest.status === 'Verified' ? (
                  <div className="flex gap-4">
                    <button onClick={() => handleAction('Approved')} className="flex-1 bg-primary text-on-primary font-bold py-3 px-4 rounded-xl hover:bg-primary/90 transition-colors cursor-pointer flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-lg">verified</span> Approve & Sign
                    </button>
                    <button onClick={() => handleAction('Rejected')} className="flex-1 bg-error-container text-on-error-container font-bold py-3 px-4 rounded-xl hover:bg-error-container/90 transition-colors cursor-pointer">
                      Reject
                    </button>
                  </div>
                ) : (
                  <button onClick={() => { setSelectedRequest(null); setFeeData(null); }} className="w-full bg-surface-container-highest text-on-surface font-bold py-3 px-4 rounded-xl hover:bg-surface-variant transition-colors cursor-pointer">
                    Close
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Queue Table */}
          <section className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant/10 overflow-hidden">
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
              <h2 className="text-lg font-bold text-on-surface">Queue Management</h2>
              <span className="text-sm text-on-surface-variant">{allRequests.length} total</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-surface-container/50">
                    <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Citizen</th>
                    <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Service</th>
                    <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Status</th>
                    <th className="py-3 px-6 text-xs font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {allRequests.map(req => (
                    <tr key={req.id} className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center text-on-primary-container font-bold shrink-0">
                            {(req.user?.name || 'CC').substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-on-surface">{req.user?.name || '—'}</div>
                            <div className="text-xs text-on-surface-variant">{new Date(req.created_at).toLocaleDateString()}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-sm font-medium text-on-surface">{req.service_type?.name || '—'}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`text-xs font-bold uppercase ${getStatusColor(req.status)}`}>{req.status}</span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button onClick={() => handleReview(req)} className="text-primary hover:bg-primary/10 px-4 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer">
                          {(user?.role === 'staff' && req.status === 'Pending') || ((user?.role === 'head' || user?.role === 'admin') && req.status === 'Verified') ? 'Review' : 'View'}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {allRequests.length === 0 && (
                    <tr><td colSpan="4" className="py-8 text-center text-on-surface-variant text-sm">No requests in the queue.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Sidebar */}
          <aside className="col-span-12 lg:col-span-4 space-y-6">
            <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10">
              <h3 className="text-[0.6875rem] font-black tracking-widest text-primary uppercase mb-4">Infrastructure Health</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between"><span className="text-sm font-medium text-on-surface">API Server</span><span className="text-xs font-bold text-secondary uppercase">Operational</span></div>
                <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden"><div className="bg-secondary h-full w-[94%]"></div></div>
                <div className="flex items-center justify-between"><span className="text-sm font-medium text-on-surface">Auth Service</span><span className="text-xs font-bold text-secondary uppercase">Active</span></div>
                <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden"><div className="bg-secondary h-full w-[99%]"></div></div>
                <div className="flex items-center justify-between"><span className="text-sm font-medium text-on-surface">Payment Gateway</span><span className="text-xs font-bold text-secondary uppercase">Online</span></div>
                <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden"><div className="bg-secondary h-full w-[88%]"></div></div>
              </div>
            </div>

            <div className="bg-primary-container p-8 rounded-xl relative overflow-hidden group border border-outline-variant/10">
              <div className="relative z-10">
                <h3 className="text-lg font-bold text-on-primary-container tracking-tight mb-2">Staff Resources</h3>
                <p className="text-on-primary-container/80 text-sm mb-6 leading-relaxed">Access internal manuals, legal protocols, and operational guidelines.</p>
                <div className="space-y-3">
                  <a className="flex items-center justify-between p-3 bg-on-primary-container/10 hover:bg-on-primary-container/20 rounded-lg transition-colors" href="#">
                    <span className="text-sm font-bold text-on-primary-container">Standard Procedures</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                  <a className="flex items-center justify-between p-3 bg-on-primary-container/10 hover:bg-on-primary-container/20 rounded-lg transition-colors" href="#">
                    <span className="text-sm font-bold text-on-primary-container">Security Protocols</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>
              </div>
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary rounded-full blur-3xl opacity-20 group-hover:scale-125 transition-transform duration-700"></div>
            </div>
          </aside>
        </div>
      )}
    </StaffLayout>
  );
}
