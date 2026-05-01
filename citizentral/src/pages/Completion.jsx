import { useNavigate } from 'react-router-dom';
import CitizenLayout from '../layouts/CitizenLayout';

export default function Completion() {
  const navigate = useNavigate();

  const handleReturn = () => {
    navigate('/citizen-dashboard');
  };

  return (
    <CitizenLayout>
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <section className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-secondary-container rounded-full mb-8 shadow-xl shadow-secondary/10">
            <span className="material-symbols-outlined text-on-secondary-container text-5xl" style={{ fontVariationSettings: "'wght' 700" }}>check</span>
          </div>
          <h1 className="text-[3.5rem] font-black tracking-tighter text-primary leading-tight mb-4">Application Submitted</h1>
          <p className="text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Your application for the <span className="font-bold text-primary">Selected Document</span> has been successfully received by our system.
          </p>
        </section>

        {/* Bento-style Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Reference Card */}
          <div className="md:col-span-5 bg-surface-container-lowest rounded-[2rem] p-8 shadow-[0px_12px_32px_rgba(0,0,0,0.3)] flex flex-col justify-between border border-outline-variant/20">
            <div>
              <span className="text-[0.6875rem] font-bold tracking-widest text-on-surface-variant uppercase mb-2 block">Transaction Record</span>
              <h2 className="text-2xl font-bold text-primary mb-6">Reference ID</h2>
            </div>
            
            <div className="bg-surface-container-low p-6 rounded-2xl mb-8 border border-outline-variant/10">
              <span className="text-xs text-on-surface-variant block mb-1">Copy and save this number</span>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black text-primary tracking-widest">GP-7249-X01</span>
                <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-primary cursor-pointer border border-transparent">
                  <span className="material-symbols-outlined">content_copy</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <button className="w-full py-4 bg-primary text-on-primary rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-primary/20 cursor-pointer hover:opacity-90">
                <span className="material-symbols-outlined">download</span> Download Receipt
              </button>
              <button onClick={handleReturn} className="w-full py-4 bg-surface-container-high text-on-surface rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 hover:bg-surface-container-highest cursor-pointer">
                <span className="material-symbols-outlined">dashboard</span> Return to Dashboard
              </button>
            </div>
          </div>

          {/* Timeline Card */}
          <div className="md:col-span-7 bg-surface-container-low rounded-[2rem] p-8 border border-outline-variant/10">
            <h3 className="text-2xl font-bold text-primary mb-8">What's Next?</h3>
            <div className="space-y-0">
              
              {/* Step 1: Active */}
               <div className="flex gap-6 pb-10 relative">
                 <div className="flex flex-col items-center">
                   <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-bold text-lg z-10">1</div>
                   <div className="w-0.5 h-full bg-outline-variant opacity-30 absolute top-10"></div>
                 </div>
                 <div className="pt-1">
                   <h4 className="text-lg font-bold text-primary">Verification Stage</h4>
                   <p className="text-on-surface-variant leading-relaxed mt-1">System automated check of submitted documents. Usually takes 24-48 hours.</p>
                   <div className="mt-3 inline-flex items-center gap-2 bg-secondary-container px-3 py-1 rounded-full text-xs font-bold text-on-secondary-container">
                     <span className="material-symbols-outlined text-sm">schedule</span> IN PROGRESS
                   </div>
                 </div>
               </div>

               {/* Step 2 */}
               <div className="flex gap-6 pb-10 relative">
                 <div className="flex flex-col items-center">
                   <div className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-bold text-lg z-10">2</div>
                   <div className="w-0.5 h-full bg-outline-variant opacity-30 absolute top-10"></div>
                 </div>
                 <div className="pt-1">
                   <h4 className="text-lg font-bold text-on-surface-variant">Biometric Schedule</h4>
                   <p className="text-on-surface-variant/70 leading-relaxed mt-1">You will receive an email and SMS to book your appointment at the nearest local center.</p>
                 </div>
               </div>

               {/* Step 3 */}
               <div className="flex gap-6">
                 <div className="flex flex-col items-center">
                   <div className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-bold text-lg z-10">3</div>
                 </div>
                 <div className="pt-1">
                   <h4 className="text-lg font-bold text-on-surface-variant">Final Processing</h4>
                   <p className="text-on-surface-variant/70 leading-relaxed mt-1">ID printing and courier dispatch to your registered address.</p>
                 </div>
               </div>

            </div>
          </div>
        </div>

        {/* Assistance Footer */}
        <div className="mt-16 bg-primary-container text-on-primary-container rounded-[2rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative shadow-2xl shadow-primary/10">
          <div className="relative z-10">
            <h3 className="text-3xl font-bold tracking-tight mb-2">Need help with your application?</h3>
            <p className="text-on-primary-container/80 text-lg">Our 24/7 Citizen Support is here to assist you with any questions.</p>
          </div>
          <div className="flex gap-4 relative z-10">
            <button className="px-8 py-4 bg-primary text-on-primary rounded-xl font-bold hover:brightness-110 transition-all shadow-lg cursor-pointer">Live Chat</button>
            <button className="px-8 py-4 border border-on-primary-container/30 rounded-xl font-bold hover:bg-on-primary-container/10 transition-colors cursor-pointer">Call Hotline</button>
          </div>
          {/* Decorative element */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-on-primary-container/5 rounded-full blur-3xl"></div>
        </div>
      </div>
    </CitizenLayout>
  );
}
