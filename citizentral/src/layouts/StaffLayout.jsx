import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';

export default function StaffLayout({ children }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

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
    <div className={`bg-surface text-on-surface min-h-screen selection:bg-primary-fixed-dim selection:text-on-primary-fixed-variant ${theme} overflow-x-hidden`}>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-sm border-b border-outline-variant/20">
        <div className="flex justify-between items-center px-4 md:px-8 h-20 max-w-[1440px] mx-auto">
          <div className="flex items-center gap-4 md:gap-8">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-on-surface-variant cursor-pointer p-2 hover:bg-surface-container rounded-lg">
              <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
            </button>
            <span className="text-lg md:text-xl font-bold tracking-tighter text-primary">
              Citizen Central
            </span>
            <div className="hidden lg:flex items-center gap-6">
              <Link to="/admin-dashboard" className="font-inter tracking-tight headline-md text-primary border-b-2 border-primary pb-1 transition-colors">Dashboard</Link>
              <Link to="/admin-dashboard" className="font-inter tracking-tight headline-md text-on-surface-variant hover:text-primary transition-colors">Services</Link>
              <Link to="/inbox" className="font-inter tracking-tight headline-md text-on-surface-variant hover:text-primary transition-colors">Inbox</Link>
              <Link to="/admin-dashboard" className="font-inter tracking-tight headline-md text-on-surface-variant hover:text-primary transition-colors">Documents</Link>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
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
                    <Link to="/inbox" className="block p-4 border-b border-outline/5 hover:bg-surface-container-low transition-colors bg-primary/5">
                      <p className="text-xs font-bold text-primary mb-1">Queue Overflow</p>
                      <p className="text-xs text-on-surface-variant">Queue time exceeds 15 minutes.</p>
                    </Link>
                  </div>
                  <Link to="/inbox" className="block w-full text-center p-3 text-xs font-bold text-primary hover:bg-surface-container-low transition-colors">View All Notifications</Link>
                </div>
              )}
            </div>

            <Link to="/admin-dashboard" className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors cursor-pointer hidden md:block">help_outline</Link>
            
            {/* Profile Dropdown */}
            <div className="relative hidden sm:block" ref={profileRef}>
              <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-3 ml-2 md:ml-4 bg-surface-container-low px-3 py-1.5 rounded-full scale-95 transition-transform border border-outline-variant/30 hover:bg-surface-container cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary">
                <img alt="User profile photo" className="w-8 h-8 rounded-full object-cover border border-outline-variant/30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7Xa3FHnjNgJbvs_5JQzyz2N87u9JBP4rgfsQgczKuKSApWAUILs4_SNH5oJRHSzDD6MG3oCEwA2GVceP77w4ZNNkKWlQ7m9yKA1Y6KGxPqpmLmkJBvTd9hBJ3TcikCx8oX9gY8CmYdaaQ07HGUdsXGYebaWOdjyLjNe5DPTT-dETOdP2zj3LCeJsh_33tqZNAYQ5EnXH8bFGDs6juhS3C2qxphnSbAd7dtYuSF2gbeiqLgEP2FNfFsriAFYg1dAxkOp5xZVzS3Tk" />
                <span className="text-sm font-semibold text-on-surface">{user?.name || "Admin User"}</span>
                <span className="material-symbols-outlined text-on-surface-variant text-sm">expand_more</span>
              </button>
              
              {profileOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-surface-container-lowest border border-outline/10 shadow-xl rounded-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-3 border-b border-outline/10 mb-2">
                    <p className="text-sm font-bold text-on-surface truncate">{user?.name || "Admin User"}</p>
                    <p className="text-xs text-on-surface-variant truncate">{user?.email || "admin@gov.ph"}</p>
                  </div>
                  <Link to="/admin-dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors">
                    <span className="material-symbols-outlined text-[20px]">manage_accounts</span>
                    Admin Settings
                  </Link>
                  <div className="h-px bg-outline/10 my-2"></div>
                  <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-error hover:bg-error/10 transition-colors text-left cursor-pointer">
                    <span className="material-symbols-outlined text-[20px]">logout</span>
                    Sign Out
                  </button>
                </div>
              )}
            </div>
            {/* Mobile simplified profile button */}
            <button onClick={handleLogout} className="sm:hidden w-8 h-8 rounded-full ml-2 border border-outline-variant/30 overflow-hidden cursor-pointer" title="Log Out">
               <img alt="User profile photo" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7Xa3FHnjNgJbvs_5JQzyz2N87u9JBP4rgfsQgczKuKSApWAUILs4_SNH5oJRHSzDD6MG3oCEwA2GVceP77w4ZNNkKWlQ7m9yKA1Y6KGxPqpmLmkJBvTd9hBJ3TcikCx8oX9gY8CmYdaaQ07HGUdsXGYebaWOdjyLjNe5DPTT-dETOdP2zj3LCeJsh_33tqZNAYQ5EnXH8bFGDs6juhS3C2qxphnSbAd7dtYuSF2gbeiqLgEP2FNfFsriAFYg1dAxkOp5xZVzS3Tk" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      <div className="flex pt-20">
        {/* SideNavBar */}
        <aside className={`fixed lg:sticky left-0 top-20 h-[calc(100vh-5rem)] w-64 bg-surface-container-low flex flex-col p-4 gap-2 border-r border-outline-variant/20 z-40 transition-transform duration-300 ease-in-out lg:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="mb-6 px-2">
            <h2 className="font-inter text-sm font-bold text-primary tracking-tight uppercase">Service Portal</h2>
            <p className="text-xs text-on-surface-variant font-medium opacity-70">
              {user?.role === 'staff' ? 'FRONTLINE STAFF' : user?.role === 'head' ? 'DEPARTMENT HEAD' : 'IT ADMIN'}
            </p>
          </div>
          <nav className="space-y-1 flex-1 overflow-y-auto no-scrollbar">
            <Link to="/admin-dashboard" onClick={() => setMobileMenuOpen(false)} className={`flex items-center gap-3 px-4 py-3 font-inter text-sm font-medium transition-all ${isActive('/admin-dashboard') ? 'bg-primary/10 text-primary border-l-4 border-primary' : 'text-on-surface-variant hover:bg-surface-container rounded-lg'}`}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive('/admin-dashboard') ? "'FILL' 1" : "" }}>dashboard</span>
              <span>Dashboard</span>
            </Link>
            {/* Admin features stubs */}
          <Link to="/admin-dashboard" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container rounded-lg transition-all font-inter text-sm font-medium">
            <span className="material-symbols-outlined">account_balance</span>
            <span>Services Config</span>
          </Link>
          <Link to="/inbox" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container rounded-lg transition-all font-inter text-sm font-medium">
            <span className="material-symbols-outlined">mail</span>
            <span>System Inbox</span>
          </Link>
          <Link to="/admin-dashboard" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container rounded-lg transition-all font-inter text-sm font-medium">
            <span className="material-symbols-outlined">description</span>
            <span>Policy Documents</span>
          </Link>
          </nav>
          
          {user?.role === 'admin' && (
            <button className="mt-4 mb-4 bg-primary text-on-primary py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity">
              <span className="material-symbols-outlined text-sm">add</span>
              New Staff
            </button>
          )}
          
          <div className="pt-4 border-t border-outline-variant/10 space-y-1">
            <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2.5 text-on-surface-variant hover:text-error hover:bg-error/10 w-full rounded-lg transition-all font-inter text-sm cursor-pointer">
              <span className="material-symbols-outlined">logout</span>
              <span>Log Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content Canvas */}
        <main className="w-full lg:flex-1 p-4 sm:p-6 lg:p-8 min-h-[calc(100vh-5rem)]">
          {children}
        </main>
      </div>
    </div>
  );
}
