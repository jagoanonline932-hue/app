import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Package, MessageSquare, Settings, Database, Receipt, Bot, Plus, Search } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({ leads: 0, closing: 0, products: 0, revenue: 0 });
  const [data, setData] = useState({ products: [], leads: [], orders: [], settings: {} });

  const fetchData = async () => {
    try {
      const urls = ['stats', 'products', 'leads', 'orders', 'settings'];
      const responses = await Promise.all(urls.map(url => fetch(`http://localhost:3000/api/${url}`)));
      const [statsRes, productsRes, leadsRes, ordersRes, settingsRes] = await Promise.all(responses.map(res => res.json()));
      
      setStats(statsRes);
      setData({ products: productsRes, leads: leadsRes, orders: ordersRes, settings: settingsRes });
    } catch (err) {
      console.error("API Error", err);
    }
  };

  useEffect(() => { fetchData(); }, [activeTab]);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30">
      
      {/* SIDEBAR - Executive Dark Glassmorphism */}
      <aside className="w-72 bg-slate-900/40 backdrop-blur-xl border-r border-slate-800/50 flex flex-col z-20 shadow-2xl">
        <div className="p-6 flex items-center gap-4 border-b border-slate-800/50">
          <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-2.5 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            <Bot className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-black text-white tracking-tight text-xl">WABOT <span className="text-emerald-500">PRO</span></h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Executive Edition</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
          <NavSection title="Menu Utama" />
          <NavItem icon={<LayoutDashboard />} label="Ringkasan" isActive={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <NavItem icon={<Package />} label="Katalog Produk" isActive={activeTab === 'products'} onClick={() => setActiveTab('products')} />
          <NavItem icon={<Receipt />} label="Pesanan Masuk" isActive={activeTab === 'orders'} onClick={() => setActiveTab('orders')} />
          <NavItem icon={<MessageSquare />} label="Chat & Leads" isActive={activeTab === 'leads'} onClick={() => setActiveTab('leads')} />

          <div className="mt-6"></div>
          <NavSection title="Sistem AI & CRM" />
          <NavItem icon={<Settings />} label="Konfigurasi AI" isActive={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
          <NavItem icon={<Database />} label="Knowledge Base" isActive={activeTab === 'kb'} onClick={() => setActiveTab('kb')} />
        </nav>

        {/* Branding Footer */}
        <div className="p-5 border-t border-slate-800/50 text-center bg-slate-900/20">
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Powered By Atedy</p>
             <p className="text-[9px] text-slate-600 mt-1 font-semibold tracking-wider">LUXERA MEDIA CORPORATION</p>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950">
        
        <header className="h-20 border-b border-slate-800/50 bg-slate-900/30 backdrop-blur-md flex items-center justify-between px-8 z-10">
          <h2 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
             <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
             {activeTab.toUpperCase()}
          </h2>
          <div className="flex items-center gap-4">
             <div className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-xs font-medium text-emerald-400 flex items-center gap-2">
                 Engine Status: Online
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 relative custom-scrollbar">
          
          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatCard title="Total Leads" value={stats.leads} icon={<MessageSquare />} />
                  <StatCard title="Total Closing" value={stats.closing} icon={<Receipt />} color="blue" />
                  <StatCard title="Total Produk" value={stats.products} icon={<Package />} color="orange" />
                  <StatCard title="Revenue" value={`Rp ${stats.revenue.toLocaleString('id-ID')}`} icon={<LayoutDashboard />} isGradient />
                </div>
                
                <div className="glass-panel p-6 rounded-2xl">
                    <h3 className="text-md font-bold mb-4 flex items-center gap-2"><Bot className="w-5 h-5 text-emerald-500"/> Live AI Webhook Monitor</h3>
                    <div className="h-64 bg-slate-950/50 rounded-xl border border-slate-800/50 flex flex-col p-4 overflow-y-auto font-mono text-xs text-slate-400">
                        <p className="text-emerald-500">[SYSTEM] WABOT Enterprise Engine initialized.</p>
                        <p className="text-slate-500">[SYSTEM] Listening for incoming WhatsApp messages...</p>
                    </div>
                </div>
            </div>
          )}

          {/* TAB: PRODUCTS */}
          {activeTab === 'products' && (
             <div className="animate-in fade-in duration-300">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-2xl font-black text-white tracking-tight">Katalog Produk</h3>
                        <p className="text-slate-400 text-sm mt-1">Data produk untuk referensi Hard Selling AI.</p>
                    </div>
                    <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 shadow-[0_4px_15px_rgba(16,185,129,0.3)]">
                        <Plus className="w-4 h-4"/> Tambah Data
                    </button>
                </div>
                <DataTable 
                    columns={['SKU', 'Nama Produk', 'Harga', 'Stok', 'Status']} 
                    data={data.products.map(p => [p.sku, p.nama, `Rp ${p.harga.toLocaleString('id-ID')}`, p.stok, <Badge status={p.status} />])} 
                />
             </div>
          )}

          {/* TAB: LEADS */}
          {activeTab === 'leads' && (
             <div className="animate-in fade-in duration-300">
                <div className="mb-6">
                    <h3 className="text-2xl font-black text-white tracking-tight">Database Leads</h3>
                    <p className="text-slate-400 text-sm mt-1">Prospek yang ditangkap oleh Webhook dan WhatsApp Engine.</p>
                </div>
                <DataTable 
                    columns={['Nomor WhatsApp', 'Pesan Terakhir', 'Jadwal Follow-up', 'Status']} 
                    data={data.leads.map(l => [l.nomor_wa, <span className="truncate max-w-xs block">{l.pesan_terakhir}</span>, new Date(l.waktu_followup).toLocaleString('id-ID'), <Badge status={l.status} />])} 
                />
             </div>
          )}

          {/* TAB: AI CONFIG */}
          {activeTab === 'settings' && (
             <div className="max-w-3xl animate-in fade-in duration-300 space-y-6">
                <div>
                    <h3 className="text-2xl font-black text-white tracking-tight">System & AI Prompt</h3>
                    <p className="text-slate-400 text-sm mt-1">Konfigurasi otak bot dan instruksi konversi penjualan.</p>
                </div>
                <div className="glass-panel p-8 rounded-3xl space-y-6">
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Google Gemini API Key</label>
                        <input type="password" defaultValue={data.settings.gemini_api} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all outline-none" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">System Prompt (Instruksi Hard Selling)</label>
                        <textarea rows="5" defaultValue={data.settings.ai_prompt} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all outline-none" />
                    </div>
                    <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-all shadow-[0_4px_15px_rgba(16,185,129,0.3)]">
                        Simpan Konfigurasi AI
                    </button>
                </div>
             </div>
          )}

        </div>
      </main>

      {/* Global Styles for Custom Scrollbar and Glass effect */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 10px; }
        .glass-panel { background: rgba(30, 41, 59, 0.4); backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.05); }
      `}} />
    </div>
  );
}

// ==========================================
// UI COMPONENTS
// ==========================================

function NavSection({ title }) {
    return <p className="text-[10px] font-bold text-slate-500 px-4 mb-2 mt-4 uppercase tracking-wider">{title}</p>;
}

function NavItem({ icon, label, isActive, onClick }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left text-sm font-medium
        ${isActive ? 'bg-emerald-500/10 text-emerald-400 border-l-2 border-emerald-500' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}>
      {React.cloneElement(icon, { className: 'w-5 h-5' })} {label}
    </button>
  );
}

function StatCard({ title, value, icon, isGradient, color = 'emerald' }) {
  return (
    <div className={`p-6 rounded-3xl relative overflow-hidden group shadow-lg transition-all hover:-translate-y-1 
      ${isGradient ? 'bg-gradient-to-br from-emerald-600 to-emerald-900 border-0 shadow-[0_10px_30px_rgba(16,185,129,0.2)]' : 'glass-panel'}`}>
        <div className={`absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform ${isGradient ? 'text-white' : `text-${color}-500`}`}>
            {React.cloneElement(icon, { className: 'w-24 h-24' })}
        </div>
        <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${isGradient ? 'text-emerald-100' : 'text-slate-400'}`}>{title}</p>
        <h3 className="text-4xl font-black text-white truncate">{value}</h3>
    </div>
  );
}

function DataTable({ columns, data }) {
    return (
        <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-900/80 text-slate-400 font-bold text-[10px] uppercase tracking-widest border-b border-slate-800/50">
                        <tr>{columns.map((col, i) => <th key={i} className="p-5">{col}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50 text-slate-300">
                        {data.length === 0 ? (
                            <tr><td colSpan={columns.length} className="p-8 text-center text-slate-500 italic">Belum ada data tersedia.</td></tr>
                        ) : (
                            data.map((row, i) => (
                                <tr key={i} className="hover:bg-slate-800/20 transition-colors">
                                    {row.map((cell, j) => <td key={j} className="p-5">{cell}</td>)}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function Badge({ status }) {
    const isSuccess = status === 'active' || status === 'paid' || status === 'closing';
    return (
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${isSuccess ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-slate-500/10 text-slate-400 border-slate-500/20'}`}>
            {status || 'pending'}
        </span>
    );
}