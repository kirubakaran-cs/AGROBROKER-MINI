import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Users, Store, Landmark, ArrowUpRight, ArrowDownRight, 
  TrendingUp, CircleAlert, Plus, Layers, Wallet, Activity
} from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar 
} from "recharts";

// Premium Mock Data matching your exact visual targets
const revenueProfitData = [
  { name: "Jan", Revenue: 950000, Profit: 250000 },
  { name: "Feb", Revenue: 420000, Profit: 180000 },
  { name: "Mar", Revenue: 310000, Profit: 120000 },
  { name: "Apr", Revenue: 810000, Profit: 340000 },
  { name: "May", Revenue: 580000, Profit: 210000 },
  { name: "Jun", Revenue: 320000, Profit: 140000 },
  { name: "Jul", Revenue: 460000, Profit: 190000 },
  { name: "Aug", Revenue: 280000, Profit: 90000 },
  { name: "Sep", Revenue: 880000, Profit: 364203 },
];

const salesByCropData = [
  { crop: "Wheat", sales: 180 },
  { crop: "Rice", sales: 460 },
  { crop: "Mustard", sales: 480 },
  { crop: "Maize", sales: 320 },
  { crop: "Soybean", sales: 440 },
  { crop: "Cotton", sales: 520 },
  { crop: "Pulses", sales: 580 },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-6 lg:p-8 bg-[#F8FAFC] min-h-screen space-y-8 font-sans">
      
      {/* Top action row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time overview of brokerage operations</p>
        </div>
       <motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  onClick={() => navigate("/transactions")}
  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#10B981] hover:bg-emerald-600 text-white font-semibold rounded-[12px] text-sm transition-all shadow-md shadow-emerald-500/10 cursor-pointer self-start sm:self-auto"
>
  <Plus className="h-4 w-4" />
  New Transaction
</motion.button>
      </div>

      {/* Analytics Kpi Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <KpiCard 
          title="Total Farmers" 
          value="48" 
          subtext="+12 this month" 
          isPositive={true}
          icon={<Users className="h-5 w-5 text-[#10B981]" />}
          iconBg="bg-emerald-50"
        />
        <KpiCard 
          title="Total Wholesalers" 
          value="32" 
          subtext="+4 this month" 
          isPositive={true}
          icon={<Store className="h-5 w-5 text-[#2563EB]" />}
          iconBg="bg-blue-50"
        />
        <KpiCard 
          title="Today's Transactions" 
          value="2" 
          subtext="+8% vs yesterday" 
          isPositive={true}
          icon={<Activity className="h-5 w-5 text-[#22C55E]" />}
          iconBg="bg-green-50"
        />
        <KpiCard 
          title="Revenue (YTD)" 
          value="₹1,45,67,913" 
          subtext="+18.2%" 
          isPositive={true}
          icon={<Landmark className="h-5 w-5 text-emerald-600" />}
          iconBg="bg-emerald-50"
        />
        <KpiCard 
          title="Profit" 
          value="₹3,64,203" 
          subtext="+9.4%" 
          isPositive={true}
          icon={<TrendingUp className="h-5 w-5 text-emerald-500" />}
          iconBg="bg-emerald-50"
        />
        <KpiCard 
          title="Pending Payments" 
          value="₹12,47,000" 
          subtext="Action required" 
          isPositive={false}
          icon={<Wallet className="h-5 w-5 text-[#F59E0B]" />}
          iconBg="bg-amber-50"
        />
        <KpiCard 
          title="Inventory Value" 
          value="₹2,84,60,445" 
          subtext="Across 4 warehouses" 
          isPositive={true}
          icon={<Layers className="h-5 w-5 text-blue-600" />}
          iconBg="bg-blue-50"
        />
        <KpiCard 
          title="Active Today" 
          value="38" 
          subtext="users online" 
          isPositive={true}
          icon={<Activity className="h-5 w-5 text-emerald-400" />}
          iconBg="bg-emerald-50"
        />
      </div>

      {/* Chart Section Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Area Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-[16px] border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900">Revenue & Profit</h3>
              <p className="text-xs text-slate-500">Monthly performance overview</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-md text-slate-600">YTD</span>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueProfitData} margin={{ top: 10, right: 5, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip 
                  formatter={(value) => [`₹${value.toLocaleString('en-IN')}`]}
                  contentStyle={{ background: "#0F172A", borderRadius: "12px", color: "#FFF", fontSize: "12px", border: "none" }} 
                />
                <Area type="monotone" dataKey="Revenue" stroke="#10B981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart Block */}
        <div className="bg-white p-6 rounded-[16px] border border-[#E2E8F0] shadow-sm">
          <div className="mb-6">
            <h3 className="text-base font-bold text-slate-900">Sales by Crop</h3>
            <p className="text-xs text-slate-500">Distribution performance analytics</p>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByCropData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="crop" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ background: "#0F172A", borderRadius: "12px", color: "#FFF", fontSize: "12px", border: "none" }} />
                <Bar dataKey="sales" fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}

// Micro KPI Card sub-component
function KpiCard({ title, value, subtext, isPositive, icon, iconBg }) {
  return (
    <motion.div 
      whileHover={{ y: -3 }}
      className="bg-white p-5 rounded-[16px] border border-[#E2E8F0] shadow-xs flex justify-between items-start transition-all"
    >
      <div className="space-y-2.5">
        <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">{title}</span>
        <h2 className="text-2xl font-bold tracking-tight text-slate-800">{value}</h2>
        <div className="flex items-center gap-1">
          {isPositive ? (
            <span className="text-xs font-medium text-[#22C55E] flex items-center">{subtext}</span>
          ) : (
            <span className="text-xs font-medium text-[#F59E0B] flex items-center gap-1">
              <CircleAlert className="h-3 w-3" /> {subtext}
            </span>
          )}
        </div>
      </div>
      <div className={`p-2.5 ${iconBg} rounded-[12px] border border-white/50 shadow-xs`}>
        {icon}
      </div>
    </motion.div>
  );
}