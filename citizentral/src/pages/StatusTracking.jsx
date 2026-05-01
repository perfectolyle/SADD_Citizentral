import CitizenLayout from '../layouts/CitizenLayout';

export default function StatusTracking() {
  
  // Fake tracking ID
  const trackingId = "QR-882190-PH";

  return (
    <CitizenLayout>
      <div className="max-w-[1200px] mx-auto">
        {/* Header Title */}
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-[0.2em] uppercase mb-4 bg-primary/10 w-max px-3 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-sm">satellite_alt</span>
              Live Tracking System
            </div>
            <h1 className="text-5xl font-black text-on-surface tracking-tighter">Document Status</h1>
          </div>
          <div className="relative w-full md:w-80 group">
            <span className="material-symbols-outlined text-outline absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-primary transition-colors">search</span>
            <input type="text" placeholder="Track another ID..." className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-primary transition-all text-on-surface text-sm font-medium" />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Main Visual Tracking Canvas */}
          <div className="md:col-span-8 bg-surface-container-lowest rounded-3xl p-8 lg:p-12 border border-outline-variant/10 shadow-xl relative overflow-hidden">
            {/* Visual Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6 relative z-10">
              <div>
                <h2 className="text-3xl font-black text-on-surface mb-2">Philippine Passport</h2>
                <p className="text-on-surface-variant font-mono tracking-widest bg-surface-container-high w-max px-3 py-1 rounded inline-block">{trackingId}</p>
              </div>
              <div className="text-left md:text-right">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block mb-1">Estimated Delivery</span>
                <span className="text-2xl font-black text-primary">May 24, 2024</span>
              </div>
            </div>

            {/* The Unified Progress Map */}
            <div className="relative mb-16 px-4 z-10 mt-10">
              <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1 bg-surface-container-highest rounded-full"></div>
              <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[65%] h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
              
              <div className="flex justify-between relative">
                
                {/* Node 1: Submitted */}
                <div className="flex flex-col items-center group cursor-default">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-[0_0_15px_rgba(var(--color-primary),0.5)] z-10 mb-4 transition-transform group-hover:scale-125">
                    <span className="material-symbols-outlined text-sm font-bold">check</span>
                  </div>
                  <span className="text-xs font-bold text-on-surface whitespace-nowrap mb-1">Submitted</span>
                  <span className="text-[10px] text-on-surface-variant font-mono">May 10</span>
                </div>
                
                {/* Node 2: Processing */}
                <div className="flex flex-col items-center group cursor-default">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-[0_0_15px_rgba(var(--color-primary),0.5)] z-10 mb-4 transition-transform group-hover:scale-125">
                    <span className="material-symbols-outlined text-sm font-bold">dvr</span>
                  </div>
                  <span className="text-xs font-bold text-on-surface whitespace-nowrap mb-1">Processing</span>
                  <span className="text-[10px] text-on-surface-variant font-mono">May 12</span>
                </div>
                
                {/* Node 3: In Transit (Active) */}
                <div className="flex flex-col items-center group cursor-default relative">
                  <div className="absolute -inset-4 bg-secondary/20 rounded-full blur-md animate-pulse"></div>
                  <div className="w-10 h-10 -mt-1 rounded-full bg-secondary flex items-center justify-center text-on-secondary shadow-[0_0_20px_rgba(var(--color-secondary),0.6)] z-10 mb-3 transition-transform group-hover:scale-110 border-2 border-surface-container-lowest">
                    <span className="material-symbols-outlined text-lg">local_shipping</span>
                  </div>
                  <span className="text-xs font-black text-secondary uppercase tracking-widest whitespace-nowrap mb-1">In Transit</span>
                  <span className="text-[10px] text-on-surface-variant font-mono">Makati Hub</span>
                </div>
                
                {/* Node 4: Delivered */}
                <div className="flex flex-col items-center group cursor-default">
                  <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant z-10 mb-4 border-2 border-surface-container-lowest transition-transform group-hover:scale-125">
                    <span className="material-symbols-outlined text-sm">home</span>
                  </div>
                  <span className="text-xs font-medium text-on-surface-variant whitespace-nowrap mb-1">Delivered</span>
                  <span className="text-[10px] text-transparent font-mono">--</span>
                </div>
                
              </div>
            </div>

            {/* Detailed Timeline Log */}
            <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10 relative z-10 max-h-[300px] overflow-y-auto no-scrollbar">
              <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-base">history</span>
                Transit History
              </h3>
              
              <div className="space-y-0 relative border-l-2 border-outline-variant/20 ml-3">
                
                {/* Log Entry 1 */}
                <div className="relative pl-8 pb-8">
                  <div className="absolute w-3 h-3 bg-secondary rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(var(--color-secondary),0.8)]"></div>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1">
                    <div>
                      <h4 className="font-bold text-on-surface text-lg leading-none mb-1">Departed Sorting Facility</h4>
                      <p className="text-sm text-on-surface-variant">Package is on the way to the final delivery hub.</p>
                    </div>
                    <div className="text-left md:text-right mt-2 md:mt-0">
                      <span className="block text-xs font-bold text-secondary uppercase tracking-widest mb-1">Today</span>
                      <span className="block text-[10px] text-on-surface-variant font-mono">08:42 AM • Makati City</span>
                    </div>
                  </div>
                </div>
                
                {/* Log Entry 2 */}
                <div className="relative pl-8 pb-8">
                  <div className="absolute w-3 h-3 bg-surface-container-highest border border-outline-variant/50 rounded-full -left-[7px] top-1.5"></div>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1">
                    <div>
                      <h4 className="font-medium text-on-surface leading-none mb-1">Arrived at Origin Hub</h4>
                      <p className="text-sm text-on-surface-variant">Turnover from DFA Printing Facility complete.</p>
                    </div>
                    <div className="text-left md:text-right mt-2 md:mt-0">
                      <span className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">May 13</span>
                      <span className="block text-[10px] text-on-surface-variant font-mono">14:20 PM • Quezon City</span>
                    </div>
                  </div>
                </div>

                {/* Log Entry 3 */}
                <div className="relative pl-8">
                  <div className="absolute w-3 h-3 bg-surface-container-highest border border-outline-variant/50 rounded-full -left-[7px] top-1.5"></div>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1">
                    <div>
                      <h4 className="font-medium text-on-surface leading-none mb-1">Approved & Printed</h4>
                      <p className="text-sm text-on-surface-variant">Passports created based on submitted biometrics.</p>
                    </div>
                    <div className="text-left md:text-right mt-2 md:mt-0">
                      <span className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">May 12</span>
                      <span className="block text-[10px] text-on-surface-variant font-mono">09:15 AM • DFA Aseana</span>
                    </div>
                  </div>
                </div>
                
              </div>
            </div>

            {/* Subtle Map Background overlay */}
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at center, white 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
          </div>
          
          {/* Right Sidebar */}
          <div className="md:col-span-4 space-y-6">
            
            {/* Courier Info */}
            <div className="bg-surface-container-lowest rounded-3xl p-8 border border-outline-variant/10 shadow-lg">
              <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-6">Delivery Partner</h3>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-900 rounded-xl flex items-center justify-center shadow-inner">
                  <span className="material-symbols-outlined text-3xl text-white">flight_takeoff</span>
                </div>
                <div>
                  <h4 className="font-black text-on-surface text-xl">PHLPost Express</h4>
                  <p className="text-sm text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-secondary">verified</span>
                    Official Gov Partner
                  </p>
                </div>
              </div>
              <div className="border border-outline-variant/20 rounded-xl overflow-hidden">
                <div className="bg-surface-container-low px-4 py-3 border-b border-outline-variant/20 flex justify-between items-center">
                  <span className="text-xs font-medium text-on-surface-variant">Assigned Courier</span>
                  <span className="text-xs font-bold text-primary">0917-XXX-8921</span>
                </div>
                <div className="px-4 py-3 flex items-center gap-3">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeze1WHsZlXRmAfS-d3KujUPNNMCf7sXuDxXLNmZD-tzSaNstWkb6DeW9cQ4-fCapkKtueAU1Pmjof-oyh6iFB0kw7X7dyhD1iRO2gVbo_DFsSGbV4fX6B_Z6sJL-wHDcC1Dgbh7nEHF3rezfZeVQ34-DxK1DwkAxgPDbB7ewh6i3o1AzT-M_g0TAtgrw2F37RZJN7VtvqaMYh3dNHoJ7q3zIKma7M3yYx6nvpZdYpTmFcUbmiPu3B98IvLz3I59woNJ1GzRs-NvI" alt="Courier Driver" className="w-8 h-8 rounded-full border border-outline-variant/30" />
                  <div>
                    <p className="text-sm font-bold text-on-surface leading-none">Ronaldo D.</p>
                    <p className="text-[10px] text-on-surface-variant">Arriving in 1-2 days</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-surface-container-lowest rounded-3xl p-8 border border-outline-variant/10 shadow-lg">
              <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-4">Destination Address</h3>
              <p className="font-bold text-on-surface mb-1">Juan Dela Cruz</p>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-4">Unit 4B, The Aston Tower<br/>Two Serendra, 11th Avenue<br/>Bonifacio Global City, Taguig 1634</p>
              <button className="w-full py-3 bg-surface-container-high rounded-lg text-xs font-bold uppercase tracking-widest text-on-surface hover:bg-surface-container-highest transition-colors cursor-pointer border border-transparent">Update Instructions</button>
            </div>

          </div>
        </div>
      </div>
    </CitizenLayout>
  );
}
