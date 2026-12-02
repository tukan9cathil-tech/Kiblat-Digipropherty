import React, { useState, useMemo } from 'react';
import { 
  Home, Building2, Users, FileText, Calculator, TrendingUp, 
  ShieldCheck, LogIn, LogOut, CheckCircle2, Printer, Download, 
  Upload, Plus, Trash2, PhoneCall, Share2, CreditCard, HardHat, 
  Package, BarChart3, Layers, Award, Sparkles, MapPin, 
  DollarSign, AlertCircle, Menu, X
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Legend 
} from 'recharts';

const INITIAL_CATALOG = [
  { id: 'cat-1', name: 'Tipe Emerald 45/84', lb: 45, lt: 84, bedrooms: 2, bathrooms: 1, carport: 1, priceKPR: 485000000, priceCashTempo: 465000000, priceInHouse: 475000000, promo: 'Free Biaya KPR & Kanopi', discount: 15000000, specs: 'Pondasi Batu Kali, Dinding Bata Merah, Atap Baja Ringan, Lantai Granit 60x60' },
  { id: 'cat-2', name: 'Tipe Sapphire 60/105', lb: 60, lt: 105, bedrooms: 3, bathrooms: 2, carport: 1, priceKPR: 690000000, priceCashTempo: 660000000, priceInHouse: 675000000, promo: 'Subsidi DP 5% + Smart Door Lock', discount: 25000000, specs: 'Pondasi Footplate, Dinding Hebel Plester Aci, Kusen Aluminium, Sanitair Toto' },
  { id: 'cat-3', name: 'Tipe Royal Diamond 90/120 (2 Lantai)', lb: 90, lt: 120, bedrooms: 4, bathrooms: 3, carport: 2, priceKPR: 1150000000, priceCashTempo: 1090000000, priceInHouse: 1120000000, promo: 'Free BPHTB, AJB & AC 2 Unit', discount: 45000000, specs: 'Struktur Beton Bertulang, 2 Lantai Mewah, Balkon Kaca Tempered, Solar Water Heater' }
];

const INITIAL_UNITS = [
  { id: 'u-1', block: 'A-01', catalogId: 'cat-1', salesStatus: 'Sold', buildStatus: 'Hand Over', contractor: 'CV. Karya Mandiri (Mandor Budi)', progress: 100 },
  { id: 'u-2', block: 'A-02', catalogId: 'cat-1', salesStatus: 'Sold', buildStatus: 'Selesai', contractor: 'CV. Karya Mandiri (Mandor Budi)', progress: 100 },
  { id: 'u-3', block: 'A-03', catalogId: 'cat-1', salesStatus: 'Tersedia', buildStatus: 'Sedang Dibangun', contractor: 'CV. Karya Mandiri (Mandor Budi)', progress: 65 },
  { id: 'u-4', block: 'A-04', catalogId: 'cat-1', salesStatus: 'Tersedia', buildStatus: 'Sedang Dibangun', contractor: 'PT. Bangun Persada (Mandor Joko)', progress: 40 },
  { id: 'u-5', block: 'B-01', catalogId: 'cat-2', salesStatus: 'Sold', buildStatus: 'Revisi', contractor: 'PT. Bangun Persada (Mandor Joko)', progress: 92 },
  { id: 'u-6', block: 'B-02', catalogId: 'cat-2', salesStatus: 'Tersedia', buildStatus: 'Sedang Dibangun', contractor: 'PT. Bangun Persada (Mandor Joko)', progress: 55 },
  { id: 'u-7', block: 'B-03', catalogId: 'cat-2', salesStatus: 'Tersedia', buildStatus: 'Belum Dibangun', contractor: '-', progress: 0 },
  { id: 'u-8', block: 'C-01', catalogId: 'cat-3', salesStatus: 'Sold', buildStatus: 'Sedang Dibangun', contractor: 'CV. Mega Konstruksi (Mandor Hendra)', progress: 78 },
  { id: 'u-9', block: 'C-02', catalogId: 'cat-3', salesStatus: 'Tersedia', buildStatus: 'Belum Dibangun', contractor: '-', progress: 0 },
  { id: 'u-10', block: 'C-03', catalogId: 'cat-3', salesStatus: 'Tersedia', buildStatus: 'Sedang Dibangun', contractor: 'CV. Mega Konstruksi (Mandor Hendra)', progress: 25 },
];

