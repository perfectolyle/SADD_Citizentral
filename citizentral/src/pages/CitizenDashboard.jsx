import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import CitizenLayout from '../layouts/CitizenLayout';

export default function CitizenDashboard() {
  const { user } = useAuth();
  
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <CitizenLayout>
      {/* Welcome Header */}
      <section className="mb-16">
        <p className="label-sm text-on-surface-variant mb-4 font-bold text-xs uppercase tracking-widest">{today}</p>
        <h1 className="text-5xl font-extrabold tracking-tighter text-primary">Mabuhay, {user?.name?.split(' ')[0] || "Citizen"}!</h1>
        <p className="text-lg text-on-surface-variant mt-4 max-w-2xl font-medium">
          Welcome back to your civic command center. You have <span className="font-bold text-primary">2 pending approvals</span> and your new Passport is ready for delivery.
        </p>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-8">
        {/* Active Requests Card */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline/10">
          <div className="flex justify-between items-end mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-1">In Progress</p>
              <h2 className="text-2xl font-bold text-on-surface">Active Requests</h2>
            </div>
            <Link to="/status" className="text-sm font-bold text-primary hover:text-primary-fixed-dim transition-colors cursor-pointer">View All</Link>
          </div>
          
          <div className="space-y-4">
            {/* Request Item */}
            <Link to="/status" className="flex items-center gap-6 p-4 rounded-xl bg-surface-container-low group hover:bg-surface-container transition-colors cursor-pointer w-full text-left">
              <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined font-bold">badge</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-on-surface">Digital National ID Renewal</h4>
                <p className="text-sm text-on-surface-variant">Submitted 2 days ago • Stage 3 of 4</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-tight hidden sm:block">Processing</span>
                <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
              </div>
            </Link>
            
            {/* Request Item */}
            <Link to="/status" className="flex items-center gap-6 p-4 rounded-xl bg-surface-container-low group hover:bg-surface-container transition-colors cursor-pointer w-full text-left">
              <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center text-tertiary">
                <span className="material-symbols-outlined font-bold">home_work</span>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-on-surface">Business Permit Application</h4>
                <p className="text-sm text-on-surface-variant">Awaiting Document Verification</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-error-container text-on-error-container text-xs font-bold uppercase tracking-tight hidden sm:block">Action Required</span>
                <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Verified Files Summary */}
        <div className="col-span-12 lg:col-span-4 bg-primary text-on-primary p-8 rounded-xl flex flex-col justify-between relative overflow-hidden">
          <div className="z-10">
            <h2 className="text-2xl font-bold mb-2">Verified Files</h2>
            <p className="opacity-80 text-sm font-medium">Centralized Secure Vault</p>
          </div>
          <div className="mt-8 z-10">
            <div className="text-5xl font-black mb-2">12</div>
            <p className="text-xs font-bold uppercase tracking-widest opacity-70">Digital Documents Secured</p>
          </div>
          <div className="mt-8 z-10 flex gap-2">
            <span className="material-symbols-outlined opacity-60" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
            <span className="material-symbols-outlined opacity-60" style={{ fontVariationSettings: "'FILL' 1" }}>history_edu</span>
            <span className="material-symbols-outlined opacity-60" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
          </div>
          {/* Decorative Gradient */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary-container rounded-full blur-3xl opacity-40"></div>
        </div>

        {/* Suggested Services Grid */}
        <div className="col-span-12 mt-4">
          <div className="flex justify-between items-end mb-8">
            <h3 className="text-2xl font-bold text-on-surface">Suggested Services</h3>
            <Link to="/service-selection" className="text-sm font-bold text-primary hover:text-primary-fixed-dim transition-colors cursor-pointer">Directory</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/service-selection" className="bg-surface-container-lowest border border-outline/10 p-6 rounded-xl hover:bg-surface-container-high transition-all cursor-pointer group text-left block">
              <span className="material-symbols-outlined text-primary mb-4 block group-hover:scale-110 transition-transform">payments</span>
              <h5 className="font-bold text-on-surface mb-2">Taxes & Revenue</h5>
              <p className="text-xs text-on-surface-variant leading-relaxed">Filing, assessment, and real property tax payments.</p>
            </Link>
            <Link to="/service-selection" className="bg-surface-container-lowest border border-outline/10 p-6 rounded-xl hover:bg-surface-container-high transition-all cursor-pointer group text-left block">
              <span className="material-symbols-outlined text-primary mb-4 block group-hover:scale-110 transition-transform">health_and_safety</span>
              <h5 className="font-bold text-on-surface mb-2">Social Services</h5>
              <p className="text-xs text-on-surface-variant leading-relaxed">PhilHealth, SSS, and community health programs.</p>
            </Link>
            <Link to="/service-selection" className="bg-surface-container-lowest border border-outline/10 p-6 rounded-xl hover:bg-surface-container-high transition-all cursor-pointer group text-left block">
              <span className="material-symbols-outlined text-primary mb-4 block group-hover:scale-110 transition-transform">school</span>
              <h5 className="font-bold text-on-surface mb-2">Education & Grants</h5>
              <p className="text-xs text-on-surface-variant leading-relaxed">Scholarships, transcripts, and certification requests.</p>
            </Link>
            <Link to="/service-selection" className="bg-surface-container-lowest border border-outline/10 p-6 rounded-xl hover:bg-surface-container-high transition-all cursor-pointer group text-left block">
              <span className="material-symbols-outlined text-primary mb-4 block group-hover:scale-110 transition-transform">directions_car</span>
              <h5 className="font-bold text-on-surface mb-2">Transport & LTO</h5>
              <p className="text-xs text-on-surface-variant leading-relaxed">License renewal and vehicle registration status.</p>
            </Link>
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="col-span-12 mt-4 bg-surface-container-lowest p-10 rounded-xl border border-outline/10">
          <h3 className="text-2xl font-bold mb-12 text-on-surface">Timeline of Civic Engagement</h3>
          <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
            
            {/* Timeline Item 01 */}
            <div className="flex-1 flex gap-4 min-w-0">
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="text-2xl font-black text-on-surface-variant opacity-20">01</div>
                <div className="w-0.5 h-full bg-outline/20 my-2"></div>
              </div>
              <div className="pb-12 pr-4">
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Today, 10:24 AM</p>
                <h4 className="font-bold text-on-surface text-lg leading-tight">Passport Released</h4>
                <p className="text-on-surface-variant mt-2 text-sm leading-relaxed">DFA Aseana confirmed the release of your electronic passport. Delivery scheduled via CourierPH.</p>
              </div>
            </div>
            
            {/* Timeline Item 02 (Active) */}
            <div className="flex-1 flex gap-4 min-w-0">
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="text-2xl font-black text-secondary">02</div>
                <div className="w-0.5 h-full bg-secondary my-2"></div>
              </div>
              <div className="pb-12 pr-4">
                <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-2">May 18, 2024</p>
                <h4 className="font-bold text-on-surface text-lg leading-tight">Voter Status Updated</h4>
                <p className="text-on-surface-variant mt-2 text-sm leading-relaxed">COMELEC verified your biometrics update for the upcoming regional elections.</p>
              </div>
            </div>
            
            {/* Timeline Item 03 */}
            <div className="flex-1 flex gap-4 min-w-0">
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="text-2xl font-black text-on-surface-variant opacity-20">03</div>
                <div className="w-0.5 h-full bg-outline/20 my-2"></div>
              </div>
              <div className="pb-12">
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">May 15, 2024</p>
                <h4 className="font-bold text-on-surface text-lg leading-tight">Payment Confirmed</h4>
                <p className="text-on-surface-variant mt-2 text-sm leading-relaxed">Real Property Tax (Amilyar) for Q2 2024 successfully processed via CivicPay.</p>
              </div>
            </div>
            
          </div>
        </div>

      </div>
    </CitizenLayout>
  );
}
