import { useNavigate } from 'react-router-dom';
import CitizenLayout from '../layouts/CitizenLayout';
import StaffLayout from '../layouts/StaffLayout';
import { useAuth } from '../hooks/useAuth';

export default function UnderConstruction() {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const Layout = user?.role === 'admin' ? StaffLayout : CitizenLayout;

  return (
    <Layout>
      <div className="max-w-[800px] mx-auto min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 bg-surface-container-highest rounded-3xl flex items-center justify-center mb-8 rotate-12 shadow-xl border border-outline-variant/10">
          <span className="material-symbols-outlined text-6xl text-primary transform -rotate-12" style={{ fontVariationSettings: "'FILL' 1" }}>construction</span>
        </div>
        
        <h1 className="text-5xl font-black text-on-surface tracking-tighter mb-4 text-balance">Feature Under Construction</h1>
        
        <p className="text-xl text-on-surface-variant mb-10 max-w-lg leading-relaxed text-balance">
          We are currently building this section of the GovPH CivicDirect platform. Check back soon for seamless access to this service.
        </p>

        <button 
          onClick={() => navigate(-1)} 
          className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold flex items-center gap-3 hover:translate-y-[-2px] transition-all shadow-lg active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Go Back
        </button>
      </div>
    </Layout>
  );
}
