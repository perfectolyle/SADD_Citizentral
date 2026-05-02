import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProcess } from '../hooks/useProcess';
import CitizenLayout from '../layouts/CitizenLayout';

export default function DocumentUpload() {
  const navigate = useNavigate();
  const { activeRequest, advanceStep, uploadDocument } = useProcess();
  
  // Local state to simulate files being uploaded/pending
  const [docs, setDocs] = useState({
    philId: 'pending',
    psaBirth: 'pending',
    leaseContract: 'pending'
  });

  const handleUpload = async (e, docKey, label) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!activeRequest?.id) {
      alert("No active request found.");
      return;
    }

    setDocs(prev => ({ ...prev, [docKey]: 'uploading' }));
    
    const res = await uploadDocument(activeRequest.id, file, label);
    if (res && res.success) {
      setDocs(prev => ({ ...prev, [docKey]: 'uploaded' }));
    } else {
      alert("Upload failed. Please try again.");
      setDocs(prev => ({ ...prev, [docKey]: 'rejected' }));
    }
  };

  const allVerified = docs.philId === 'uploaded' && docs.psaBirth === 'uploaded' && docs.leaseContract === 'uploaded';

  const handleContinue = () => {
    if (allVerified) {
      advanceStep();
      navigate('/payment');
    } else {
      alert("Please upload all required and corrected documents before proceeding.");
    }
  };

  const reqId = activeRequest?.id || "#2024-8891";

  // Compute stats
  const totalItems = 3;
  const verifiedItems = Object.values(docs).filter(v => v === 'uploaded').length;
  const circleDasharray = `${(verifiedItems / totalItems) * 100}, 100`;

  return (
    <CitizenLayout>
      <div className="max-w-[1440px] mx-auto">
        {/* Header Section */}
        <header className="mb-12">
          <div className="flex items-baseline gap-4 mb-2">
            <span className="text-secondary font-bold text-xs uppercase tracking-[0.2em]">Application {reqId}</span>
          </div>
          <h1 className="text-5xl font-black text-primary tracking-tighter">Document Submission</h1>
          <p className="text-on-surface-variant max-w-2xl text-lg mt-4 leading-relaxed">
            Please upload the required architectural and identification documents to proceed with your application.
          </p>
        </header>

        {/* Multi-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Left Column: Document List & Drag-and-Drop */}
          <div className="md:col-span-8 space-y-12">
            
            {/* Drag and Drop Zone */}
            <section className="bg-surface-container rounded-2xl p-12 text-center group cursor-pointer hover:bg-surface-container-high transition-all border-2 border-dashed border-outline-variant/30 hover:border-primary/30 relative overflow-hidden">
              <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" onChange={(e) => handleUpload(e, 'psaBirth', 'PSA Birth Certificate')} />
              <div className="flex flex-col items-center relative z-0">
                <div className="w-20 h-20 bg-surface-container-highest rounded-full flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform shadow-sm">
                  <span className="material-symbols-outlined text-4xl">cloud_upload</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-primary mb-2">Drag and drop files here</h3>
                <p className="text-on-surface-variant mb-8">Supported formats: PDF, JPG, PNG (Max 10MB per file)</p>
                <div className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold text-sm tracking-wide shadow-md group-hover:shadow-lg transition-shadow">
                  Browse Local Files
                </div>
              </div>
            </section>

            {/* Document Requirements List */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-primary">Required Documents</h2>
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest bg-surface-container-high px-3 py-1 rounded-full">{totalItems} Items Total</span>
              </div>
              
              <div className="space-y-6">
                
                {/* Document Item Template: PhilID */}
                <div className={`border p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between group hover:shadow-md transition-all gap-4 
                  ${docs.philId === 'uploaded' ? 'bg-surface-container-low border-outline-variant/30 hover:border-primary/20' : 
                   docs.philId === 'pending'   ? 'bg-surface-container-low border-outline-variant/30 hover:border-primary/20' : 
                                                 'bg-surface-container-low border-error/50 hover:border-error/80'}`}>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 w-full">
                    <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center flex-shrink-0 
                      ${docs.philId === 'uploaded' ? 'bg-secondary/10 text-secondary' : 
                       docs.philId === 'pending'   ? 'bg-surface-container-highest text-primary' : 
                                                     'bg-error-container/20 text-error'}`}>
                      <span className="material-symbols-outlined text-2xl md:text-3xl">{docs.philId === 'uploaded' ? 'verified' : docs.philId === 'pending' ? 'description' : 'warning'}</span>
                    </div>
                    <div className="overflow-hidden w-full">
                      <h4 className="text-lg font-bold text-on-surface mb-1">National ID (PhilID)</h4>
                      {docs.philId === 'uploaded' ? 
                        <p className="text-sm text-on-surface-variant flex items-center gap-2 truncate">
                          <span className="material-symbols-outlined text-base">attachment</span>
                          philid_back_front_scan.pdf • 1.2MB
                        </p> : 
                        <p className={`text-sm ${docs.philId === 'rejected' ? 'text-error font-medium' : 'text-on-surface-variant'}`}>{docs.philId === 'rejected' ? 'File was blurry. Please re-upload clear scan.' : 'Original digital copy or scanned physical copy'}</p>
                      }
                    </div>
                  </div>
                  <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end mt-2 md:mt-0">
                    {docs.philId === 'uploaded' ? (
                      <>
                        <span className="bg-secondary/10 text-secondary text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-secondary/20 whitespace-nowrap">Uploaded</span>
                        <button onClick={() => setDocs({...docs, philId: 'pending'})} className="p-2 text-outline hover:text-error hover:bg-error-container/20 rounded-full transition-all cursor-pointer"><span className="material-symbols-outlined">delete</span></button>
                      </>
                    ) : docs.philId === 'pending' || docs.philId === 'uploading' ? (
                      <>
                        <span className="bg-surface-container-highest text-on-surface-variant text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">{docs.philId === 'uploading' ? 'Uploading...' : 'Pending'}</span>
                        <label className="text-primary hover:text-primary-fixed-dim font-bold text-sm underline-offset-4 hover:underline transition-all cursor-pointer whitespace-nowrap">
                          Upload Now
                          <input type="file" className="hidden" onChange={(e) => handleUpload(e, 'philId', 'National ID (PhilID)')} />
                        </label>
                      </>
                    ) : (
                      <>
                        <span className="bg-error-container/30 text-error text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">Rejected</span>
                        <label className="bg-primary text-on-primary px-5 py-2 rounded-lg font-bold text-xs uppercase tracking-wider shadow-sm hover:opacity-90 transition-opacity cursor-pointer">
                          Re-upload
                          <input type="file" className="hidden" onChange={(e) => handleUpload(e, 'philId', 'National ID (PhilID)')} />
                        </label>
                      </>
                    )}
                  </div>
                </div>

                {/* Document Item Template: PSA Birth */}
                <div className={`border p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between group hover:shadow-md transition-all gap-4 
                  ${docs.psaBirth === 'uploaded' ? 'bg-surface-container-low border-outline-variant/30 hover:border-primary/20' : 
                   docs.psaBirth === 'pending'   ? 'bg-surface-container-low border-outline-variant/30 hover:border-primary/20' : 
                                                 'bg-surface-container-low border-error/50 hover:border-error/80'}`}>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 w-full">
                    <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center flex-shrink-0 
                      ${docs.psaBirth === 'uploaded' ? 'bg-secondary/10 text-secondary' : 
                       docs.psaBirth === 'pending'   ? 'bg-surface-container-highest text-primary' : 
                                                     'bg-error-container/20 text-error'}`}>
                      <span className="material-symbols-outlined text-2xl md:text-3xl">{docs.psaBirth === 'uploaded' ? 'verified' : docs.psaBirth === 'pending' ? 'description' : 'warning'}</span>
                    </div>
                    <div className="overflow-hidden w-full">
                      <h4 className="text-lg font-bold text-on-surface mb-1">PSA Birth Certificate</h4>
                      {docs.psaBirth === 'uploaded' ? 
                        <p className="text-sm text-on-surface-variant flex items-center gap-2 truncate">
                          <span className="material-symbols-outlined text-base">attachment</span>
                          psa_birth_original_verified.jpg • 2.4MB
                        </p> : 
                        <p className={`text-sm ${docs.psaBirth === 'rejected' ? 'text-error font-medium' : 'text-on-surface-variant'}`}>{docs.psaBirth === 'rejected' ? 'File was blurry. Please re-upload clear scan.' : 'Original digital copy or scanned physical copy'}</p>
                      }
                    </div>
                  </div>
                  <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end mt-2 md:mt-0">
                    {docs.psaBirth === 'uploaded' ? (
                      <>
                        <span className="bg-secondary/10 text-secondary text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-secondary/20 whitespace-nowrap">Uploaded</span>
                        <button onClick={() => setDocs({...docs, psaBirth: 'pending'})} className="p-2 text-outline hover:text-error hover:bg-error-container/20 rounded-full transition-all cursor-pointer"><span className="material-symbols-outlined">delete</span></button>
                      </>
                    ) : docs.psaBirth === 'pending' || docs.psaBirth === 'uploading' ? (
                      <>
                        <span className="bg-surface-container-highest text-on-surface-variant text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">{docs.psaBirth === 'uploading' ? 'Uploading...' : 'Pending'}</span>
                        <label className="text-primary hover:text-primary-fixed-dim font-bold text-sm underline-offset-4 hover:underline transition-all cursor-pointer whitespace-nowrap">
                          Upload Now
                          <input type="file" className="hidden" onChange={(e) => handleUpload(e, 'psaBirth', 'PSA Birth Certificate')} />
                        </label>
                      </>
                    ) : (
                      <>
                        <span className="bg-error-container/30 text-error text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">Rejected</span>
                        <label className="bg-primary text-on-primary px-5 py-2 rounded-lg font-bold text-xs uppercase tracking-wider shadow-sm hover:opacity-90 transition-opacity cursor-pointer">
                          Re-upload
                          <input type="file" className="hidden" onChange={(e) => handleUpload(e, 'psaBirth', 'PSA Birth Certificate')} />
                        </label>
                      </>
                    )}
                  </div>
                </div>

                {/* Document Item Template: Lease Contract */}
                <div className={`border p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between group hover:shadow-md transition-all gap-4 
                  ${docs.leaseContract === 'uploaded' ? 'bg-surface-container-low border-outline-variant/30 hover:border-primary/20' : 
                   docs.leaseContract === 'pending'   ? 'bg-surface-container-low border-outline-variant/30 hover:border-primary/20' : 
                                                 'bg-surface-container-low border-error/50 hover:border-error/80'}`}>
                  {docs.leaseContract === 'rejected' && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-error rounded-l-2xl"></div>}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 w-full">
                    <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center flex-shrink-0 
                      ${docs.leaseContract === 'uploaded' ? 'bg-secondary/10 text-secondary' : 
                       docs.leaseContract === 'pending'   ? 'bg-surface-container-highest text-primary' : 
                                                     'bg-error-container/20 text-error'}`}>
                      <span className="material-symbols-outlined text-2xl md:text-3xl">{docs.leaseContract === 'uploaded' ? 'verified' : docs.leaseContract === 'pending' ? 'apartment' : 'warning'}</span>
                    </div>
                    <div className="overflow-hidden w-full">
                      <h4 className="text-lg font-bold text-on-surface mb-1">Lease Contract / Proof of Residence</h4>
                      {docs.leaseContract === 'uploaded' ? 
                        <p className="text-sm text-on-surface-variant flex items-center gap-2 truncate">
                          <span className="material-symbols-outlined text-base">attachment</span>
                          proof_of_billing.pdf • 0.8MB
                        </p> : 
                        <p className={`text-sm ${docs.leaseContract === 'rejected' ? 'text-error font-medium' : 'text-on-surface-variant'}`}>{docs.leaseContract === 'rejected' ? 'File was blurry. Please re-upload clear scan.' : 'Required for commercial permits'}</p>
                      }
                    </div>
                  </div>
                  <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end mt-2 md:mt-0">
                    {docs.leaseContract === 'uploaded' ? (
                      <>
                        <span className="bg-secondary/10 text-secondary text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-secondary/20 whitespace-nowrap">Uploaded</span>
                        <button onClick={() => setDocs({...docs, leaseContract: 'pending'})} className="p-2 text-outline hover:text-error hover:bg-error-container/20 rounded-full transition-all cursor-pointer"><span className="material-symbols-outlined">delete</span></button>
                      </>
                    ) : docs.leaseContract === 'pending' || docs.leaseContract === 'uploading' ? (
                      <>
                        <span className="bg-surface-container-highest text-on-surface-variant text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">{docs.leaseContract === 'uploading' ? 'Uploading...' : 'Pending'}</span>
                        <label className="text-primary hover:text-primary-fixed-dim font-bold text-sm underline-offset-4 hover:underline transition-all cursor-pointer whitespace-nowrap">
                          Upload Now
                          <input type="file" className="hidden" onChange={(e) => handleUpload(e, 'leaseContract', 'Lease Contract')} />
                        </label>
                      </>
                    ) : (
                      <>
                        <span className="bg-error-container/30 text-error text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">Rejected</span>
                        <label className="bg-primary text-on-primary px-5 py-2 rounded-lg font-bold text-xs uppercase tracking-wider shadow-sm hover:opacity-90 transition-opacity cursor-pointer">
                          Re-upload
                          <input type="file" className="hidden" onChange={(e) => handleUpload(e, 'leaseContract', 'Lease Contract')} />
                        </label>
                      </>
                    )}
                  </div>
                </div>

              </div>
            </section>
            
          </div>

          {/* Right Column: Actions */}
          <div className="md:col-span-4">
            <div className="sticky top-32">
              <div className="bg-surface-container-lowest border border-outline-variant/20 p-8 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold mb-6 text-on-surface">Submission Status</h3>
                
                <div className="flex items-center gap-4 mb-8 relative">
                  <svg className="w-16 h-16 transform -rotate-90 origin-center" viewBox="0 0 36 36">
                    <path className="text-surface-container-highest fill-none" stroke="currentColor" strokeWidth="3" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="text-secondary fill-none transition-all duration-1000 ease-out" strokeDasharray={circleDasharray} stroke="currentColor" strokeWidth="3" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <div>
                    <p className="text-2xl font-black text-on-surface tracking-tighter">{verifiedItems} / {totalItems}</p>
                    <p className="text-sm font-bold tracking-widest uppercase text-on-surface-variant">Validated</p>
                  </div>
                </div>

                <div className="h-px w-full bg-outline-variant/20 mb-8"></div>
                
                <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                  You must upload all required and corrected documents before proceeding to the payment step.
                </p>

                <div className="flex flex-col gap-4">
                  <button 
                    onClick={handleContinue} 
                    className={`w-full py-4 rounded-xl font-bold transition-all shadow-sm group relative overflow-hidden flex items-center justify-center gap-2 cursor-pointer 
                      ${allVerified ? 'bg-primary text-on-primary hover:opacity-90' : 'bg-surface-container-high text-on-surface opacity-50 cursor-not-allowed hover:bg-surface-container-high hover:text-on-surface'}`}
                  >
                    <span className="relative z-10">{allVerified ? 'Proceed to Validation' : 'Upload Documents to Proceed'}</span>
                    {allVerified && <span className="material-symbols-outlined relative z-10 text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>}
                  </button>
                  <button className="w-full py-4 text-on-surface-variant font-bold hover:text-primary transition-colors text-sm cursor-pointer">
                    Save and Return Later
                  </button>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </CitizenLayout>
  );
}
