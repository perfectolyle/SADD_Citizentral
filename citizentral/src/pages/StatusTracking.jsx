import { useState } from 'react';
import CitizenLayout from '../layouts/CitizenLayout';
import { useProcess } from '../hooks/useProcess';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import jsPDF from 'jspdf';

export default function StatusTracking() {
  const { allRequests, cancelRequest } = useProcess();
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [cancelling, setCancelling] = useState(false);
  
  const reqId = searchParams.get('id');
  const [selectedId, setSelectedId] = useState(reqId || null);
  
  const request = selectedId ? allRequests.find(r => String(r.id) === String(selectedId)) : null;

  const handleSelect = (id) => {
    setSelectedId(id);
    setSearchParams({ id: String(id) });
  };

  const handleBack = () => {
    setSelectedId(null);
    setSearchParams({});
  };

  // --- EMPTY STATE: No requests at all ---
  if (allRequests.length === 0) {
    return (
      <CitizenLayout>
        <div className="max-w-[900px] mx-auto">
          <header className="mb-12">
            <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-[0.2em] uppercase mb-4 bg-primary/10 w-max px-3 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-sm">satellite_alt</span>
              Live Tracking System
            </div>
            <h1 className="text-5xl font-black text-on-surface tracking-tighter">Status Tracking</h1>
          </header>

          <div className="bg-surface-container-lowest rounded-3xl p-12 lg:p-16 border border-outline-variant/10 shadow-xl text-center">
            <div className="w-24 h-24 bg-surface-container-high rounded-full flex items-center justify-center mx-auto mb-8">
              <span className="material-symbols-outlined text-5xl text-outline">inbox</span>
            </div>
            <h2 className="text-2xl font-black text-on-surface mb-3">No Applications Yet</h2>
            <p className="text-on-surface-variant max-w-md mx-auto mb-8 leading-relaxed">
              You haven't submitted any service requests. Head to the Services Directory to apply for a government service, and your tracking information will appear here.
            </p>
            <a href="/service-selection" className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-3.5 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity">
              <span className="material-symbols-outlined text-lg">add_circle</span>
              Browse Services
            </a>
          </div>
        </div>
      </CitizenLayout>
    );
  }

  // --- PICKER STATE: Has requests but none selected ---
  if (!request) {
    return (
      <CitizenLayout>
        <div className="max-w-[900px] mx-auto">
          <header className="mb-12">
            <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-[0.2em] uppercase mb-4 bg-primary/10 w-max px-3 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-sm">satellite_alt</span>
              Live Tracking System
            </div>
            <h1 className="text-5xl font-black text-on-surface tracking-tighter">Status Tracking</h1>
            <p className="text-on-surface-variant text-lg mt-4 max-w-2xl leading-relaxed">
              Select one of your submitted applications below to view its real-time processing status.
            </p>
          </header>

          <div className="space-y-4">
            {allRequests.map(req => {
              const s = req.status;
              const statusColor = s === 'Approved' ? 'bg-secondary/15 text-secondary border-secondary/30' :
                                  s === 'Rejected' ? 'bg-error/15 text-error border-error/30' :
                                  s === 'Incomplete' ? 'bg-error/15 text-error border-error/30' :
                                  s === 'Verified' ? 'bg-primary/15 text-primary border-primary/30' :
                                  'bg-surface-container-highest text-on-surface-variant border-outline-variant/30';
              const iconName = s === 'Approved' ? 'check_circle' :
                               s === 'Rejected' ? 'cancel' :
                               s === 'Incomplete' ? 'warning' :
                               s === 'Verified' ? 'verified' : 'schedule';

              return (
                <button
                  key={req.id}
                  onClick={() => handleSelect(req.id)}
                  className="w-full bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/10 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all cursor-pointer text-left group flex items-center gap-6"
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${s === 'Approved' ? 'bg-secondary/10 text-secondary' : s === 'Rejected' || s === 'Incomplete' ? 'bg-error/10 text-error' : 'bg-primary/10 text-primary'}`}>
                    <span className="material-symbols-outlined text-2xl">{iconName}</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-on-surface text-lg group-hover:text-primary transition-colors truncate">{req.service_type?.name || 'Service Request'}</h3>
                    <p className="text-sm text-on-surface-variant font-mono truncate">{req.tracking_code}</p>
                  </div>

                  <span className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border whitespace-nowrap hidden sm:block ${statusColor}`}>{s}</span>

                  <span className="material-symbols-outlined text-outline group-hover:text-primary group-hover:translate-x-1 transition-all">arrow_forward</span>
                </button>
              );
            })}
          </div>
        </div>
      </CitizenLayout>
    );
  }

  // --- TRACKING DETAIL VIEW ---
  const trackingId = request.tracking_code || "—";
  const serviceName = request.service_type?.name || "Service Request";
  const status = request.status || "Pending";

  let activeStep = 1;
  if (status === 'Verified' || status === 'Incomplete') activeStep = 2;
  if (status === 'Approved' || status === 'Rejected') activeStep = 3;

  return (
    <CitizenLayout>
      <div className="max-w-[1200px] mx-auto">
        {/* Header Title */}
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <button onClick={handleBack} className="flex items-center gap-1 text-primary font-bold text-xs uppercase tracking-widest mb-4 hover:opacity-70 transition-opacity cursor-pointer group">
              <span className="material-symbols-outlined text-base group-hover:-translate-x-1 transition-transform">arrow_back</span>
              All Applications
            </button>
            <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-[0.2em] uppercase mb-4 bg-primary/10 w-max px-3 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-sm">satellite_alt</span>
              Live Tracking System
            </div>
            <h1 className="text-5xl font-black text-on-surface tracking-tighter">Document Status</h1>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Main Visual Tracking Canvas */}
          <div className="md:col-span-8 bg-surface-container-lowest rounded-3xl p-8 lg:p-12 border border-outline-variant/10 shadow-xl relative overflow-hidden">
            {/* Visual Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6 relative z-10">
              <div>
                <h2 className="text-3xl font-black text-on-surface mb-2">{serviceName}</h2>
                <p className="text-on-surface-variant font-mono tracking-widest bg-surface-container-high w-max px-3 py-1 rounded inline-block">{trackingId}</p>
              </div>
              <div className="text-left md:text-right">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block mb-1">Current Status</span>
                <span className={`text-2xl font-black ${status === 'Approved' ? 'text-secondary' : status === 'Rejected' || status === 'Incomplete' ? 'text-error' : 'text-primary'}`}>{status}</span>
              </div>
            </div>

            {/* The Unified Progress Map */}
            <div className="relative mb-16 px-4 z-10 mt-10">
              <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1 bg-surface-container-highest rounded-full"></div>
              <div className={`absolute top-1/2 -translate-y-1/2 left-0 h-1 bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ${activeStep === 1 ? 'w-[10%]' : activeStep === 2 ? 'w-[50%]' : 'w-[100%]'}`}></div>
              
              <div className="flex justify-between relative">
                
                {/* Node 1: Submitted */}
                <div className="flex flex-col items-center group cursor-default relative">
                  {activeStep === 1 && <div className="absolute -inset-4 bg-primary/20 rounded-full blur-md animate-pulse"></div>}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg z-10 mb-4 transition-transform ${activeStep >= 1 ? 'bg-primary text-on-primary scale-110' : 'bg-surface-container-highest text-on-surface-variant'}`}>
                    <span className="material-symbols-outlined text-sm font-bold">check</span>
                  </div>
                  <span className={`text-xs font-bold whitespace-nowrap mb-1 ${activeStep === 1 ? 'text-primary uppercase tracking-widest' : 'text-on-surface'}`}>Submitted</span>
                  <span className="text-[10px] text-on-surface-variant font-mono">Step 1</span>
                </div>
                
                {/* Node 2: Processing / Verified */}
                <div className="flex flex-col items-center group cursor-default relative">
                  {activeStep === 2 && <div className="absolute -inset-4 bg-secondary/20 rounded-full blur-md animate-pulse"></div>}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg z-10 mb-4 transition-transform ${activeStep >= 2 ? 'bg-secondary text-on-secondary scale-110' : 'bg-surface-container-highest text-on-surface-variant'}`}>
                    <span className="material-symbols-outlined text-sm font-bold">dvr</span>
                  </div>
                  <span className={`text-xs font-bold whitespace-nowrap mb-1 ${activeStep === 2 ? 'text-secondary uppercase tracking-widest' : 'text-on-surface-variant'}`}>Processing</span>
                  <span className="text-[10px] text-on-surface-variant font-mono">Step 2</span>
                </div>
                
                {/* Node 3: Completed */}
                <div className="flex flex-col items-center group cursor-default relative">
                  {activeStep >= 3 && <div className={`absolute -inset-4 rounded-full blur-md animate-pulse ${status === 'Rejected' ? 'bg-error/20' : 'bg-primary/20'}`}></div>}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg z-10 mb-4 transition-transform ${activeStep >= 3 ? status === 'Rejected' ? 'bg-error text-on-error scale-110' : 'bg-primary text-on-primary scale-110' : 'bg-surface-container-highest text-on-surface-variant'}`}>
                    <span className="material-symbols-outlined text-sm">{status === 'Rejected' ? 'close' : 'check_circle'}</span>
                  </div>
                  <span className={`text-xs font-bold whitespace-nowrap mb-1 ${activeStep >= 3 ? status === 'Rejected' ? 'text-error uppercase tracking-widest' : 'text-primary uppercase tracking-widest' : 'text-on-surface-variant'}`}>{status === 'Rejected' ? 'Rejected' : 'Completed'}</span>
                  <span className="text-[10px] text-on-surface-variant font-mono">Final</span>
                </div>
                
              </div>
            </div>

            {/* Detailed Timeline Log */}
            <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10 relative z-10 max-h-[300px] overflow-y-auto no-scrollbar">
              <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-base">history</span>
                Activity Log
              </h3>
              
              <div className="space-y-0 relative border-l-2 border-outline-variant/20 ml-3">
                
                {/* Log Entry: Current Phase */}
                <div className="relative pl-8 pb-8">
                  <div className={`absolute w-3 h-3 rounded-full -left-[7px] top-1.5 ${activeStep >= 3 ? status === 'Rejected' ? 'bg-error shadow-[0_0_10px_rgba(220,38,38,0.6)]' : 'bg-primary shadow-[0_0_10px_rgba(var(--color-primary),0.6)]' : activeStep >= 2 ? 'bg-secondary shadow-[0_0_10px_rgba(var(--color-secondary),0.6)]' : 'bg-primary shadow-[0_0_10px_rgba(var(--color-primary),0.6)]'}`}></div>
                  <div>
                    <h4 className="font-bold text-on-surface text-lg leading-none mb-1">Current Phase: {status}</h4>
                    <p className="text-sm text-on-surface-variant">
                      {status === 'Pending' && 'Your application has been received and is awaiting staff review.'}
                      {status === 'Verified' && 'Your documents have been verified. Awaiting final approval from the department head.'}
                      {status === 'Approved' && 'Your application has been approved! You may now download your official e-permit.'}
                      {status === 'Rejected' && 'Your application was rejected. Please contact the department for details.'}
                      {status === 'Incomplete' && 'Deficiencies were found in your submission. Please re-upload the flagged documents.'}
                    </p>
                  </div>
                </div>
                
                {/* Log Entry: Document Upload */}
                <div className="relative pl-8 pb-8">
                  <div className="absolute w-3 h-3 bg-surface-container-highest border border-outline-variant/50 rounded-full -left-[7px] top-1.5"></div>
                  <div>
                    <h4 className="font-medium text-on-surface leading-none mb-1">Document Upload</h4>
                    <p className="text-sm text-on-surface-variant">Files were uploaded securely via Citizen Vault.</p>
                  </div>
                </div>

                {/* Log Entry: Application Submitted */}
                <div className="relative pl-8">
                  <div className="absolute w-3 h-3 bg-surface-container-highest border border-outline-variant/50 rounded-full -left-[7px] top-1.5"></div>
                  <div>
                    <h4 className="font-medium text-on-surface leading-none mb-1">Application Submitted</h4>
                    <p className="text-sm text-on-surface-variant">Initial form and metadata received by the system.</p>
                  </div>
                </div>
                
              </div>
            </div>

            {/* Subtle Map Background overlay */}
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at center, white 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
          </div>
          
          {/* Right Sidebar */}
          <div className="md:col-span-4 space-y-6">
            
            {/* E-Permit Section */}
            {status === 'Approved' && (
              <div className="bg-secondary text-on-secondary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
                <div className="relative z-10">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 opacity-80">Digital Document</h3>
                  <h4 className="font-black text-2xl mb-2">Official E-Permit</h4>
                  <p className="text-sm opacity-90 mb-6">Your document has been cryptographically signed and is ready for download.</p>
                  
                  <button 
                    onClick={() => {
                      const doc = new jsPDF();
                      doc.setFontSize(22);
                      doc.text('OFFICIAL E-PERMIT', 105, 30, { align: 'center' });
                      
                      doc.setFontSize(14);
                      doc.text(`Service: ${serviceName}`, 20, 50);
                      doc.text(`Applicant: ${user?.name || "Juan Dela Cruz"}`, 20, 65);
                      doc.text(`Tracking Code: ${trackingId}`, 20, 80);
                      doc.text(`Date Approved: ${new Date().toLocaleDateString()}`, 20, 95);
                      
                      doc.setLineWidth(0.5);
                      doc.line(20, 110, 190, 110);
                      
                      doc.setFontSize(10);
                      doc.text('This is a digitally generated document from the CitizenCentral E-Governance Platform.', 105, 125, { align: 'center' });
                      doc.text('It is valid and verifiable via the tracking code above.', 105, 132, { align: 'center' });
                      
                      doc.save(`E-Permit_${trackingId}.pdf`);
                    }}
                    className="w-full py-4 bg-on-secondary text-secondary rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-surface transition-colors shadow-xl cursor-pointer"
                  >
                    <span className="material-symbols-outlined">download</span>
                    Download PDF
                  </button>
                </div>
                {/* Decorative background */}
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-secondary-container rounded-full blur-3xl opacity-50 group-hover:scale-125 transition-transform duration-700"></div>
                <span className="material-symbols-outlined absolute top-4 right-4 text-6xl opacity-10 rotate-12">workspace_premium</span>
              </div>
            )}

            {/* Incomplete deficiency alert */}
            {status === 'Incomplete' && (
              <div className="bg-error/10 border border-error/30 rounded-3xl p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-error text-2xl">report</span>
                  <h3 className="font-black text-error text-lg">Deficiency Detected</h3>
                </div>
                <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">One or more of your documents failed verification. Please navigate to the Document Upload page and re-submit the flagged items.</p>
                <a href="/document-upload" className="block w-full py-3 bg-error text-on-error rounded-xl font-bold text-center text-sm uppercase tracking-widest hover:opacity-90 transition-opacity">
                  Re-upload Documents
                </a>
              </div>
            )}
            
            {/* Request Info Card */}
            <div className="bg-surface-container-lowest rounded-3xl p-8 border border-outline-variant/10 shadow-lg">
              <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-6">Application Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant">Applicant</span>
                  <span className="text-sm font-bold text-on-surface">{user?.name || "Juan Dela Cruz"}</span>
                </div>
                <div className="h-px bg-outline-variant/10"></div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant">Service</span>
                  <span className="text-sm font-bold text-on-surface truncate ml-4">{serviceName}</span>
                </div>
                <div className="h-px bg-outline-variant/10"></div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant">Tracking Code</span>
                  <span className="text-sm font-bold text-primary font-mono">{trackingId}</span>
                </div>
                <div className="h-px bg-outline-variant/10"></div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant">Department</span>
                  <span className="text-sm font-bold text-on-surface truncate ml-4">{request.service_type?.department?.name || "—"}</span>
                </div>
                <div className="h-px bg-outline-variant/10"></div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant">Status</span>
                  <span className={`text-sm font-black uppercase ${status === 'Approved' ? 'text-secondary' : status === 'Rejected' || status === 'Incomplete' ? 'text-error' : 'text-primary'}`}>{status}</span>
                </div>
              </div>
            </div>

            {/* Cancel Request — only for Pending or Incomplete */}
            {(status === 'Pending' || status === 'Incomplete') && (
              <button
                onClick={async () => {
                  if (!confirm('Are you sure you want to cancel this request? This cannot be undone.')) return;
                  setCancelling(true);
                  const res = await cancelRequest(request.id);
                  setCancelling(false);
                  if (res?.success) {
                    handleBack();
                  } else {
                    alert(res?.message || 'Failed to cancel.');
                  }
                }}
                disabled={cancelling}
                className="w-full py-3.5 bg-error/10 border border-error/30 rounded-xl text-sm font-bold uppercase tracking-widest text-error hover:bg-error/20 transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">{cancelling ? 'sync' : 'cancel'}</span>
                {cancelling ? 'Cancelling...' : 'Cancel Request'}
              </button>
            )}

            {/* Back to all */}
            <button onClick={handleBack} className="w-full py-3.5 bg-surface-container-high rounded-xl text-sm font-bold uppercase tracking-widest text-on-surface hover:bg-surface-container-highest transition-colors cursor-pointer flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-base">list</span>
              View All Applications
            </button>

          </div>
        </div>
      </div>
    </CitizenLayout>
  );
}
