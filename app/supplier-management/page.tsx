export default function Page() {
  return (
    <>
      <div className="p-8">
{/*  Header Section  */}
<div className="flex justify-between items-end mb-8">
<div>
<h2 className="text-3xl font-bold tracking-tight text-white">Supplier Directory</h2>
<p className="text-slate-400 mt-2">Manage 48 global partners and vendor relationships</p>
</div>
<div className="flex gap-3">
<button className="glass-card px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 text-slate-300 hover:text-white hover:bg-white/10 transition-all">
<span className="material-symbols-outlined text-lg">filter_list</span>
                        Filters
                    </button>
<button className="bg-primary-container/40 border border-primary text-primary px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-primary-container/60 transition-all glow-subtle">
<span className="material-symbols-outlined text-lg">person_add</span>
                        Onboard Supplier
                    </button>
</div>
</div>
{/*  Bento Grid of Suppliers  */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{/*  Supplier Card 1  */}
<div className="glass-card rounded-xl p-6 glow-subtle group hover:border-sky-300/30 transition-all duration-500">
<div className="flex justify-between items-start mb-6">
<div className="w-12 h-12 rounded-lg bg-sky-400/10 flex items-center justify-center border border-sky-400/20">
<span className="material-symbols-outlined text-sky-300">precision_manufacturing</span>
</div>
<div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-md">
<span className="material-symbols-outlined text-xs text-yellow-400" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="text-xs font-bold text-slate-200">4.9</span>
</div>
</div>
<h3 className="text-lg font-bold text-white mb-1">Arctic Components Ltd.</h3>
<div className="flex items-center gap-2 text-slate-500 text-xs mb-4">
<span className="material-symbols-outlined text-sm">location_on</span>
                        Oslo, Norway
                    </div>
<div className="space-y-4">
<div className="flex justify-between items-center text-sm">
<span className="text-slate-400">Contact</span>
<span className="text-sky-200 font-medium">Erik Vang</span>
</div>
<div className="flex justify-between items-center text-sm">
<span className="text-slate-400">Last Order</span>
<span className="text-slate-200">Oct 12, 2023</span>
</div>
<div className="pt-2">
<div className="flex flex-wrap gap-2">
<span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded bg-sky-950/40 text-sky-400 border border-sky-400/20">Hardware</span>
<span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded bg-sky-950/40 text-sky-400 border border-sky-400/20">Cooling</span>
</div>
</div>
</div>
<div className="mt-6 pt-6 border-t border-white/5 flex gap-3">
<button className="flex-1 text-center py-2 text-xs font-semibold text-slate-400 bg-white/5 rounded hover:text-white hover:bg-white/10 transition-all">Details</button>
<button className="flex-1 text-center py-2 text-xs font-semibold text-sky-300 bg-sky-400/10 rounded border border-sky-400/20 hover:bg-sky-400/20 transition-all">New Order</button>
</div>
</div>
{/*  Supplier Card 2  */}
<div className="glass-card rounded-xl p-6 glow-subtle group hover:border-sky-300/30 transition-all duration-500">
<div className="flex justify-between items-start mb-6">
<div className="w-12 h-12 rounded-lg bg-tertiary-container/30 flex items-center justify-center border border-tertiary/20">
<span className="material-symbols-outlined text-tertiary">science</span>
</div>
<div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-md">
<span className="material-symbols-outlined text-xs text-yellow-400" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="text-xs font-bold text-slate-200">4.7</span>
</div>
</div>
<h3 className="text-lg font-bold text-white mb-1">CryoSynth Polymers</h3>
<div className="flex items-center gap-2 text-slate-500 text-xs mb-4">
<span className="material-symbols-outlined text-sm">location_on</span>
                        Munich, Germany
                    </div>
<div className="space-y-4">
<div className="flex justify-between items-center text-sm">
<span className="text-slate-400">Contact</span>
<span className="text-sky-200 font-medium">Elena Fischer</span>
</div>
<div className="flex justify-between items-center text-sm">
<span className="text-slate-400">Last Order</span>
<span className="text-slate-200">Sep 28, 2023</span>
</div>
<div className="pt-2">
<div className="flex flex-wrap gap-2">
<span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded bg-tertiary-container/20 text-tertiary border border-tertiary/20">Synthetics</span>
<span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded bg-tertiary-container/20 text-tertiary border border-tertiary/20">Insulation</span>
</div>
</div>
</div>
<div className="mt-6 pt-6 border-t border-white/5 flex gap-3">
<button className="flex-1 text-center py-2 text-xs font-semibold text-slate-400 bg-white/5 rounded hover:text-white hover:bg-white/10 transition-all">Details</button>
<button className="flex-1 text-center py-2 text-xs font-semibold text-sky-300 bg-sky-400/10 rounded border border-sky-400/20 hover:bg-sky-400/20 transition-all">New Order</button>
</div>
</div>
{/*  Supplier Card 3  */}
<div className="glass-card rounded-xl p-6 glow-subtle group hover:border-sky-300/30 transition-all duration-500">
<div className="flex justify-between items-start mb-6">
<div className="w-12 h-12 rounded-lg bg-sky-400/10 flex items-center justify-center border border-sky-400/20">
<span className="material-symbols-outlined text-sky-300">cable</span>
</div>
<div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-md">
<span className="material-symbols-outlined text-xs text-yellow-400" style={{"fontVariationSettings":"'FILL' 1"}}>star_half</span>
<span className="text-xs font-bold text-slate-200">4.2</span>
</div>
</div>
<h3 className="text-lg font-bold text-white mb-1">Nexus Flow Systems</h3>
<div className="flex items-center gap-2 text-slate-500 text-xs mb-4">
<span className="material-symbols-outlined text-sm">location_on</span>
                        Singapore
                    </div>
<div className="space-y-4">
<div className="flex justify-between items-center text-sm">
<span className="text-slate-400">Contact</span>
<span className="text-sky-200 font-medium">Chen Wei</span>
</div>
<div className="flex justify-between items-center text-sm">
<span className="text-slate-400">Last Order</span>
<span className="text-slate-200">Oct 05, 2023</span>
</div>
<div className="pt-2">
<div className="flex flex-wrap gap-2">
<span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded bg-sky-950/40 text-sky-400 border border-sky-400/20">Electronics</span>
<span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded bg-sky-950/40 text-sky-400 border border-sky-400/20">Sensors</span>
</div>
</div>
</div>
<div className="mt-6 pt-6 border-t border-white/5 flex gap-3">
<button className="flex-1 text-center py-2 text-xs font-semibold text-slate-400 bg-white/5 rounded hover:text-white hover:bg-white/10 transition-all">Details</button>
<button className="flex-1 text-center py-2 text-xs font-semibold text-sky-300 bg-sky-400/10 rounded border border-sky-400/20 hover:bg-sky-400/20 transition-all">New Order</button>
</div>
</div>
{/*  Supplier Card 4  */}
<div className="glass-card rounded-xl p-6 glow-subtle group hover:border-sky-300/30 transition-all duration-500">
<div className="flex justify-between items-start mb-6">
<div className="w-12 h-12 rounded-lg bg-sky-400/10 flex items-center justify-center border border-sky-400/20">
<span className="material-symbols-outlined text-sky-300">shield</span>
</div>
<div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-md">
<span className="material-symbols-outlined text-xs text-yellow-400" style={{"fontVariationSettings":"'FILL' 1"}}>star</span>
<span className="text-xs font-bold text-slate-200">5.0</span>
</div>
</div>
<h3 className="text-lg font-bold text-white mb-1">Titan Alloy Works</h3>
<div className="flex items-center gap-2 text-slate-500 text-xs mb-4">
<span className="material-symbols-outlined text-sm">location_on</span>
                        Pittsburgh, USA
                    </div>
<div className="space-y-4">
<div className="flex justify-between items-center text-sm">
<span className="text-slate-400">Contact</span>
<span className="text-sky-200 font-medium">Sarah Miller</span>
</div>
<div className="flex justify-between items-center text-sm">
<span className="text-slate-400">Last Order</span>
<span className="text-slate-200">Aug 21, 2023</span>
</div>
<div className="pt-2">
<div className="flex flex-wrap gap-2">
<span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded bg-sky-950/40 text-sky-400 border border-sky-400/20">Raw Metal</span>
<span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded bg-sky-950/40 text-sky-400 border border-sky-400/20">Chassis</span>
</div>
</div>
</div>
<div className="mt-6 pt-6 border-t border-white/5 flex gap-3">
<button className="flex-1 text-center py-2 text-xs font-semibold text-slate-400 bg-white/5 rounded hover:text-white hover:bg-white/10 transition-all">Details</button>
<button className="flex-1 text-center py-2 text-xs font-semibold text-sky-300 bg-sky-400/10 rounded border border-sky-400/20 hover:bg-sky-400/20 transition-all">New Order</button>
</div>
</div>
{/*  Stats/Visual Card  */}
<div className="glass-card-elevated rounded-xl p-1 md:col-span-2 overflow-hidden relative group">
<div className="absolute inset-0 z-0 opacity-30">
<div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-transparent"></div>
</div>
<div className="relative z-10 flex flex-col md:flex-row h-full">
<div className="p-8 md:w-1/2 flex flex-col justify-center">
<span className="text-sky-400 text-xs font-bold uppercase tracking-widest mb-2">Performance Analytics</span>
<h3 className="text-2xl font-bold text-white mb-4">Supplier Fulfillment Rate</h3>
<p className="text-slate-400 text-sm mb-6 leading-relaxed">Average fulfillment across all vendors has increased by 12% this quarter. Arctic Components remains our top-tier performer with 99.8% uptime.</p>
<div className="flex gap-8">
<div>
<p className="text-3xl font-bold text-sky-300">96.4%</p>
<p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Avg. Reliability</p>
</div>
<div>
<p className="text-3xl font-bold text-tertiary">3.2 Days</p>
<p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Avg. Lead Time</p>
</div>
</div>
</div>
<div className="md:w-1/2 h-48 md:h-full min-h-[200px] bg-slate-900/50 relative">
<img alt="Modern warehouse logistics" className="w-full h-full object-cover opacity-60 mix-blend-overlay grayscale hover:grayscale-0 transition-all duration-700" data-alt="cinematic shot of a high-tech automated warehouse with rows of inventory and blue industrial lighting reflecting on polished concrete floor" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1GtFxWnps9SEp936cW5jDcEiqcHn376YVVkmQObdmAFXxuBRyaAR1m7J_s2USGrs3H_XF9BopI0NsKn9yHxKxrobk6iCvy1xYCx6HHxt6ZKvtQfoYiMrk6sBOd-V-54-fr4mkOaBrt7-vQANme4bpwaqfwP0B1fgREq5Nz0K76ghvZYrtWHeZvcd31zZnA91KFJWoMZVPMHT320aZsiCsqcLUCrldodqmGYjIxZY0cYz-icsbtQQtydb8DseXQMCqjBbL5mnX1lOC"/>
<div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-slate-950/80"></div>
</div>
</div>
</div>
</div>
{/*  Detailed List Layout (Asymmetric Pattern)  */}
<div className="mt-12">
<div className="flex items-center justify-between mb-6">
<h3 className="text-xl font-bold text-white">Recent Vendor Activity</h3>
<a className="text-sky-400 text-sm font-medium hover:underline" href="#">View All History</a>
</div>
<div className="glass-card rounded-xl overflow-hidden">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-white/5 border-b border-white/5">
<th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Vendor</th>
<th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
<th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Active Contracts</th>
<th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Volume (MTD)</th>
<th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-white/5">
<tr className="hover:bg-white/5 transition-colors">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded bg-sky-900/30 flex items-center justify-center text-sky-400 font-bold text-xs">AC</div>
<div>
<p className="text-sm font-semibold text-white">Arctic Components</p>
<p className="text-[10px] text-slate-500">Last seen: 2h ago</p>
</div>
</div>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/10 text-green-400 border border-green-500/20 uppercase tracking-tighter">Verified</span>
</td>
<td className="px-6 py-4 text-sm text-slate-300">14 Active</td>
<td className="px-6 py-4">
<div className="w-full max-w-[100px] bg-white/5 h-1 rounded-full overflow-hidden">
<div className="bg-sky-400 h-full w-[85%]"></div>
</div>
</td>
<td className="px-6 py-4 text-right">
<button className="text-slate-500 hover:text-sky-300 transition-colors">
<span className="material-symbols-outlined">more_vert</span>
</button>
</td>
</tr>
<tr className="hover:bg-white/5 transition-colors">
<td className="px-6 py-4">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded bg-tertiary-container/30 flex items-center justify-center text-tertiary font-bold text-xs">CP</div>
<div>
<p className="text-sm font-semibold text-white">CryoSynth Polymers</p>
<p className="text-[10px] text-slate-500">Last seen: 1d ago</p>
</div>
</div>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-tighter">Review Pending</span>
</td>
<td className="px-6 py-4 text-sm text-slate-300">6 Active</td>
<td className="px-6 py-4">
<div className="w-full max-w-[100px] bg-white/5 h-1 rounded-full overflow-hidden">
<div className="bg-tertiary h-full w-[42%]"></div>
</div>
</td>
<td className="px-6 py-4 text-right">
<button className="text-slate-500 hover:text-sky-300 transition-colors">
<span className="material-symbols-outlined">more_vert</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>

    </>
  );
}
