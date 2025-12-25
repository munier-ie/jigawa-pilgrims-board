import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import Spinner from '../../components/ui/Spinner';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      if (email && password) {
        toast.success("Welcome back!", {
          description: "Login successful. Redirecting to dashboard..."
        });
        navigate('/admin/dashboard');
      } else {
        toast.error("Login Failed", {
          description: "Invalid email or password. Please try again."
        });
      }
    }, 1500);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col antialiased text-[#101815] dark:text-white font-display">
      {/* Navigation Header */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e7eb] dark:border-[#1f3b2e] bg-white dark:bg-[#152a22] px-6 py-4 lg:px-12 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="size-10 flex items-center justify-center rounded-full bg-primary/10 text-primary">
            <span className="material-symbols-outlined text-[24px]">verified_user</span>
          </div>
          <div className="hidden sm:block">
            <h2 className="text-primary-dark dark:text-white text-lg font-bold leading-tight tracking-tight">Jigawa State</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-display">Muslim Pilgrims Welfare Board</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/" className="group flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-transparent hover:bg-background-light dark:hover:bg-background-dark text-primary font-bold text-sm transition-colors duration-200">
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            <span className="truncate hidden sm:block">Back to Home</span>
          </Link>
          <a href="#" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary hover:bg-primary-dark text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 shadow-sm">
            <span className="truncate">Help Center</span>
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col justify-center items-center p-4 md:p-6 lg:p-8">
        <div className="w-full max-w-6xl bg-white dark:bg-[#152a22] rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row min-h-[600px] border border-[#e5e7eb] dark:border-[#1f3b2e]">
          {/* Left Side: Visual Hero */}
          <div className="relative w-full lg:w-1/2 bg-primary-dark flex flex-col justify-between p-8 lg:p-12 text-white overflow-hidden group">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
              <img 
                alt="Aerial view of the Kaaba in Mecca with pilgrims" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXwLyFOwexh8OFrNYSn7NA1ggGUMtrOcTdJLyWF9WklM0z9BZxni0PmRvu56_RUkrGnmcjkuLLAipuvHuU4FL4uPq0bEaZTF-jlQjssVQUBAm9gFKC9W6fWQNKh25D6UvENCMveq94srUEeMYyanm_6xV84OAw8Nhw0B1BLcBMPkSgzSf7I8m2_nhMRSDZltO3afHEUgC04gjws4fbQGcpEJ-_mJkbBq4J51O-uOp-Bx4EsSAdkHvgQvJBoamrG5z_ivbnw-FeV3VL"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/40 to-primary-dark/30 z-0"></div>
            
            {/* Content over image */}
            <div className="relative z-10 pt-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/10 text-xs font-semibold uppercase tracking-wider mb-6">
                <span className="material-symbols-outlined text-[16px]">security</span>
                Secure Portal
              </div>
              <h1 className="text-4xl lg:text-5xl font-black font-serif leading-tight mb-4">
                Digital Operations Center
              </h1>
              <p className="text-lg text-white/90 font-display font-light leading-relaxed max-w-md">
                Streamlining Hajj management for a seamless spiritual journey. Manage pilgrims, flights, and logistics in one unified platform.
              </p>
            </div>
            
            <div className="relative z-10 mt-12 flex items-center gap-3 text-sm font-display text-white/80">
              <span className="material-symbols-outlined">info</span>
              <p>Authorized personnel only. All activities are monitored.</p>
            </div>
          </div>

          {/* Right Side: Login Form */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 lg:p-16 xl:p-20 bg-white dark:bg-[#1a2e26]">
            <div className="w-full max-w-md mx-auto">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-[#101815] dark:text-white mb-2 font-serif">Welcome Back</h2>
                <p className="text-gray-500 dark:text-gray-400">Please enter your credentials to access the admin dashboard.</p>
              </div>
              
              <form onSubmit={handleLogin} className="flex flex-col gap-6">
                {/* Email Input */}
                <div className="flex flex-col gap-2">
                  <label className="text-[#101815] dark:text-gray-200 text-sm font-medium font-display" htmlFor="email">
                    Official Email or Username
                  </label>
                  <div className="relative flex items-center">
                    <input 
                      className="form-input w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#253830] text-[#101815] dark:text-white h-12 px-4 pl-11 focus:border-primary focus:ring-primary dark:focus:border-primary transition-colors text-base" 
                      id="email" 
                      name="email" 
                      placeholder="admin@jigawapilgrims.gov.ng" 
                      required 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <div className="absolute left-3 text-gray-400 dark:text-gray-500 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                  </div>
                </div>

                {/* Password Input */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[#101815] dark:text-gray-200 text-sm font-medium font-display" htmlFor="password">
                      Password
                    </label>
                    <a className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors" href="#">
                      Forgot Password?
                    </a>
                  </div>
                  <div className="relative flex items-center group/pass">
                    <input 
                      className="form-input w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#253830] text-[#101815] dark:text-white h-12 px-4 pl-11 pr-11 focus:border-primary focus:ring-primary dark:focus:border-primary transition-colors text-base" 
                      id="password" 
                      name="password" 
                      placeholder="••••••••••••" 
                      required 
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <div className="absolute left-3 text-gray-400 dark:text-gray-500 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined">lock</span>
                    </div>
                    <button 
                      className="absolute right-3 text-gray-400 dark:text-gray-500 hover:text-primary flex items-center cursor-pointer focus:outline-none" 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white h-12 rounded-lg font-bold text-base transition-all duration-200 shadow-lg shadow-primary/20 mt-2 group/btn disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Spinner light size="sm" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined group-hover/btn:scale-110 transition-transform">login</span>
                      <span>Secure Login</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-700 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Don't have an account? <a className="text-primary font-semibold hover:underline" href="#">Contact Super Admin</a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400 font-display">
          <p>© 2024 Jigawa State Muslim Pilgrims Welfare Board. All rights reserved.</p>
          <div className="flex justify-center gap-4 mt-2">
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <span>•</span>
            <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Login;
