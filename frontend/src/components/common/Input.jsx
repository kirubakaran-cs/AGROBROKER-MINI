import React from 'react';

/**
 * Reusable input element wired into the baseline corporate styling engine
 */
export const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  className = '',
  fontMono = false,
  ...props
}) => {
  return (
    <div className={`space-y-1.5 w-full ${className}`}>
      {label && (
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 select-none">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={`w-full px-4 py-2.5 border border-slate-300 bg-slate-50 text-slate-900 rounded-lg text-sm placeholder:text-slate-400 disabled:bg-slate-100 disabled:text-slate-400 transition-all focus:bg-white ${
          fontMono ? 'font-mono' : ''
        }`}
        {...props}
      />
    </div>
  );
};