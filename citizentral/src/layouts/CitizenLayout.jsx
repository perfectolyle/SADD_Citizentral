import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';

export default function CitizenLayout({ children }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  // Navigation States
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const profileRef = useRef(null);
  const notifRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) setProfileOpen(false);
      if (notifRef.current && !notifRef.current.contains(event.target)) setNotificationsOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className={`bg-background text-on-background min-h-screen selection:bg-primary-container selection:text-on-primary-container ${theme} overflow-x-hidden`}>
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/80 backdrop-blur-xl border-b border-outline/10">
        <div className="flex justify-between items-center px-4 md:px-8 h-20 max-w-[1440px] mx-auto">
          <div className="flex items-center gap-4 md:gap-8">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-on-surface-variant cursor-pointer p-2 hover:bg-surface-container rounded-lg">
              <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
            </button>
            <span className="text-lg md:text-xl font-bold tracking-tighter text-primary truncate">Citizen Central</span>
            <nav className="hidden md:flex gap-6 font-inter tracking-tight headline-md text-sm uppercase">
              <Link to="/citizen-dashboard" className="text-primary border-b-2 border-primary pb-1">Home</Link>
              <Link to="/service-selection" className="text-on-surface-variant hover:text-primary transition-colors">E-Gov</Link>
              <Link to="/status" className="text-on-surface-variant hover:text-primary transition-colors">Community</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <div className="relative w-64 hidden xl:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm">search</span>
              <input className="w-full bg-surface-container-low border-none rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-secondary text-on-surface transition-all placeholder:text-outline" placeholder="Search services..." type="text" />
            </div>
            <div className="flex gap-2 md:gap-4">
              <button onClick={toggleTheme} className="text-on-surface-variant cursor-pointer p-2 hover:bg-surface-container rounded-full transition-all">
                <span className="material-symbols-outlined">{theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
              </button>
              
              {/* Notification Bell with Dropdown */}
              <div className="relative hidden sm:block" ref={notifRef}>
                <button onClick={() => setNotificationsOpen(!notificationsOpen)} className="text-on-surface-variant cursor-pointer p-2 hover:bg-surface-container rounded-full transition-all relative">
                  <span className="material-symbols-outlined">notifications</span>
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full pointer-events-none"></span>
                </button>
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-surface-container-lowest border border-outline/10 shadow-xl rounded-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-4 border-b border-outline/10 flex justify-between items-center">
                      <h4 className="font-bold text-on-surface text-sm">System Alerts</h4>
                      <button className="text-xs text-primary hover:underline">Mark all read</button>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      <a href="/inbox" className="block p-4 border-b border-outline/5 hover:bg-surface-container-low transition-colors bg-primary/5">
                        <p className="text-xs font-bold text-primary mb-1">New Policy Update</p>
                        <p className="text-xs text-on-surface-variant">Tax filing deadlines have been extended to April 30.</p>
                      </a>
                      <a href="/status" className="block p-4 border-b border-outline/5 hover:bg-surface-container-low transition-colors">
                        <p className="text-xs font-medium text-on-surface mb-1">Document Verified</p>
                        <p className="text-xs text-on-surface-variant">Your PhilID scan was approved.</p>
                      </a>
                    </div>
                    <Link to="/inbox" className="block w-full text-center p-3 text-xs font-bold text-primary hover:bg-surface-container-low transition-colors">View All Notifications</Link>
                  </div>
                )}
              </div>
            </div>

            {/* Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <button onClick={() => setProfileOpen(!profileOpen)} className="w-10 h-10 rounded-full border-2 border-surface-container-highest cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary overflow-hidden transition-all">
                <img alt="User profile photo" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeze1WHsZlXRmAfS-d3KujUPNNMCf7sXuDxXLNmZD-tzSaNstWkb6DeW9cQ4-fCapkKtueAU1Pmjof-oyh6iFB0kw7X7dyhD1iRO2gVbo_DFsSGbV4fX6B_Z6sJL-wHDcC1Dgbh7nEHF3rezfZeVQ34-DxK1DwkAxgPDbB7ewh6i3o1AzT-M_g0TAtgrw2F37RZJN7VtvqaMYh3dNHoJ7q3zIKma7M3yYx6nvpZdYpTmFcUbmiPu3B98IvLz3I59woNJ1GzRs-NvI" />
              </button>
              
              {profileOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-surface-container-lowest border border-outline/10 shadow-xl rounded-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-3 border-b border-outline/10 mb-2">
                    <p className="text-sm font-bold text-on-surface truncate">{user?.name || "Juan Dela Cruz"}</p>
                    <p className="text-xs text-on-surface-variant truncate">{user?.email || "citizen@gov.ph"}</p>
                  </div>
                  <Link to="/citizen-dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors">
                    <span className="material-symbols-outlined text-[20px]">account_circle</span>
                    My Profile
                  </Link>
                  <Link to="/citizen-dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors">
                    <span className="material-symbols-outlined text-[20px]">settings</span>
                    Account Settings
                  </Link>
                  <div className="h-px bg-outline/10 my-2"></div>
                  <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-error hover:bg-error/10 transition-colors text-left">
                    <span className="material-symbols-outlined text-[20px]">logout</span>
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex pt-20">
        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)}></div>
        )}

        {/* SideNavBar */}
        <aside className={`fixed lg:sticky left-0 top-20 h-[calc(100vh-5rem)] w-64 bg-surface-container-lowest flex flex-col p-4 gap-2 border-r border-outline/10 z-40 transition-transform duration-300 ease-in-out lg:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="px-4 py-6 mb-2">
            <p className="font-inter text-xs font-bold text-primary uppercase tracking-widest mb-1">Service Portal</p>
            <h3 className="text-on-surface font-bold truncate">{user?.name || "Verified Citizen"}</h3>
          </div>
          <nav className="space-y-1 overflow-y-auto no-scrollbar flex-1">
            <Link to="/citizen-dashboard" onClick={() => setMobileMenuOpen(false)} className={`flex items-center gap-3 px-4 py-3 font-inter text-sm font-medium transition-all ${isActive('/citizen-dashboard') ? 'bg-primary-container text-on-primary-container border-l-4 border-primary' : 'text-on-surface-variant hover:bg-surface-container-low rounded-lg'}`}>
              <span className="material-symbols-outlined">dashboard</span>
              Dashboard
            </Link>
            <Link to="/service-selection" onClick={() => setMobileMenuOpen(false)} className={`flex items-center gap-3 px-4 py-3 font-inter text-sm font-medium transition-all ${isActive('/service-selection') ? 'bg-primary-container text-on-primary-container border-l-4 border-primary' : 'text-on-surface-variant hover:bg-surface-container-low rounded-lg'}`}>
              <span className="material-symbols-outlined">account_balance</span>
              Services Directory
            </Link>
            <Link to="/inbox" onClick={() => setMobileMenuOpen(false)} className={`flex items-center gap-3 px-4 py-3 font-inter text-sm font-medium transition-all ${isActive('/inbox') ? 'bg-primary-container text-on-primary-container border-l-4 border-primary' : 'text-on-surface-variant hover:bg-surface-container-low rounded-lg'}`}>
              <span className="material-symbols-outlined">mail</span>
              Secure Inbox
            </Link>
            <Link to="/status" onClick={() => setMobileMenuOpen(false)} className={`flex items-center gap-3 px-4 py-3 font-inter text-sm font-medium transition-all ${isActive('/status') ? 'bg-primary-container text-on-primary-container border-l-4 border-primary' : 'text-on-surface-variant hover:bg-surface-container-low rounded-lg'}`}>
              <span className="material-symbols-outlined">description</span>
              Status Tracking
            </Link>
            
            <div className="my-6 h-px bg-outline/10 mx-4"></div>
            
            <Link to="/document-upload" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 font-inter text-sm font-medium text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
              <span className="material-symbols-outlined">folder</span>
              My Documents
            </Link>
            <Link to="/status" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 font-inter text-sm font-medium text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
              <span className="material-symbols-outlined">event</span>
              Appointments
            </Link>
            <Link to="/citizen-dashboard" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 font-inter text-sm font-medium text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
              <span className="material-symbols-outlined">help</span>
              Help Center
            </Link>
          </nav>
          
          <div className="p-4 mt-auto border-t border-outline/10">
            <button onClick={() => { navigate('/service-selection'); setMobileMenuOpen(false); }} className="w-full bg-primary text-on-primary py-3 rounded-xl text-sm font-bold shadow-sm hover:opacity-90 transition-opacity cursor-pointer">
              New Application
            </button>
          </div>
        </aside>

        {/* Main Content Canvas */}
        <main className="w-full lg:flex-1 p-4 sm:p-6 lg:p-12">
          {children}
        </main>
      </div>
    </div>
  );
}