const INITIAL_USERS = [
  { id: 'usr-admin', name: 'Rizky Pratama (Super Admin)', email: 'admin@kiblatpro.id', phone: '6281234567890', role: 'admin', division: 'Management Pusat', avatar: 'RP' },
  { id: 'usr-office', name: 'Siti Aminah (Staf Finance & Proyek)', email: 'office@kiblatpro.id', phone: '6281298765432', role: 'office', division: 'Internal Kantor', avatar: 'SA' },
  { id: 'usr-mkt1', name: 'Andi Wijaya', email: 'andi@kiblatpro.id', phone: '6281311112222', role: 'marketing', division: 'Marketing Inhouse', avatar: 'AW' },
  { id: 'usr-mkt2', name: 'Bella Permata', email: 'bella@kiblatpro.id', phone: '6281333334444', role: 'marketing', division: 'Agency Partner (ERA)', avatar: 'BP' },
  { id: 'usr-mgr', name: 'Hendra Gunawan (Marketing Manager)', email: 'manager@kiblatpro.id', phone: '6281355556666', role: 'manager', division: 'Sales Manager', avatar: 'HG' }
];

const INITIAL_LEADS = [
  { id: 'LD-2026-001', customerName: 'Bapak Ahmad Fauzi', customerPhone: '081244556677', customerNik: '3273011205850004', unitId: 'u-1', paymentMethod: 'KPR', utjAmount: 5000000, dpAmount: 45000000, status: 'disetujui', marketingId: 'usr-mkt1', createdAt: '2026-11-15', notes: 'Berkas KPR Bank BTN sudah lengkap.' },
  { id: 'LD-2026-002', customerName: 'Ibu Ratna Sari', customerPhone: '085677889900', customerNik: '3273024508900002', unitId: 'u-5', paymentMethod: 'Cash Tempo', utjAmount: 10000000, dpAmount: 150000000, status: 'ditinjau', marketingId: 'usr-mkt2', createdAt: '2026-11-28', notes: 'Booking fee sudah transfer ke rekening BCA.' },
  { id: 'LD-2026-003', customerName: 'Sdr. Dimas Anggara', customerPhone: '081900112233', customerNik: '3204051010950001', unitId: 'u-3', paymentMethod: 'InHouse', utjAmount: 5000000, dpAmount: 90000000, status: 'pending', marketingId: 'usr-mkt1', createdAt: '2026-12-01', notes: 'Menunggu jadwal survey ulang.' }
];

const INITIAL_BANKS = [
  { id: 'bnk-1', bankName: 'Bank Mandiri', accountNumber: '130-00-9876543-2', accountHolder: 'PT. KIBLAT PROPERTI NUSANTARA', purpose: 'Rekening Utama UTJ & DP' },
  { id: 'bnk-2', bankName: 'Bank BCA', accountNumber: '777-123-4567', accountHolder: 'PT. KIBLAT PROPERTI NUSANTARA', purpose: 'Pembayaran Cash Tempo & InHouse' }
];

const INITIAL_LOGISTICS = [
  { id: 'log-1', item: 'Semen Tiga Roda 50kg', stock: 420, unit: 'Sak', supplier: 'TB. Sinar Jaya', status: 'Aman' },
  { id: 'log-2', item: 'Besi Beton 10mm SNI', stock: 185, unit: 'Batang', supplier: 'PT. Baja Utama', status: 'Menipis' }
];

const INITIAL_FINANCE = [
  { id: 'fin-1', date: '2026-11-20', desc: 'Penerimaan DP Blok A-01 (Bpk. Ahmad)', type: 'Pemasukan', amount: 45000000, category: 'Penjualan Unit' },
  { id: 'fin-2', date: '2026-11-25', desc: 'Pembayaran Termin 2 Mandor Budi', type: 'Pengeluaran', amount: 32500000, category: 'Opname Proyek' }
];

const CURVA_S_DATA = [
  { bulan: 'Jul', rencana: 12, realisasi: 10 },
  { bulan: 'Agu', rencana: 28, realisasi: 26 },
  { bulan: 'Sep', rencana: 45, realisasi: 48 },
  { bulan: 'Okt', rencana: 65, realisasi: 64 },
  { bulan: 'Nov', rencana: 82, realisasi: 80 },
  { bulan: 'Des', rencana: 100, realisasi: 94 },
];

