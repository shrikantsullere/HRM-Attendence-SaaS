import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCheck, Eye, EyeOff, Lock, User } from 'lucide-react';
import { motion } from 'framer-motion';
import ReCAPTCHA from "react-google-recaptcha";
import api from '../utils/axios';

import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('');
  const [credentials, setCredentials] = useState({
    userId: '',
    password: ''
  });
  const [captchaToken, setCaptchaToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRoleChange = (newRole) => {
    setRole(newRole);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!captchaToken) {
      setError('Please verify captcha');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await api.post('/login', {
        userId: credentials.userId,
        password: credentials.password,
        role: role,
        captchaToken: captchaToken
      });
      
      const { token, user } = response.data;
      login(user, token);
      
      // Use actual role from DB — not the UI toggle
      const dbRole = user.role?.toLowerCase();
      if (dbRole === 'admin' || dbRole === 'hr' || dbRole === 'masteradmin' || dbRole === 'superadmin') {
        navigate('/admin');
      } else {
        navigate('/employee');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex overflow-hidden">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full flex flex-col md:flex-row min-h-screen"
      >
        {/* Left Side - Illustration/Brand */}
        <div 
          className="md:w-1/2 p-12 flex flex-col justify-between text-white relative overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: "url('/hrm_login_bg.png')" }}
        >
          {/* Subtle gradient to ensure text readability without obstructing the beautiful new background */}
          <div className="absolute inset-0 bg-slate-900/30 mix-blend-multiply z-0"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-slate-900/50 z-0"></div>

          {/* Top Logo & Main Text */}
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-xl border border-white/20">
                <UserCheck size={28} className="text-cyan-400" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-white drop-shadow-md">Kiaan HRM Pro</h1>
            </div>

            <div className="max-w-lg mt-16">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
                Modern Biometric <br /> 
                <span className="text-cyan-400">Attendance System</span>
              </h2>
              <p className="text-slate-200 text-lg drop-shadow-md font-medium">
                Seamlessly manage your workforce with AI-powered face and fingerprint recognition.
              </p>
            </div>
          </div>

          {/* Bottom Avatars */}
          <div className="relative z-10 mt-auto pt-12">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80"
                ].map((url, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-800 bg-slate-200 overflow-hidden shadow-lg">
                    <img src={url} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-slate-800 bg-cyan-500 flex items-center justify-center text-xs font-bold text-slate-900 shadow-lg">
                  +12k
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-200 font-medium drop-shadow-md">Trusted by 500+ <br className="hidden lg:block"/>companies worldwide</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="md:w-1/2 p-8 md:p-12 bg-white flex flex-col justify-center items-center">
          <div className="w-full max-w-md">
            <div className="mb-10">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Welcome Back</h3>
            <p className="text-slate-500">Enter your credentials to access your dashboard</p>
            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className="mt-4 p-3 bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold rounded-xl"
              >
                {error}
              </motion.div>
            )}
          </div>

          <form onSubmit={handleLogin} className="space-y-6" autoComplete="off">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 ml-1">Email / User ID</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <User size={18} />
                </div>
                <input 
                  type="text" 
                  placeholder="Email" 
                  className="input-field pl-12"
                  value={credentials.userId}
                  onChange={(e) => setCredentials({...credentials, userId: e.target.value})}
                  required
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <Lock size={18} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Password" 
                  className="input-field pl-12"
                  value={credentials.password}
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                  required
                  autoComplete="new-password"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="rounded border-slate-300 text-primary focus:ring-primary" />
                <label htmlFor="remember" className="text-sm text-slate-600">Remember me</label>
              </div>
              <a href="#" className="text-sm font-semibold text-primary hover:text-primary-dark">Forgot password?</a>
            </div>

            {/* Role Selection Hidden as requested */}
            {/* <div className="grid grid-cols-2 gap-2 p-1 bg-slate-50 rounded-xl mb-6">
              ...
            </div> */}

            <div className="flex justify-center mb-6">
              <ReCAPTCHA
                sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                onChange={(token) => setCaptchaToken(token)}
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-lg disabled:opacity-50">
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
