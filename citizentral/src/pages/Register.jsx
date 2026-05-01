import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [philsysId, setPhilsysId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(false);
  const { register } = useAuth();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!name || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (!agreed) {
      setError('You must agree to the Terms and Privacy Policy to register.');
      return;
    }

    const res = await register({ name, email, password, philsys_id: philsysId });
    if (!res.success) {
      setError(res.message);
    }
  };

  return (
    <div className="bg-background text-on-surface overflow-x-hidden min-h-screen font-body">
      <main className="flex min-h-screen w-full">
        {/* Left Hero Section (Same as Login) */}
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
                  Create your <br /><span className="text-primary">Digital Identity</span>
                </h2>
                <p className="text-lg text-on-surface-variant leading-relaxed max-w-lg">
                  Join the unified gateway for every Filipino. Gain access to transparent and seamless civic engagement.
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
              <h3 className="text-3xl font-bold text-on-surface tracking-tight mb-2">Register&nbsp;</h3>
              <p className="text-on-surface-variant">Setup an account for your citizen portal.</p>
            </header>

            {error && (
              <div className="mb-6 p-4 bg-error-container text-on-error-container rounded-lg text-sm" aria-live="polite" role="alert">
                {error}
              </div>
            )}

            <form className="space-y-6" onSubmit={handleRegister}>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 ml-1">Full Name</label>
                <div className="relative">
                  <input 
                    className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-3 text-on-surface placeholder:text-outline/40 transition-colors" 
                    placeholder="Juan Dela Cruz" 
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline/40">badge</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 ml-1">PhilSys ID (Optional)</label>
                <div className="relative">
                  <input 
                    className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-3 text-on-surface placeholder:text-outline/40 transition-colors" 
                    placeholder="1111-2222-3333-4444" 
                    type="text"
                    value={philsysId}
                    onChange={(e) => setPhilsysId(e.target.value)}
                  />
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline/40">fingerprint</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 ml-1">Email Address</label>
                <div className="relative">
                  <input 
                    className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-3 text-on-surface placeholder:text-outline/40 transition-colors" 
                    placeholder="juan@example.com" 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline/40">mail</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 ml-1">Password</label>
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

              <div className="flex items-start gap-3 pt-2">
                <input 
                  className="w-5 h-5 mt-0.5 rounded border-outline-variant bg-surface-container text-primary focus:ring-primary/20 focus:ring-offset-surface-container-low cursor-pointer" 
                  id="agreed" 
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <label className="text-sm text-on-surface-variant cursor-pointer" htmlFor="agreed">
                  I agree to the CivicDirect <a href="#" className="text-primary hover:underline">Terms of Service</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                </label>
              </div>

              <button 
                className="w-full py-4 bg-primary text-on-primary font-bold rounded-xl transition-all hover:brightness-110 active:scale-[0.98] cursor-pointer mt-4" 
                type="submit"
              >
                Create Account
              </button>
            </form>
            
            <footer className="mt-12 text-center">
              <p className="text-sm text-on-surface-variant">
                Already have an account?{' '}
                <Link to="/login" className="text-primary font-bold hover:underline hover:text-primary-fixed-dim">Sign In here</Link>
              </p>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