const formatRupiah = (num) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num || 0);

const House3DPreview = ({ typeIndex = 0, label }) => {
  const palettes = [
    { roof: '#059669', roofDark: '#047857', wall: '#f8fafc', wallSide: '#e2e8f0', accent: '#10b981' },
    { roof: '#2563eb', roofDark: '#1d4ed8', wall: '#f8fafc', wallSide: '#cbd5e1', accent: '#3b82f6' },
    { roof: '#d97706', roofDark: '#b45309', wall: '#fffbeb', wallSide: '#fef3c7', accent: '#f59e0b' }
  ];
  const p = palettes[typeIndex % palettes.length];
  const isTwoStory = typeIndex === 2;

  return (
    <div className="relative w-full h-48 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl overflow-hidden flex items-center justify-center p-4">
      <svg viewBox="0 0 300 200" className="w-full h-full drop-shadow-2xl">
        <polygon points="150,185 260,135 150,85 40,135" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
        <polygon points="150,180 250,135 150,90 50,135" fill="#064e3b" opacity="0.6" />
        <polygon points="150,155 215,125 215,85 150,115" fill={p.wallSide} />
        <polygon points="150,155 95,130 95,90 150,115" fill={p.wall} />
        <polygon points="115,139 130,146 130,118 115,111" fill="#334155" />
        <polygon points="165,132 195,118 195,100 165,114" fill="#38bdf8" opacity="0.8" />
        {isTwoStory ? (
          <g>
            <polygon points="150,115 210,87 210,52 150,80" fill={p.wallSide} />
            <polygon points="150,115 100,92 100,57 150,80" fill={p.wall} />
            <polygon points="150,30 222,55 150,85" fill={p.roofDark} />
            <polygon points="150,30 88,58 150,85" fill={p.roof} />
          </g>
        ) : (
          <g>
            <polygon points="150,55 225,85 150,118" fill={p.roofDark} />
            <polygon points="150,55 85,88 150,118" fill={p.roof} />
          </g>
        )}
      </svg>
      <div className="absolute top-3 left-3 bg-black/60 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
        <Sparkles className="w-3 h-3 text-emerald-400" /> 3D Render
      </div>
      {label && <div className="absolute bottom-3 right-3 bg-emerald-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">{label}</div>}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [catalog, setCatalog] = useState(INITIAL_CATALOG);
  const [units, setUnits] = useState(INITIAL_UNITS);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [banks, setBanks] = useState(INITIAL_BANKS);
  const [logistics, setLogistics] = useState(INITIAL_LOGISTICS);
  const [finance, setFinance] = useState(INITIAL_FINANCE);

  const [simCatalogId, setSimCatalogId] = useState(INITIAL_CATALOG[0].id);
  const [simUnitId, setSimUnitId] = useState('u-3');
  const [simMethod, setSimMethod] = useState('KPR');
  const [simDpPercent, setSimDpPercent] = useState(10);
  const [simTenorYears, setSimTenorYears] = useState(15);
  const [simInterestRate, setSimInterestRate] = useState(6.5);
  const [guestOrder, setGuestOrder] = useState({ name: '', phone: '', nik: '', notes: '' });
  const [dashMenu, setDashMenu] = useState('overview');
  const [printDoc, setPrintDoc] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const simulationResult = useMemo(() => {
    const selectedCat = catalog.find(c => c.id === simCatalogId) || catalog[0];
    let basePrice = simMethod === 'Cash Tempo' ? selectedCat.priceCashTempo : simMethod === 'InHouse' ? selectedCat.priceInHouse : selectedCat.priceKPR;
    const netPrice = Math.max(0, basePrice - (selectedCat.discount || 0));
    const utj = 5000000;
    const dpTotal = simMethod === 'KPR' ? (netPrice * simDpPercent) / 100 : (netPrice * 0.3);
    const loanPrincipal = Math.max(0, netPrice - dpTotal);
    let tenorMonths = simMethod === 'KPR' ? simTenorYears * 12 : simMethod === 'Cash Tempo' ? 12 : 36;
    let monthlyInstallment = 0;

    if (simMethod === 'KPR') {
      const r = (simInterestRate / 100) / 12;
      monthlyInstallment = r > 0 ? (loanPrincipal * r) / (1 - Math.pow(1 + r, -tenorMonths)) : loanPrincipal / tenorMonths;
    } else {
      monthlyInstallment = loanPrincipal / tenorMonths;
    }

    return { selectedCat, basePrice, discount: selectedCat.discount || 0, netPrice, utj, dpTotal, loanPrincipal, monthlyInstallment, tenorMonths };
  }, [catalog, simCatalogId, simMethod, simDpPercent, simTenorYears, simInterestRate]);

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify({ catalog, units, users, leads, banks, logistics, finance }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'KIBLAT_DigiPropherty_Backup.json';
    a.click();
    showToast('Backup JSON berhasil diunduh!');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-xl text-white text-xs font-bold flex items-center gap-2 ${toast.type === 'error' ? 'bg-rose-600' : 'bg-slate-900'}`}>
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 h-16 flex items-center justify-between max-w-7xl mx-auto">
        <div onClick={() => setActiveTab('home')} className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-black flex items-center justify-center">K</div>
          <span className="font-black text-slate-900">KIBLAT <span className="text-emerald-600">DigiPropherty</span></span>
        </div>

        <nav className="hidden md:flex gap-1">
          {[
            { id: 'home', label: 'Beranda' },
            { id: 'catalog', label: 'Katalog 3D' },
            { id: 'siteplan', label: 'Siteplan' },
            { id: 'simulation', label: 'Simulasi & Booking' },
            { id: 'dashboard', label: 'Dashboard' },
          ].map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} className={`px-3 py-2 rounded-xl text-xs font-bold ${activeTab === t.id ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600'}`}>
              {t.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {currentUser ? (
            <button onClick={() => { setCurrentUser(null); setActiveTab('home'); }} className="bg-rose-50 text-rose-600 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1">
              <LogOut className="w-3.5 h-3.5" /> Keluar
            </button>
          ) : (
            <button onClick={() => setShowAuthModal(true)} className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5">
              <LogIn className="w-3.5 h-3.5" /> Login
            </button>
          )}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2"><Menu className="w-5 h-5" /></button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b px-4 py-3 space-y-1">
          {['home', 'catalog', 'siteplan', 'simulation', 'dashboard'].map(id => (
            <button key={id} onClick={() => { setActiveTab(id); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-sm font-bold capitalize">{id}</button>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-8">
        {activeTab === 'home' && (
          <div className="space-y-8">
            <div className="bg-slate-900 text-white rounded-3xl p-8 space-y-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold">Sistem Digital Manajemen Developer Properti Terpadu</h1>
              <p className="text-slate-300 text-sm max-w-2xl">Kelola Katalog 3D, Simulasi KPR/Cash, Siteplan Interaktif, CRM Marketing Multi-Agency, hingga Kurva-S Progres Proyek dalam satu aplikasi.</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button onClick={() => setActiveTab('siteplan')} className="bg-emerald-500 text-white px-5 py-3 rounded-xl text-xs font-bold">Lihat Siteplan Kavling</button>
                <button onClick={() => setActiveTab('simulation')} className="bg-white/10 text-white px-5 py-3 rounded-xl text-xs font-bold">Simulasi Kredit</button>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {users.filter(u => u.role === 'marketing' || u.role === 'manager').map(mkt => (
                <div key={mkt.id} className="bg-white p-4 rounded-2xl border flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm">{mkt.name}</h4>
                    <span className="text-xs text-slate-500">{mkt.division}</span>
                  </div>
                  <a href={`https://wa.me/${mkt.phone}`} target="_blank" rel="noreferrer" className="bg-emerald-500 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1">
                    <PhoneCall className="w-3.5 h-3.5" /> WA
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'catalog' && (
          <div className="grid md:grid-cols-3 gap-6">
            {catalog.map((item, idx) => (
              <div key={item.id} className="bg-white rounded-2xl border p-4 space-y-4">
                <House3DPreview typeIndex={idx} label={`LB ${item.lb} / LT ${item.lt}`} />
                <h3 className="font-extrabold text-lg">{item.name}</h3>
                <p className="text-xs text-amber-700 bg-amber-50 p-2 rounded-lg font-semibold">{item.promo}</p>
                <div className="text-xs space-y-1">
                  <div className="flex justify-between"><span>Harga KPR:</span><strong>{formatRupiah(item.priceKPR)}</strong></div>
                  <div className="flex justify-between"><span>Cash Tempo:</span><strong>{formatRupiah(item.priceCashTempo)}</strong></div>
                  <div className="flex justify-between"><span>InHouse:</span><strong>{formatRupiah(item.priceInHouse)}</strong></div>
                </div>
                <button onClick={() => { setSimCatalogId(item.id); setActiveTab('simulation'); }} className="w-full bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold">
                  Simulasikan Tipe Ini
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'siteplan' && (
          <div className="bg-slate-900 p-6 rounded-3xl grid grid-cols-2 sm:grid-cols-5 gap-4">
            {units.map(u => {
              const cat = catalog.find(c => c.id === u.catalogId);
              const avail = u.salesStatus === 'Tersedia';
              return (
                <div key={u.id} onClick={() => { if (avail) { setSimCatalogId(u.catalogId); setSimUnitId(u.id); setActiveTab('simulation'); } }}
                  className={`p-4 rounded-2xl border-2 text-white space-y-2 ${avail ? 'border-emerald-500 bg-slate-800 cursor-pointer' : 'border-rose-500/40 bg-slate-800/40 opacity-75'}`}>
                  <div className="flex justify-between items-center">
                    <strong className="text-base">Blok {u.block}</strong>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${avail ? 'bg-emerald-500' : 'bg-rose-500'}`}>{u.salesStatus}</span>
                  </div>
                  <p className="text-xs text-slate-300">{cat?.name}</p>
                  <div className="text-[10px] text-slate-400">Progres: {u.progress}% ({u.buildStatus})</div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'simulation' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold">Kalkulator Simulasi</h3>
                <button onClick={() => setPrintDoc({ type: 'SIMULASI', data: simulationResult })} className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1">
                  <Printer className="w-3.5 h-3.5" /> Cetak PDF
                </button>
              </div>
              <select value={simCatalogId} onChange={(e) => setSimCatalogId(e.target.value)} className="w-full p-2.5 border rounded-xl text-sm">
                {catalog.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <div className="grid grid-cols-3 gap-2">
                {['KPR', 'Cash Tempo', 'InHouse'].map(m => (
                  <button key={m} onClick={() => setSimMethod(m)} className={`py-2 rounded-xl text-xs font-bold border ${simMethod === m ? 'bg-emerald-600 text-white' : 'bg-slate-50'}`}>{m}</button>
                ))}
              </div>
              <div className="bg-slate-900 text-white p-4 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between"><span>Harga Netto:</span><strong>{formatRupiah(simulationResult.netPrice)}</strong></div>
                <div className="flex justify-between"><span>UTJ / Booking:</span><strong>{formatRupiah(simulationResult.utj)}</strong></div>
                <div className="flex justify-between"><span>Total DP:</span><strong>{formatRupiah(simulationResult.dpTotal)}</strong></div>
                <div className="flex justify-between text-emerald-400 text-sm pt-2 border-t border-white/10">
                  <span>Angsuran ({simulationResult.tenorMonths}x):</span>
                  <strong>{formatRupiah(simulationResult.monthlyInstallment)}/bln</strong>
                </div>
              </div>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              setLeads([{ id: `LD-${Date.now()}`, customerName: guestOrder.name, customerPhone: guestOrder.phone, customerNik: guestOrder.nik, unitId: simUnitId, paymentMethod: simMethod, utjAmount: 5000000, dpAmount: simulationResult.dpTotal, status: 'ditinjau', marketingId: 'usr-mkt1', createdAt: '2026-12-02' }, ...leads]);
              setGuestOrder({ name: '', phone: '', nik: '', notes: '' });
              showToast('Pemesanan berhasil dikirim!');
            }} className="bg-white p-6 rounded-2xl border space-y-3">
              <h3 className="font-bold">Form Pemesanan Unit</h3>
              <input required placeholder="Nama Lengkap" value={guestOrder.name} onChange={e => setGuestOrder({...guestOrder, name: e.target.value})} className="w-full p-2.5 border rounded-xl text-xs" />
              <input required placeholder="Nomor WhatsApp" value={guestOrder.phone} onChange={e => setGuestOrder({...guestOrder, phone: e.target.value})} className="w-full p-2.5 border rounded-xl text-xs" />
              <input placeholder="NIK KTP" value={guestOrder.nik} onChange={e => setGuestOrder({...guestOrder, nik: e.target.value})} className="w-full p-2.5 border rounded-xl text-xs" />
              <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-xl text-xs font-bold">Ajukan Pemesanan</button>
            </form>
          </div>
        )}

        {activeTab === 'dashboard' && (
          !currentUser ? (
            <div className="bg-white p-8 rounded-2xl border text-center space-y-4">
              <p className="font-bold">Silakan Login untuk masuk ke Dashboard Manajemen</p>
              <button onClick={() => setShowAuthModal(true)} className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold">Pilih Akun Login</button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-2xl border flex flex-wrap justify-between items-center gap-3">
                <div>
                  <h3 className="font-bold text-sm">{currentUser.name}</h3>
                  <span className="text-xs text-emerald-600 font-semibold">{currentUser.division}</span>
                </div>
                <button onClick={handleExportBackup} className="bg-emerald-50 text-emerald-700 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1">
                  <Download className="w-4 h-4" /> Backup Data
                </button>
              </div>

              <div className="bg-white p-5 rounded-2xl border space-y-4">
                <h4 className="font-bold text-sm">Kurva-S Progres Proyek</h4>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={CURVA_S_DATA}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="bulan" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="rencana" stroke="#6366f1" fillOpacity={0} />
                      <Area type="monotone" dataKey="realisasi" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border overflow-x-auto">
                <h4 className="font-bold text-sm mb-3">Data Lead CRM & Approval SPR</h4>
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50">
                    <tr><th className="p-2">Konsumen</th><th className="p-2">Skema</th><th className="p-2">Status</th><th className="p-2">Aksi</th></tr>
                  </thead>
                  <tbody>
                    {leads.filter(l => currentUser.role !== 'marketing' || l.marketingId === currentUser.id).map(l => (
                      <tr key={l.id} className="border-t">
                        <td className="p-2 font-bold">{l.customerName}</td>
                        <td className="p-2">{l.paymentMethod}</td>
                        <td className="p-2 uppercase font-bold text-emerald-700">{l.status}</td>
                        <td className="p-2 space-x-2">
                          {(currentUser.role === 'manager' || currentUser.role === 'admin') && l.status !== 'disetujui' && (
                            <button onClick={() => setLeads(leads.map(item => item.id === l.id ? {...item, status: 'disetujui'} : item))} className="bg-emerald-600 text-white px-2 py-1 rounded">Approve</button>
                          )}
                          {l.status === 'disetujui' && (
                            <button onClick={() => setPrintDoc({ type: 'SPR & KWITANSI', data: l })} className="bg-indigo-600 text-white px-2 py-1 rounded">Cetak SPR</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )
        )}
      </main>

      {/* Modal Login Cepat */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-2xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold">Login Multi-Role</h3>
              <button onClick={() => setShowAuthModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-2">
              {users.map(u => (
                <button key={u.id} onClick={() => { setCurrentUser(u); setShowAuthModal(false); setActiveTab('dashboard'); }}
                  className="w-full text-left p-3 rounded-xl border hover:bg-emerald-50 text-xs">
                  <strong className="block">{u.name}</strong>
                  <span className="text-slate-500">{u.division}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Print */}
      {printDoc && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 space-y-4" id="printable-area">
            <h3 className="font-bold text-lg border-b pb-2">PT. KIBLAT PROPERTI NUSANTARA</h3>
            <p className="text-xs font-bold text-emerald-700">{printDoc.type}</p>
            <pre className="text-xs bg-slate-50 p-3 rounded-xl overflow-auto">{JSON.stringify(printDoc.data, null, 2)}</pre>
            <div className="flex gap-2 print:hidden">
              <button onClick={() => window.print()} className="flex-1 bg-emerald-600 text-white py-2 rounded-xl text-xs font-bold">Cetak / Simpan PDF</button>
              <button onClick={() => setPrintDoc(null)} className="px-4 py-2 bg-slate-200 rounded-xl text-xs font-bold">Tutup</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
