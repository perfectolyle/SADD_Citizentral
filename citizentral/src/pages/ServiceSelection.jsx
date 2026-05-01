import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProcess } from '../hooks/useProcess';
import CitizenLayout from '../layouts/CitizenLayout';

const SERVICES_DB = [
  {
    id: 1,
    title: 'Unified Digital ID',
    desc: 'Apply for the national identification system (PhilSys). Essential for seamless government transcations.',
    category: 'Identity & Records',
    icon: 'fingerprint',
    time: 'Processing: 14 Days',
    featured: false
  },
  {
    id: 2,
    title: 'Passport Renewal',
    desc: 'Department of Foreign Affairs e-passport renewal process. Requires prior biometric extraction.',
    category: 'Identity & Records',
    icon: 'flight_takeoff',
    time: 'High Demand',
    featured: false
  },
  {
    id: 3,
    title: 'TIN ID Issuance',
    desc: 'Bureau of Internal Revenue Tax Identification Number registration for employees and self-employed individuals.',
    category: 'Business & Taxes',
    icon: 'payments',
    time: 'Processing: 3 Days',
    featured: false
  },
  {
    id: 4,
    title: 'Business One-Stop Shop',
    desc: 'Streamlined registration for new businesses and annual renewals. Integrate with LGU permits and DTI certificates.',
    category: 'Business & Taxes',
    icon: 'domain',
    time: '',
    featured: true
  },
  {
    id: 5,
    title: 'PSA Certificates',
    desc: 'Order Birth, Marriage, or Death certificates online. Secure, authenticated copies delivered via Philippine Post.',
    category: 'Identity & Records',
    icon: 'family_history',
    time: 'Processing: 5-7 Days',
    featured: false
  },
  {
    id: 6,
    title: 'PhilHealth Registration',
    desc: 'Register as a new member or update your dependents for the National Health Insurance Program.',
    category: 'Health & Social',
    icon: 'health_and_safety',
    time: 'Processing: 1 Day',
    featured: false
  },
  {
    id: 7,
    title: 'Driver License Renewal',
    desc: 'LTO portal for license renewal, violations checking, and vehicle registration status.',
    category: 'Transportation',
    icon: 'directions_car',
    time: 'Appointment Only',
    featured: false
  }
];

