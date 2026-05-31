import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Glacier Inventory",
  description: "Modern Inventory System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
      </head>
      <body className="font-sans antialiased selection:bg-primary/30 min-h-screen">
        {/* SideNavBar Shell */}
        <aside className="flex flex-col fixed left-0 top-0 h-screen w-64 border-r border-white/5 bg-slate-950/60 backdrop-blur-xl shadow-[0_0_30px_rgba(125,211,252,0.05)] z-50">
          <div className="p-6">
            <h1 className="text-2xl font-semibold tracking-tight text-sky-300">Glacier Inventory</h1>
            <p className="text-xs text-on-surface-variant mt-1">Warehouse Admin</p>
          </div>
          <nav className="flex-1 px-3 space-y-1 mt-4">
            <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-sky-200 hover:bg-white/5 transition-all duration-300 active:scale-95" href="/">
              <span className="material-symbols-outlined">dashboard</span>
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-sky-200 hover:bg-white/5 transition-all duration-300 active:scale-95" href="/product-management">
              <span className="material-symbols-outlined">inventory_2</span>
              <span className="text-sm font-medium">Products</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-sky-200 hover:bg-white/5 transition-all duration-300 active:scale-95" href="/supplier-management">
              <span className="material-symbols-outlined">factory</span>
              <span className="text-sm font-medium">Suppliers</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-sky-200 hover:bg-white/5 transition-all duration-300 active:scale-95" href="/stock-control">
              <span className="material-symbols-outlined">warehouse</span>
              <span className="text-sm font-medium">Stock</span>
            </Link>
          </nav>
          <div className="px-6 py-6 mb-4">
            <button className="w-full py-3 px-4 bg-primary/10 border border-primary/20 text-primary rounded-lg flex items-center justify-center gap-2 hover:bg-primary/20 transition-all active:scale-95">
              <span className="material-symbols-outlined text-sm">qr_code_scanner</span>
              <span className="text-sm font-semibold tracking-wide">Quick Scan</span>
            </button>
          </div>
          <div className="px-3 pb-6 space-y-1">
            <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-sky-200 hover:bg-white/5 transition-all duration-300" href="#">
              <span className="material-symbols-outlined">settings</span>
              <span className="text-sm font-medium">Settings</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-sky-200 hover:bg-white/5 transition-all duration-300" href="#">
              <span className="material-symbols-outlined">logout</span>
              <span className="text-sm font-medium">Logout</span>
            </Link>
          </div>
        </aside>


        {/* Main Content Shell */}
        <main className="ml-64 min-h-screen">
          {/* TopNavBar Shell */}
          <header className="flex justify-between items-center w-full px-6 py-3 bg-slate-950/40 backdrop-blur-lg border-b border-white/5 text-sm sticky top-0 z-40">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative w-full max-w-md focus-within:ring-1 focus-within:ring-sky-400/30 rounded-lg transition-all">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                <input className="w-full bg-surface-container-low border border-outline-variant text-on-surface rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-primary/50 text-sm" placeholder="Search..." type="text"/>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-slate-400">
                <button className="hover:text-sky-200 transition-colors relative">
                  <span className="material-symbols-outlined">notifications</span>
                  <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border border-slate-950"></span>
                </button>
                <button className="hover:text-sky-200 transition-colors">
                  <span className="material-symbols-outlined">help_outline</span>
                </button>
              </div>
              <div className="h-8 w-[1px] bg-white/10"></div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-xs font-semibold text-on-surface">Alex Rivera</p>
                  <p className="text-[10px] text-on-surface-variant">Lead Inventory Manager</p>
                </div>
                <img alt="Admin profile" className="w-9 h-9 rounded-full border border-primary/30 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE0bn7-sbKtroZLi32vRtedDZOmCtkErl7m45q1A-yup1bofGhhyBC1NJnjml4c-mNFPM1GxJelEvyJbcXFwXvFTCXq1LceDBYSw9GWttsMBjDFxVZRsbZaJ0JE7DUVkXYTrXqodfidOxqrMLofvbhJ5k_m1f_9RTfXm3nRFBIlEzypO8RQKxL3d9iflAWnpZJ0UaZ0Msyl6AsPNrpMWmAox78hKLIpBHMuZOv2bzVaFWRPM_PHUDk6G7vCJt0Acm0B0aCaG99F_Gr"/>
              </div>
            </div>
          </header>

          {children}
        </main>
      </body>
    </html>
  );
}
