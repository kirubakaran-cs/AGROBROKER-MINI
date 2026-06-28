import React from 'react';

/**
 * Standard reusable atomic button structured across consistent corporate UI theme configurations
 */
export const Button = ({ 
  children, 
  type = 'button', 
  variant = 'primary', 
  loading = false, 
  disabled = false, 
  onClick, 
  className = '' 
}) => {
  const variantStyles = {
    primary: 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600 focus:ring-emerald-500/20 disabled:bg-emerald-400',
    secondary: 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300 focus:ring-slate-500/10 disabled:bg-slate-50',
    danger: 'bg-rose-600 hover:bg-rose-700 text-white border-rose-600 focus:ring-rose-500/20 disabled:bg-rose-400',
    warning: 'bg-amber-500 hover:bg-amber-600 text-white border-amber-500 focus:ring-amber-500/20 disabled:bg-amber-400'
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`px-5 py-2.5 border rounded-lg text-sm font-medium tracking-wide transition-all duration-150 inline-flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus:ring-4 disabled:cursor-not-allowed select-none ${variantStyles[variant]} ${className}`}
    >
      {loading ? <div className="w-4 h-4 spinner-ring !border-t-white"></div> : children}
    </button>
  );
};