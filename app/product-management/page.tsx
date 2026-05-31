export default function Page() {
  return (
    <>
      <div className="p-8">
{/*  Header Section  */}
<div className="flex justify-between items-end mb-8">
<div>
<h2 className="text-3xl font-bold tracking-tight text-on-surface mb-2">Product Catalog</h2>
<p className="text-on-surface-variant">Manage your inventory, pricing, and stock levels across all categories.</p>
</div>
<div className="flex gap-3">
<button className="px-4 py-2 glass-panel hover:bg-white/5 text-sm font-medium rounded-lg flex items-center gap-2 transition-all">
<span className="material-symbols-outlined text-lg">filter_list</span>
                        Filters
                    </button>
<button className="px-4 py-2 glass-panel hover:bg-white/5 text-sm font-medium rounded-lg flex items-center gap-2 transition-all">
<span className="material-symbols-outlined text-lg">file_download</span>
                        Export
                    </button>
<button className="px-4 py-2 bg-primary text-on-primary text-sm font-bold rounded-lg flex items-center gap-2 transition-all hover:brightness-110 active:scale-95">
<span className="material-symbols-outlined text-lg">add</span>
                        New Product
                    </button>
</div>
</div>
{/*  Dashboard Stats Summary (Bento Style)  */}
<div className="grid grid-cols-4 gap-6 mb-8">
<div className="glass-panel p-6 rounded-xl flex flex-col justify-between">
<div className="flex justify-between items-start">
<span className="material-symbols-outlined text-primary p-2 bg-primary/10 rounded-lg">inventory</span>
<span className="text-xs font-bold text-primary">+12%</span>
</div>
<div className="mt-4">
<p className="text-sm text-on-surface-variant">Total Products</p>
<h4 className="text-2xl font-bold text-on-surface">1,284</h4>
</div>
</div>
<div className="glass-panel p-6 rounded-xl flex flex-col justify-between">
<div className="flex justify-between items-start">
<span className="material-symbols-outlined text-tertiary p-2 bg-tertiary/10 rounded-lg">warning</span>
<span className="text-xs font-bold text-error">Low Stock</span>
</div>
<div className="mt-4">
<p className="text-sm text-on-surface-variant">Alerts</p>
<h4 className="text-2xl font-bold text-on-surface">24 Items</h4>
</div>
</div>
<div className="glass-panel p-6 rounded-xl flex flex-col justify-between">
<div className="flex justify-between items-start">
<span className="material-symbols-outlined text-sky-400 p-2 bg-sky-400/10 rounded-lg">trending_up</span>
<span className="text-xs font-bold text-primary">+5.4%</span>
</div>
<div className="mt-4">
<p className="text-sm text-on-surface-variant">Inventory Value</p>
<h4 className="text-2xl font-bold text-on-surface">$142.5k</h4>
</div>
</div>
<div className="glass-panel-elevated p-6 rounded-xl flex flex-col justify-between border-primary/20 shadow-[0_0_20px_rgba(125,211,252,0.1)]">
<div className="flex justify-between items-start">
<span className="material-symbols-outlined text-primary p-2 bg-primary/20 rounded-lg">local_shipping</span>
<span className="text-xs font-bold text-primary">In Transit</span>
</div>
<div className="mt-4">
<p className="text-sm text-on-surface-variant">Incoming Shipments</p>
<h4 className="text-2xl font-bold text-on-surface">8 Orders</h4>
</div>
</div>
</div>
{/*  Table Container  */}
<div className="glass-panel rounded-xl overflow-hidden">
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead>
<tr className="border-b border-white/5 bg-white/5">
<th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Product Info</th>
<th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">SKU</th>
<th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Category</th>
<th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider text-right">Price</th>
<th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider text-center">Stock</th>
<th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Status</th>
<th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-white/5">
{/*  Row 1  */}
<tr className="hover:bg-white/5 transition-colors group">
<td className="px-6 py-4">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 group-hover:border-primary/40 transition-colors">
<img alt="Product shoe" className="w-full h-full object-cover" data-alt="studio shot of a high-performance bright red running shoe on a dark reflective surface with blue accent lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTR-6esjeLtqSOwg2Dog2PCpQfh5vk04A63KZkmRDNW5SdeMAz-rzkqOXJw-Vrugnp1WZ613WUVkrpmJTsR-itYG0Jf_rXgJBvlrT1b1wfyaVr9bh3n04LkoIUyob3VJm72ePXSx9aY6KwpUhjJyG0ID1xi9bzx5owjSeswd7BUk5S7llbh7hfJIcVLCFiz1bWsTof7XBGEzRjzBUHirf4_tknKqFs070trYzQPSk8U4_CDmcxfepBGpdD_fu3J-6vu4OkDWea8a-e"/>
</div>
<div>
<p className="text-sm font-semibold text-on-surface">Apex Runner Gen-4</p>
<p className="text-xs text-on-surface-variant">Industrial Series</p>
</div>
</div>
</td>
<td className="px-6 py-4 text-sm font-mono text-primary/80">SKU-2941-X</td>
<td className="px-6 py-4 text-sm text-on-surface-variant">Footwear / Athletic</td>
<td className="px-6 py-4 text-sm font-semibold text-on-surface text-right">$189.99</td>
<td className="px-6 py-4 text-center">
<span className="text-sm font-bold text-on-surface">142</span>
<div className="w-16 h-1 bg-white/10 rounded-full mt-1 mx-auto overflow-hidden">
<div className="w-[75%] h-full bg-primary"></div>
</div>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                        In Stock
                                    </span>
</td>
<td className="px-6 py-4 text-right">
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">edit</span>
</button>
<button className="p-2 text-on-surface-variant hover:text-error transition-colors">
<span className="material-symbols-outlined">delete</span>
</button>
</td>
</tr>
{/*  Row 2  */}
<tr className="hover:bg-white/5 transition-colors group">
<td className="px-6 py-4">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 group-hover:border-primary/40 transition-colors">
<img alt="Minimalist watch" className="w-full h-full object-cover" data-alt="minimalist matte white smartwatch on a dark grey stone surface with soft overcast natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHHfX4y9vZ3ZoWhxbG83wWUBlYn_Z-uFZgpZbbAB4NDg4UMvRGQaxNz4wYNPhSwdZWrTbCaBJmOe457jIYhPHupJXvu4jKSYbx0rg--U6-_mGl34EptyljdqMwv_eKwfMI6XZWYfyAYIJPvfukEvVLHH86Mqzxwstqj55nlFEgnKK3WTXSMFviJVD_g9_anOVj_vT8LQz1FwUA_o-pSs-nuVCLPW33J8UBx7wxBMe1tjqr7NzxuJSHn2-3_cYTYmt4b0waj1X36RwC"/>
</div>
<div>
<p className="text-sm font-semibold text-on-surface">Vantage Smartwatch v2</p>
<p className="text-xs text-on-surface-variant">Wearables</p>
</div>
</div>
</td>
<td className="px-6 py-4 text-sm font-mono text-primary/80">SKU-8820-W</td>
<td className="px-6 py-4 text-sm text-on-surface-variant">Electronics / Tech</td>
<td className="px-6 py-4 text-sm font-semibold text-on-surface text-right">$249.00</td>
<td className="px-6 py-4 text-center">
<span className="text-sm font-bold text-error">12</span>
<div className="w-16 h-1 bg-white/10 rounded-full mt-1 mx-auto overflow-hidden">
<div className="w-[15%] h-full bg-error"></div>
</div>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-error/10 text-error border border-error/20">
                                        Low Stock
                                    </span>
</td>
<td className="px-6 py-4 text-right">
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">edit</span>
</button>
<button className="p-2 text-on-surface-variant hover:text-error transition-colors">
<span className="material-symbols-outlined">delete</span>
</button>
</td>
</tr>
{/*  Row 3  */}
<tr className="hover:bg-white/5 transition-colors group">
<td className="px-6 py-4">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 group-hover:border-primary/40 transition-colors">
<img alt="Black headphones" className="w-full h-full object-cover" data-alt="professional studio headphones on a dark background with blue and violet neon rim lighting and ethereal atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUNvphjFEb-OrLX-3AFz8jpBBpDIcV93VqPv4U4dMvoJX_So4WYM6QI8JuZgrxXkiiTyfuIg56VsbKysQeEXoVKdTVvRwXxd9ur-1vpVKv-DI_ozMk4M9O-U9DcuSCphN32kzP8L1aXLCZgEzFMwy4fm-fGyNC7sei0pTNvJL6N5zfzvvPhOh6IeSzOhyyh3wa4C3SmZn1ZC76-2KOvTOBtXX2cVuVcD7UTcGALmJZeEDFkLFsGi5X1nj5xCU1-X3qqCsMtT0dkntj"/>
</div>
<div>
<p className="text-sm font-semibold text-on-surface">Sonic Bloom Over-Ear</p>
<p className="text-xs text-on-surface-variant">Audio Gear</p>
</div>
</div>
</td>
<td className="px-6 py-4 text-sm font-mono text-primary/80">SKU-1155-H</td>
<td className="px-6 py-4 text-sm text-on-surface-variant">Electronics / Audio</td>
<td className="px-6 py-4 text-sm font-semibold text-on-surface text-right">$320.00</td>
<td className="px-6 py-4 text-center">
<span className="text-sm font-bold text-on-surface">58</span>
<div className="w-16 h-1 bg-white/10 rounded-full mt-1 mx-auto overflow-hidden">
<div className="w-[45%] h-full bg-primary"></div>
</div>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                        In Stock
                                    </span>
</td>
<td className="px-6 py-4 text-right">
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">edit</span>
</button>
<button className="p-2 text-on-surface-variant hover:text-error transition-colors">
<span className="material-symbols-outlined">delete</span>
</button>
</td>
</tr>
{/*  Row 4  */}
<tr className="hover:bg-white/5 transition-colors group opacity-50">
<td className="px-6 py-4">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 group-hover:border-primary/40 transition-colors bg-slate-900 flex items-center justify-center">
<span className="material-symbols-outlined text-on-surface-variant">image_not_supported</span>
</div>
<div>
<p className="text-sm font-semibold text-on-surface">Zenith Mechanical Keyboard</p>
<p className="text-xs text-on-surface-variant">Office / Peripherals</p>
</div>
</div>
</td>
<td className="px-6 py-4 text-sm font-mono text-primary/80">SKU-5401-K</td>
<td className="px-6 py-4 text-sm text-on-surface-variant">Hardware</td>
<td className="px-6 py-4 text-sm font-semibold text-on-surface text-right">$145.50</td>
<td className="px-6 py-4 text-center">
<span className="text-sm font-bold text-on-surface-variant">0</span>
<div className="w-16 h-1 bg-white/10 rounded-full mt-1 mx-auto overflow-hidden">
<div className="w-0 h-full bg-slate-400"></div>
</div>
</td>
<td className="px-6 py-4">
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-400/10 text-slate-400 border border-slate-400/20">
                                        Out of Stock
                                    </span>
</td>
<td className="px-6 py-4 text-right">
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">edit</span>
</button>
<button className="p-2 text-on-surface-variant hover:text-error transition-colors">
<span className="material-symbols-outlined">delete</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
{/*  Pagination  */}
<div className="px-6 py-4 bg-white/5 flex items-center justify-between">
<p className="text-xs text-on-surface-variant">Showing 1 to 10 of 1,284 results</p>
<div className="flex gap-2">
<button className="p-2 rounded-lg border border-white/5 hover:bg-white/10 transition-all text-on-surface-variant disabled:opacity-30" disabled>
<span className="material-symbols-outlined text-sm">chevron_left</span>
</button>
<button className="px-3 py-1 rounded-lg bg-primary/20 text-primary text-xs font-bold border border-primary/30">1</button>
<button className="px-3 py-1 rounded-lg hover:bg-white/10 text-on-surface-variant text-xs font-medium transition-all">2</button>
<button className="px-3 py-1 rounded-lg hover:bg-white/10 text-on-surface-variant text-xs font-medium transition-all">3</button>
<span className="text-on-surface-variant px-1">...</span>
<button className="px-3 py-1 rounded-lg hover:bg-white/10 text-on-surface-variant text-xs font-medium transition-all">129</button>
<button className="p-2 rounded-lg border border-white/5 hover:bg-white/10 transition-all text-on-surface-variant">
<span className="material-symbols-outlined text-sm">chevron_right</span>
</button>
</div>
</div>
</div>
</div>

    </>
  );
}
