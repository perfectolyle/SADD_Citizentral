import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [philsysId, setPhilsysId] = useState('');
  const { login, loginWithPhilSys } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }

    const res = await login(email, password);
    if (!res.success) {
      setError(res.message);
    }
  };

  const handlePhilSysLogin = async () => {
    setError('');
    
    // For demo purposes, if it's empty, use the seeded citizen philsys id
    const pid = philsysId || '1111-2222-3333-4444';
    
    const res = await loginWithPhilSys(pid);
    if (!res.success) {
      setError(res.message);
    }
  };

  return (
    <div className="bg-background text-on-surface overflow-x-hidden min-h-screen font-body">
      <main className="flex min-h-screen w-full">
        {/* Left Hero Section */}
        <section className="hidden lg:flex flex-col w-[60%] relative bg-surface-dim overflow-hidden">
          <img 
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity" 
            alt="Modern architectural structure" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8AIq-lcAeuBiLorvVk-2qqHc0d3e79iBj8AFRNGvgodA0-hXy9guc1xRRR8B0x8x1UJjejzxS34GbygmR8ZsWZllYhrVmea3ZJK8QgnL8TwDszTcKWmfqKFV7VarILCGDd-g9gTDbQLTPbwP8h4xwc8jYP_0GHeY9kuQA7RV1moBiUjtsd0T6fEHkVvKSCdsWIwXDkmjO2UXhH1hsch2w0PnXmu-eOYCiZ6aLkPUo2hlckz1_3E0ds0cTUXng8-aXrVLxRrC-Eic" 
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-surface-dim via-surface-dim/90 to-transparent"></div>
          
          <div className="relative z-10 flex flex-col h-full p-20 justify-between">
            <div>
              <div className="flex items-center gap-3 mb-12">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                  <span className="material-symbols-outlined text-on-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
                </div>
                <h1 className="text-on-surface text-2xl font-bold tracking-tighter">Citizen Central</h1>
              </div>
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 bg-primary-container text-on-primary-container text-[10px] font-bold tracking-[0.1em] uppercase rounded-full mb-6">
                  Republic of the Philippines
                </span>
                <h2 className="text-6xl font-extrabold text-on-surface leading-[1.1] tracking-tight mb-8">
                  Access your <br /><span className="text-primary">Digital Identity</span>
                </h2>
                <p className="text-lg text-on-surface-variant leading-relaxed max-w-lg">
                  A unified gateway for every Filipino. Secure, transparent, and built for the future of civic engagement.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              <div className="glass-panel p-6 rounded-xl">
                <span className="material-symbols-outlined text-primary mb-4">verified_user</span>
                <h4 className="text-on-surface font-bold text-sm mb-1">PhilSys Integrated</h4>
                <p className="text-on-surface-variant text-xs">Biometric-ready authentication for absolute security.</p>
              </div>
              <div className="glass-panel p-6 rounded-xl">
                <span className="material-symbols-outlined text-primary mb-4">bolt</span>
                <h4 className="text-on-surface font-bold text-sm mb-1">Instant Services</h4>
                <p className="text-on-surface-variant text-xs">Bypass queues with digital document requests.</p>
              </div>
              <div className="glass-panel p-6 rounded-xl">
                <span className="material-symbols-outlined text-primary mb-4">encrypted</span>
                <h4 className="text-on-surface font-bold text-sm mb-1">Data Sovereignty</h4>
                <p className="text-on-surface-variant text-xs">You control who accesses your citizen records.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Right Authentication Section */}
        <section className="w-full lg:w-[40%] bg-surface flex flex-col justify-center px-8 sm:px-16 lg:px-20 py-12">
          <div className="w-full max-w-md mx-auto">
            <header className="mb-10">
              <h3 className="text-3xl font-bold text-on-surface tracking-tight mb-2">Welcome&nbsp;</h3>
              <p className="text-on-surface-variant">Securely sign in to your citizen account.</p>
            </header>

            {error && (
              <div className="mb-6 p-4 bg-error-container text-on-error-container rounded-lg text-sm" aria-live="polite" role="alert">
                {error}
              </div>
            )}

            <div className="mb-6">
              <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 ml-1">PhilSys ID (Demo: 1111-2222-3333-4444)</label>
              <input 
                className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-3 text-on-surface placeholder:text-outline/40 transition-colors mb-4" 
                placeholder="1111-2222-3333-4444" 
                type="text"
                value={philsysId}
                onChange={(e) => setPhilsysId(e.target.value)}
              />
              <button onClick={handlePhilSysLogin} className="w-full group flex items-center justify-center gap-3 bg-primary text-on-primary py-4 px-6 rounded-xl font-bold transition-all hover:brightness-110 active:scale-[0.98] shadow-lg shadow-primary/10 cursor-pointer">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>fingerprint</span>
                <span>Sign in with PhilSys SSO</span>
              </button>
            </div>
            
            <div className="relative flex items-center mb-8">
              <div className="flex-grow border-t border-outline-variant"></div>
              <span className="mx-4 text-xs font-bold text-outline uppercase tracking-widest">Or use credentials</span>
              <div className="flex-grow border-t border-outline-variant"></div>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-error-container text-on-error-container rounded-lg text-sm">
                {error}
              </div>
            )}

            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 ml-1">Citizen ID / Email</label>
                <div className="relative">
                  <input 
                    className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-3 text-on-surface placeholder:text-outline/40 transition-colors" 
                    placeholder="email@example.com or admin@gov.ph" 
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline/40">person</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider ml-1">Password</label>
                  <a className="text-xs font-bold text-primary hover:underline hover:text-primary-fixed-dim" href="#">Forgot password?</a>
                </div>
                <div className="relative">
                  <input 
                    className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-3 text-on-surface placeholder:text-outline/40 transition-colors pr-12" 
                    placeholder="••••••••" 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-outline/40 hover:text-on-surface transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined">{showPassword ? 'visibility' : 'visibility_off'}</span>
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <input 
                  className="w-5 h-5 rounded border-outline-variant bg-surface-container text-primary focus:ring-primary/20 focus:ring-offset-surface-container-low cursor-pointer" 
                  id="mfa" 
                  type="checkbox" 
                />
                <label className="text-sm text-on-surface-variant cursor-pointer" htmlFor="mfa">Enable Multi-Factor Authentication for this session</label>
              </div>
              <button 
                className="w-full py-4 bg-surface-container-highest text-on-surface font-bold rounded-xl transition-all hover:bg-surface-bright active:scale-[0.98] cursor-pointer" 
                type="submit"
              >
                Sign In
              </button>
            </form>
            
            <footer className="mt-12 text-center">
              <p className="text-sm text-on-surface-variant">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary font-bold hover:underline hover:text-primary-fixed-dim">Register your Citizen ID</Link>
              </p>
              <div className="mt-12 flex justify-center gap-6 text-outline text-[11px] font-medium uppercase tracking-widest">
                <a className="hover:text-on-surface transition-colors" href="#">Privacy</a>
                <a className="hover:text-on-surface transition-colors" href="#">Terms</a>
                <a className="hover:text-on-surface transition-colors" href="#">Support</a>
              </div>
            </footer>
          </div>
        </section>
      </main>

      <button className="fixed bottom-8 right-8 w-14 h-14 bg-surface-container-highest text-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform border border-outline-variant cursor-pointer">
        <span className="material-symbols-outlined text-2xl">help_outline</span>
      </button>
    </div>
  );
}
