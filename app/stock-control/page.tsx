export default function Page() {
  return (
    <div className="p-8">
      
<div className="max-w-7xl mx-auto space-y-8">
{/*  Page Header  */}
<div className="flex items-end justify-between">
<div>
<h2 className="text-3xl font-bold tracking-tight text-on-surface">Stock Control</h2>
<p className="text-on-surface-variant mt-1">Real-time inventory monitoring &amp; warehouse logistics.</p>
</div>
<div className="flex gap-3">
<button className="px-4 py-2 glass-panel hover:bg-white/10 rounded-lg text-sm font-medium flex items-center gap-2 text-on-surface transition-all">
<span className="material-symbols-outlined text-sm">filter_list</span>
                        Filter Views
                    </button>
<button className="px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-bold flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all">
<span className="material-symbols-outlined text-sm">add</span>
                        Manual Entry
                    </button>
</div>
</div>
{/*  Bento Grid - Key Metrics  */}
<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
<div className="glass-panel p-6 rounded-xl flex flex-col justify-between h-40">
<div className="flex justify-between items-start">
<div className="p-2 bg-sky-500/10 rounded-lg">
<span className="material-symbols-outlined text-sky-400">inventory</span>
</div>
<span className="text-xs font-bold text-sky-400/60 uppercase tracking-tighter">Total Stock</span>
</div>
<div>
<div className="text-3xl font-bold">12,482</div>
<div className="text-xs text-on-surface-variant mt-1 flex items-center gap-1">
<span className="material-symbols-outlined text-[12px] text-green-400">trending_up</span>
<span className="text-green-400">+4.2%</span> vs last week
                        </div>
</div>
</div>
<div className="glass-panel p-6 rounded-xl flex flex-col justify-between h-40">
<div className="flex justify-between items-start">
<div className="p-2 bg-error/10 rounded-lg">
<span className="material-symbols-outlined text-error">warning</span>
</div>
<span className="text-xs font-bold text-error/60 uppercase tracking-tighter">Low stock alerts</span>
</div>
<div>
<div className="text-3xl font-bold">28</div>
<div className="text-xs text-on-surface-variant mt-1 flex items-center gap-1">
<span className="material-symbols-outlined text-[12px] text-error">priority_high</span>
<span className="text-error">8 Urgent</span> reorders needed
                        </div>
</div>
</div>
<div className="glass-panel p-6 rounded-xl flex flex-col justify-between h-40">
<div className="flex justify-between items-start">
<div className="p-2 bg-tertiary/10 rounded-lg">
<span className="material-symbols-outlined text-tertiary">rocket_launch</span>
</div>
<span className="text-xs font-bold text-tertiary/60 uppercase tracking-tighter">Velocity</span>
</div>
<div>
<div className="text-3xl font-bold">842</div>
<div className="text-xs text-on-surface-variant mt-1 flex items-center gap-1">
                            Units moved in 24h
                        </div>
</div>
</div>
<div className="glass-panel p-6 rounded-xl flex flex-col justify-between h-40">
<div className="flex justify-between items-start">
<div className="p-2 bg-sky-300/10 rounded-lg">
<span className="material-symbols-outlined text-sky-300">hub</span>
</div>
<span className="text-xs font-bold text-sky-300/60 uppercase tracking-tighter">Turnover Rate</span>
</div>
<div>
<div className="text-3xl font-bold">1.8x</div>
<div className="text-xs text-on-surface-variant mt-1 flex items-center gap-1">
                            Efficiency index: Optimal
                        </div>
</div>
</div>
</div>
{/*  Dashboard Layout: Asymmetric Content  */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
{/*  Main Stock Status (Left & Center Column)  */}
<div className="lg:col-span-2 space-y-8">
{/*  Warehouse Capacity Gauges  */}
<div className="glass-panel p-8 rounded-2xl">
<div className="flex items-center justify-between mb-8">
<h3 className="text-lg font-bold">Warehouse Capacity</h3>
<div className="flex gap-2">
<span className="inline-flex items-center px-2 py-1 rounded bg-slate-900/50 text-[10px] font-bold border border-white/5">NORTH-A</span>
<span className="inline-flex items-center px-2 py-1 rounded bg-slate-900/50 text-[10px] font-bold border border-white/5">SOUTH-B</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-12">
{/*  Gauge 1  */}
<div className="relative flex flex-col items-center">
<div className="w-48 h-48 rounded-full border-8 border-slate-900/80 flex items-center justify-center relative overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-t from-sky-400/20 to-transparent bottom-0 h-[82%] w-full"></div>
<div className="text-center z-10">
<div className="text-4xl font-black text-sky-300">82%</div>
<div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Occupied</div>
</div>
</div>
<p className="mt-4 font-semibold text-sm">Zone Alpha-01 (Frozen)</p>
</div>
{/*  Gauge 2  */}
<div className="relative flex flex-col items-center">
<div className="w-48 h-48 rounded-full border-8 border-slate-900/80 flex items-center justify-center relative overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-t from-tertiary/20 to-transparent bottom-0 h-[45%] w-full"></div>
<div className="text-center z-10">
<div className="text-4xl font-black text-tertiary">45%</div>
<div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Occupied</div>
</div>
</div>
<p className="mt-4 font-semibold text-sm">Zone Gamma-04 (Dry)</p>
</div>
</div>
</div>
{/*  Stock Movements Table  */}
<div className="glass-panel rounded-2xl overflow-hidden">
<div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
<h3 className="text-lg font-bold">Recent Stock Movements</h3>
<button className="text-sky-300 text-xs font-bold uppercase tracking-widest hover:underline">View History</button>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left">
<thead className="bg-slate-900/40 text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">
<tr>
<th className="px-8 py-4">Item &amp; Batch</th>
<th className="px-4 py-4">Action</th>
<th className="px-4 py-4">Qty</th>
<th className="px-4 py-4">Time</th>
<th className="px-8 py-4 text-right">Status</th>
</tr>
</thead>
<tbody className="divide-y divide-white/5">
<tr className="hover:bg-white/[0.02] transition-colors">
<td className="px-8 py-5">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
<span className="material-symbols-outlined text-sky-400">ac_unit</span>
</div>
<div>
<p className="text-sm font-semibold">Cryo-Cell B-02</p>
<p className="text-[10px] text-slate-500">BTH-99420-LX</p>
</div>
</div>
</td>
<td className="px-4 py-5">
<span className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-400 font-medium">Inbound</span>
</td>
<td className="px-4 py-5 text-sm font-mono">+120</td>
<td className="px-4 py-5 text-xs text-slate-500">14:22 PM</td>
<td className="px-8 py-5 text-right">
<span className="text-xs text-sky-300">Verified</span>
</td>
</tr>
<tr className="hover:bg-white/[0.02] transition-colors">
<td className="px-8 py-5">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
<span className="material-symbols-outlined text-tertiary">package_2</span>
</div>
<div>
<p className="text-sm font-semibold">Standard Pallet E4</p>
<p className="text-[10px] text-slate-500">BTH-44112-X</p>
</div>
</div>
</td>
<td className="px-4 py-5">
<span className="text-xs px-2 py-1 rounded bg-error/10 text-error font-medium">Outbound</span>
</td>
<td className="px-4 py-5 text-sm font-mono">-42</td>
<td className="px-4 py-5 text-xs text-slate-500">13:05 PM</td>
<td className="px-8 py-5 text-right">
<span className="text-xs text-sky-300">Processing</span>
</td>
</tr>
<tr className="hover:bg-white/[0.02] transition-colors">
<td className="px-8 py-5">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
<span className="material-symbols-outlined text-sky-400">medical_services</span>
</div>
<div>
<p className="text-sm font-semibold">Medi-Kit Grade A</p>
<p className="text-[10px] text-slate-500">BTH-00827-Z</p>
</div>
</div>
</td>
<td className="px-4 py-5">
<span className="text-xs px-2 py-1 rounded bg-blue-500/10 text-blue-400 font-medium">Transfer</span>
</td>
<td className="px-4 py-5 text-sm font-mono">300</td>
<td className="px-4 py-5 text-xs text-slate-500">11:14 AM</td>
<td className="px-8 py-5 text-right">
<span className="text-xs text-sky-300">In Transit</span>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
{/*  Alerts & Sidebar Info (Right Column)  */}
<div className="space-y-8">
{/*  Critical Low Stock Alerts  */}
<div className="glass-panel-elevated p-6 rounded-2xl border-error/20">
<div className="flex items-center gap-2 mb-6">
<span className="material-symbols-outlined text-error">emergency_home</span>
<h3 className="text-lg font-bold">Priority Alerts</h3>
</div>
<div className="space-y-4">
<div className="p-4 rounded-xl bg-error/5 border border-error/20 space-y-2">
<div className="flex justify-between items-start">
<span className="text-sm font-bold">Liquid Nitrogen Tanks</span>
<span className="text-[10px] bg-error text-on-error px-1.5 py-0.5 rounded font-black">CRITICAL</span>
</div>
<div className="w-full bg-slate-900 rounded-full h-1.5">
<div className="bg-error h-1.5 rounded-full" style={{"width":"12%"}}></div>
</div>
<p className="text-xs text-slate-400">Current: 2 units | Min: 15 units</p>
<button className="w-full mt-2 py-2 bg-error/20 text-error text-[10px] font-bold uppercase rounded-lg hover:bg-error/30 transition-all">Reorder Now</button>
</div>
<div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-2">
<div className="flex justify-between items-start">
<span className="text-sm font-bold">Solar Flare Shielding</span>
<span className="text-[10px] bg-amber-500 text-black px-1.5 py-0.5 rounded font-black">WARNING</span>
</div>
<div className="w-full bg-slate-900 rounded-full h-1.5">
<div className="bg-amber-500 h-1.5 rounded-full" style={{"width":"28%"}}></div>
</div>
<p className="text-xs text-slate-400">Current: 42 units | Min: 60 units</p>
</div>
</div>
</div>
{/*  Warehouse Map Overview  */}
<div className="glass-panel p-6 rounded-2xl overflow-hidden h-72 relative group">
<div className="absolute inset-0 opacity-40 mix-blend-overlay">
<img className="w-full h-full object-cover" data-alt="blueprint styled technical illustration of a warehouse floor plan with blue and white glowing lines on dark background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJ8oGIfPIrW1v7ybWu_IMVVSadwlrGdnDOiI39BiBidHhdAdcTTGd1_dwA-8ikwxYLFIkq9unUPtSFQrMA0aNOFBTZDyrZz5AZ5UXIBEk2XNVwjyy_HnCggoe675QXki01w4IztjYghIUJOQn36HyzwpCWZaxH9Ghjypzmi8Eff9FakKzgN1blt4sUBsPvfUDgpzGvwBLiI1xoKfoNlAk4KXXzUEvDNPAVjifYvQ9X7Z0Ujr18IEi9zITzDg0sUtT_X_NvQGqFU77n"/>
</div>
<div className="relative z-10">
<div className="flex items-center justify-between mb-4">
<h3 className="text-sm font-bold uppercase tracking-widest">Zone Map</h3>
<span className="material-symbols-outlined text-sky-300">fullscreen</span>
</div>
<div className="space-y-3">
<div className="flex items-center gap-3">
<div className="w-2 h-2 rounded-full bg-green-400"></div>
<span className="text-xs">Zone A: High Efficiency</span>
</div>
<div className="flex items-center gap-3">
<div className="w-2 h-2 rounded-full bg-sky-400"></div>
<span className="text-xs">Zone B: Loading Bays Clear</span>
</div>
<div className="flex items-center gap-3">
<div className="w-2 h-2 rounded-full bg-error"></div>
<span className="text-xs">Zone C: Bottleneck Detected</span>
</div>
</div>
</div>
<div className="absolute bottom-4 left-4 right-4 z-10">
<button className="w-full py-2 glass-panel-elevated text-xs font-bold rounded-lg group-hover:bg-sky-400 group-hover:text-black transition-all">Optimize Routes</button>
</div>
</div>
{/*  Environmental Controls  */}
<div className="glass-panel p-6 rounded-2xl">
<h3 className="text-sm font-bold uppercase tracking-widest mb-4">Environment Stats</h3>
<div className="grid grid-cols-2 gap-4">
<div className="p-3 bg-slate-900/50 rounded-xl border border-white/5">
<p className="text-[10px] text-slate-500 font-bold uppercase">Temp</p>
<p className="text-xl font-bold">-18.4°C</p>
</div>
<div className="p-3 bg-slate-900/50 rounded-xl border border-white/5">
<p className="text-[10px] text-slate-500 font-bold uppercase">Humidity</p>
<p className="text-xl font-bold">12%</p>
</div>
</div>
</div>
</div>
</div>
</div>

    </div>
  );
}
