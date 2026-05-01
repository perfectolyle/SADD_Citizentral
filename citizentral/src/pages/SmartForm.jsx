import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProcess } from '../hooks/useProcess';
import CitizenLayout from '../layouts/CitizenLayout';

export default function SmartForm() {
  const navigate = useNavigate();
  const { activeRequest, updateRequestData, advanceStep } = useProcess();
  
  // Use local state to handle form inputs before saving to context
  const [formData, setFormData] = useState({
    fullName: activeRequest?.data?.fullName || '',
    tin: activeRequest?.data?.tin || '',
    address: activeRequest?.data?.address || '',
    email: activeRequest?.data?.email || '',
    contact: activeRequest?.data?.contact || ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleContinue = () => {
    updateRequestData(formData);
    advanceStep();
    navigate('/document-upload');
  };

  const serviceName = activeRequest?.service || "Service Application";
  const reqId = activeRequest?.id || "#BP-2024-8921";

  return (
    <CitizenLayout>
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary font-medium text-xs tracking-widest uppercase mb-2">
            <span className="material-symbols-outlined text-sm">security</span>
            Secure Application Portal
          </div>
          <h1 className="text-4xl font-extrabold text-on-surface tracking-tighter mb-4">{serviceName}</h1>
          <p className="text-on-surface-variant text-lg max-w-2xl leading-relaxed">
            Complete your registration with our streamlined smart form. Your progress is saved automatically.
          </p>
        </header>

        {/* Horizontal Stepper */}
        <section className="mb-16">
          <div className="flex items-center justify-between px-4 relative">
            <div className="flex flex-col items-center gap-3 relative z-10 w-1/3">
              <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-sm">1</div>
              <span className="text-sm font-bold text-primary text-center">Personal Info</span>
            </div>
            
            <div className="absolute top-5 left-1/6 right-1/2 h-1 bg-primary/30 z-0"></div>
            
            <div className="flex flex-col items-center gap-3 relative z-10 w-1/3">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-bold text-sm">2</div>
              <span className="text-sm font-medium text-on-surface-variant text-center">Documentation</span>
            </div>
            
            <div className="absolute top-5 left-1/2 right-1/6 h-1 bg-surface-container-highest z-0"></div>
            
            <div className="flex flex-col items-center gap-3 relative z-10 w-1/3">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-bold text-sm">3</div>
              <span className="text-sm font-medium text-on-surface-variant text-center">Review</span>
            </div>
          </div>
        </section>

        {/* Form Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Left: Form Fields */}
          <div className="md:col-span-8 space-y-10">
            <div className="bg-surface-container-lowest p-6 md:p-10 rounded-xl shadow-sm border border-outline/10">
              <h2 className="text-2xl font-bold mb-8 text-on-surface">Applicant Identity</h2>
              
              <div className="space-y-8">
                {/* Field Group */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="fullName" className="block text-xs font-bold tracking-widest text-on-surface-variant uppercase">Full Legal Name</label>
                    <input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full bg-surface-container-low border-0 border-b-2 border-outline focus:border-secondary focus:ring-0 transition-all px-0 py-3 text-on-surface font-medium" type="text" placeholder="Juan Dela Cruz" aria-required="true" />
                    <p className="text-[11px] text-secondary flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">check_circle</span>
                      Verified via National ID
                    </p>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="tin" className="block text-xs font-bold tracking-widest text-on-surface-variant uppercase">Tax Identification Number</label>
                    <input id="tin" name="tin" value={formData.tin} onChange={handleChange} className="w-full bg-surface-container-low border-0 border-b-2 border-outline focus:border-secondary focus:ring-0 transition-all px-0 py-3 text-on-surface font-medium" placeholder="000-000-000-000" type="text" aria-required="false" />
                    <p className="text-[11px] text-on-surface-variant/60">Standard 12-digit format</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="address" className="block text-xs font-bold tracking-widest text-on-surface-variant uppercase">Registered Address</label>
                  <input id="address" name="address" value={formData.address} onChange={handleChange} className="w-full bg-surface-container-low border-0 border-b-2 border-outline focus:border-secondary focus:ring-0 transition-all px-0 py-3 text-on-surface font-medium" placeholder="Street, Barangay, City/Municipality" type="text" aria-required="true" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-xs font-bold tracking-widest text-on-surface-variant uppercase">Email Address</label>
                    <input id="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-surface-container-low border-0 border-b-2 border-outline focus:border-secondary focus:ring-0 transition-all px-0 py-3 text-on-surface font-medium" placeholder="email@example.com" type="email" aria-required="true" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact" className="block text-xs font-bold tracking-widest text-on-surface-variant uppercase">Contact Number</label>
                    <input id="contact" name="contact" value={formData.contact} onChange={handleChange} className="w-full bg-surface-container-low border-0 border-b-2 border-outline focus:border-secondary focus:ring-0 transition-all px-0 py-3 text-on-surface font-medium" type="tel" placeholder="+63 917 123 4567" aria-required="true" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
              <button className="px-8 py-3 text-primary font-bold transition-all hover:-translate-x-1 cursor-pointer">
                Save Draft
              </button>
              <button onClick={handleContinue} className="bg-primary text-on-primary w-full sm:w-auto px-8 py-4 rounded-xl font-bold shadow-lg hover:opacity-90 transition-all flex justify-center items-center gap-2 group cursor-pointer">
                Continue to Documentation
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Right: Summary Panel */}
          <div className="md:col-span-4">
            <div className="sticky top-32 space-y-6">
              {/* Submission Summary */}
              <div className="bg-primary-container text-on-primary-container p-8 rounded-xl relative overflow-hidden shadow-xl">
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                    Secure Submission
                  </h3>
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between items-center text-sm border-b border-on-primary-container/20 pb-2">
                      <span className="opacity-70">Application ID</span>
                      <span className="font-mono font-bold">{reqId}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-on-primary-container/20 pb-2">
                      <span className="opacity-70">Est. Processing</span>
                      <span className="font-bold">3-5 Business Days</span>
                    </div>
                  </div>
                </div>
                {/* Visual Flair */}
                <div className="absolute -right-12 -top-12 w-32 h-32 bg-primary rounded-full blur-2xl opacity-20"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CitizenLayout>
  );
}