export default function ServiceSelection() {
  const navigate = useNavigate();
  const { startServiceRequest } = useProcess();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Services');

  const handleApply = (serviceName) => {
    startServiceRequest({ name: serviceName });
    navigate('/smart-form');
  };

  const categories = ['All Services', 'Identity & Records', 'Business & Taxes', 'Health & Social', 'Transportation'];

  const filteredServices = SERVICES_DB.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) || service.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All Services' || service.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <CitizenLayout>
      <div className="max-w-[1200px] mx-auto w-full">
        {/* Page Header (Search & Filter Intro) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold tracking-[0.2em] text-secondary uppercase mb-4 block">National Registry Catalog</span>
            <h1 className="text-5xl font-black tracking-tighter leading-[1.1] mb-6 text-primary text-shadow-sm">Select Government Service</h1>
            <p className="text-xl text-on-surface-variant font-light leading-relaxed">Search through verified national processes or select from our most commonly requested civic services below.</p>
          </div>
          
          <div className="relative w-full md:w-96 group">
            <span className="material-symbols-outlined text-outline absolute left-5 top-1/2 -translate-y-1/2 group-focus-within:text-primary transition-colors text-2xl font-light">search</span>
            <input 
              type="text" 
              placeholder="e.g., Passport Renewal" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-surface-container-lowest border-2 border-surface-container-high rounded-full py-5 pl-16 pr-8 text-on-surface focus:outline-none focus:border-primary focus:bg-surface-container-lowest/50 transition-all font-medium text-lg placeholder:text-outline" 
            />
          </div>
        </div>

        {/* Dynamic Category Filter */}
        <div className="flex flex-wrap gap-3 mb-10 pb-4 overflow-x-auto no-scrollbar border-b border-outline/10">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat 
                  ? 'bg-primary text-on-primary shadow-md' 
                  : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface border border-outline/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Service Cards Grid (Bento Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {filteredServices.length === 0 && (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 py-16 text-center text-on-surface-variant">
              <span className="material-symbols-outlined text-6xl opacity-20 mb-4">search_off</span>
              <p className="text-xl font-bold mb-2">No services found</p>
              <p>Try adjusting your search or category filters.</p>
            </div>
          )}

          {filteredServices.map(service => {
            if (service.featured) {
              return (
                <div key={service.id} className="md:col-span-2 group bg-surface-container-lowest border border-outline/5 rounded-3xl p-10 transition-all hover:bg-surface-container hover:-translate-y-2 flex flex-col md:flex-row gap-10 shadow-sm hover:shadow-md">
                  <div className="md:w-1/2 flex flex-col items-start">
                    <div className="w-14 h-14 bg-primary-container flex items-center justify-center rounded-2xl mb-8 group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-primary text-3xl">{service.icon}</span>
                    </div>
                    <h3 className="text-3xl font-bold tracking-tighter mb-4 text-on-surface">{service.title}</h3>
                    <p className="text-on-surface-variant text-base leading-relaxed mb-8 font-normal">{service.desc}</p>
                    <button onClick={() => handleApply(service.title)} className="px-10 py-4 mt-auto bg-primary text-on-primary rounded-xl font-bold text-sm shadow-md hover:shadow-xl transition-all cursor-pointer">Start Registration</button>
                  </div>
                  <div className="md:w-1/2 relative overflow-hidden rounded-2xl min-h-[200px] border border-outline/10">
                    <img alt={service.title} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5mG_ynliFfDuz9ZTFXakn3ghffeDdo1JzFMxARY_iYT9OIAtVtZY-0tjuJ2nKum_kdsS5yVH98braHTlgyd2x6TSWLonE3CFgIkpTHtiDjxITL6AvQZe5YYF01lIuyvY2W5WmpeUJqHaavRhHzlIYEYTNb3WqerVKG7nxR5zQqfgchvplZBxYY82FK9zXa17eCuY5uVvoHrCbNHKxBUUEqZsTtLWVW4S_LELI6mPmHmSGoSefClKvW3SBZdyNmh4QS2xa7dLmZ7Y" />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 to-transparent"></div>
                  </div>
                </div>
              )
            }

            return (
              <div key={service.id} className="group bg-surface-container-lowest border border-outline/5 rounded-3xl p-8 transition-all hover:bg-surface-container hover:-translate-y-2 flex flex-col min-h-[320px] shadow-sm hover:shadow-md">
                <div className="w-14 h-14 bg-surface-container-high flex items-center justify-center rounded-2xl mb-8 group-hover:scale-110 transition-transform">
                  <span className={`material-symbols-outlined text-3xl ${service.category === 'Business & Taxes' ? 'text-tertiary' : 'text-on-surface'}`}>{service.icon}</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-3 text-on-surface">{service.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-8 font-normal">{service.desc}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className={`text-xs font-bold uppercase ${service.time === 'High Demand' ? 'text-error' : 'text-secondary'}`}>{service.time}</span>
                  <button onClick={() => handleApply(service.title)} className="px-6 py-2.5 bg-surface-container-highest text-primary rounded-lg font-bold text-sm hover:bg-primary hover:text-on-primary transition-all cursor-pointer">Apply</button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Need Help Section */}
        <section className="mt-24 mb-12 flex flex-col md:flex-row items-center gap-16 p-12 bg-surface-container-low border border-outline/5 rounded-[40px]">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-black tracking-tighter mb-6 leading-tight text-on-surface">Unsure which service you need?</h2>
            <p className="text-on-surface-variant text-lg mb-8 font-light">Our AI-driven Civic Assistant can help you navigate the requirements based on your current status or future goals.</p>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary mt-1">check_circle</span>
                <p className="text-sm font-medium text-on-surface">Automatic Eligibility Check</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary mt-1">check_circle</span>
                <p className="text-sm font-medium text-on-surface">Document Requirement Checklist</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 w-full grid grid-cols-2 gap-4">
            <div onClick={() => navigate('/under-construction')} className="bg-surface-container-lowest border border-outline/5 p-6 rounded-3xl shadow-sm cursor-pointer hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-primary mb-4">forum</span>
              <h4 className="font-bold mb-2 text-on-surface">Live Chat</h4>
              <p className="text-xs text-on-surface-variant">Speak with an agent now.</p>
            </div>
            <div onClick={() => navigate('/under-construction')} className="bg-surface-container-lowest border border-outline/5 p-6 rounded-3xl shadow-sm mt-8 cursor-pointer hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-primary mb-4">schedule</span>
              <h4 className="font-bold mb-2 text-on-surface">Book Call</h4>
              <p className="text-xs text-on-surface-variant">Schedule a callback.</p>
            </div>
            <div onClick={() => navigate('/under-construction')} className="bg-primary-container p-6 rounded-3xl shadow-lg border border-outline/10 col-span-2 cursor-pointer hover:brightness-110 transition-all">
              <span className="material-symbols-outlined text-on-primary-container mb-4">smart_toy</span>
              <h4 className="font-bold mb-2 text-on-primary-container">Civic AI Analyst</h4>
              <p className="text-xs text-primary-fixed-dim">Start AI diagnosis to find exactly what you need.</p>
            </div>
          </div>
        </section>

      </div>
    </CitizenLayout>
  );
}
