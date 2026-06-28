import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, Loader2, Sprout, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService.js";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    const tempErrors = {};
    if (!email) {
      tempErrors.email = "Business email address is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Please enter a valid email context string";
    }
    if (!password) {
      tempErrors.password = "Security key password is required";
    } else if (password.length < 6) {
      tempErrors.password = "Password matrix must be at least 6 bounds";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      // Direct pass-through matching legacy authentication context models
     const result = await authService.login(email, password);

localStorage.setItem("agrobroker_token", result.token);

toast.success("Login Successful!");

navigate("/");
    } catch (err) {
      toast.error("Credentials match error. Please verify authentication nodes.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-[#F8FAFC] font-sans antialiased text-slate-800">
      
      {/* 🌾 Left Column: Premium Branding Graphic Illustration Panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#0F172A] relative overflow-hidden flex-col justify-between p-12 text-white border-r border-slate-800">
        {/* Ambient Gradient Glow Layers */}
        <div className="absolute top-[-20%] left-[-20%] w-[500px] h-[500px] rounded-full bg-[#10B981]/15 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#2563EB]/10 blur-[90px] pointer-events-none" />

        {/* Top Header Logo Component */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="h-9 w-9 rounded-[8px] bg-[#10B981] flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <span className="text-white font-bold text-base tracking-tight block">AGROBROKER</span>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block -mt-0.5">Enterprise Suite</span>
          </div>
        </div>

        {/* Middle Value Text Block */}
        <div className="space-y-4 relative z-10 my-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold tracking-tight leading-tight max-w-sm bg-gradient-to-br from-white to-slate-300 bg-clip-text text-transparent"
          >
            Streamlining Commodities Logistics & Ledger Metrics.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-xs font-medium max-w-xs leading-relaxed"
          >
            Access live warehouse scales, certified farmer registry grids, and split order execution desks through a centralized dashboard shell.
          </motion.p>
        </div>

        {/* Bottom Platform Metadata Tracker */}
        <div className="text-[11px] font-mono text-slate-500 relative z-10 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
          Secure Node Cluster Active // Year-2026
        </div>
      </div>

      {/* 🔑 Right Column: Clean White Authentication Form Interface */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-[#F8FAFC]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-[400px] bg-white border border-[#E2E8F0] p-8 rounded-[16px] shadow-xs space-y-6"
        >
          {/* Header Title Information */}
          <div className="space-y-1">
            <h2 className="text-lg font-bold tracking-tight text-slate-900">Sign in to Workspace</h2>
            <p className="text-xs text-slate-400 font-medium">Provide assigned infrastructure profile codes.</p>
          </div>

          {/* Form Action Handler */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email Field with Floating Wrapper Style Logic */}
            <div className="space-y-1 relative">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block pl-0.5">Corporate Email Vector</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: null });
                  }}
                  placeholder="name@agrobroker.in"
                  className={`w-full pl-9 pr-4 py-2 bg-[#F8FAFC] border rounded-[8px] text-xs focus:outline-none text-slate-800 transition-all font-medium ${
                    errors.email ? "border-rose-400 focus:border-rose-500 bg-rose-50/10" : "border-slate-200 focus:border-slate-400 focus:bg-white"
                  }`}
                />
              </div>
              <AnimatePresence mode="wait">
                {errors.email && (
                  <motion.span 
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="text-[10px] font-bold text-[#EF4444] pl-0.5 block"
                  >
                    {errors.email}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Password Field with Toggle Utility Trigger */}
            <div className="space-y-1 relative">
              <div className="flex items-center justify-between px-0.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Security Credentials Key</label>
               <Link
  to="/forgot-password"
  className="text-[10px] font-bold text-[#2563EB] hover:underline cursor-pointer"
>
  Forgot Password?
</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: null });
                  }}
                  placeholder="••••••••••••"
                  className={`w-full pl-9 pr-10 py-2 bg-[#F8FAFC] border rounded-[8px] text-xs focus:outline-none text-slate-800 transition-all font-mono tracking-wide ${
                    errors.password ? "border-rose-400 focus:border-rose-500 bg-rose-50/10" : "border-slate-200 focus:border-slate-400 focus:bg-white"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-0.5 rounded cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
              </div>
              <AnimatePresence mode="wait">
                {errors.password && (
                  <motion.span 
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="text-[10px] font-bold text-[#EF4444] pl-0.5 block"
                  >
                    {errors.password}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Remember Me Toggle Button Row */}
            <div className="flex items-center justify-between pt-1 select-none">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-500 cursor-pointer group">
                <input 
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 bg-slate-50 text-[#10B981] focus:ring-0 focus:ring-offset-0 h-3.5 w-3.5 transition-colors"
                />
                Keep node session persistent
              </label>
            </div>

            {/* Primary Submit Button Action */}
                         {/* Primary Submit Button Action */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-2 px-4 bg-[#0F172A] hover:bg-slate-800 disabled:bg-slate-700 text-white font-bold rounded-[8px] text-xs transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer tracking-wide border border-slate-950"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-slate-400" />
                  Validating Core Access...
                </>
              ) : (
                <>
                  Login to Workspace
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>

            <div className="text-center mt-5">
              <p className="text-sm text-slate-500">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="text-emerald-600 hover:text-emerald-700 font-semibold hover:underline"
                >
                  Create Account
                </button>
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}