/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, 
  History, 
  TrendingUp, 
  Plus, 
  Image as ImageIcon, 
  X, 
  Check, 
  ChevronRight,
  Globe,
  Loader2,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  FileText,
  Award,
  Download,
  Share2,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { TRANSLATIONS } from './constants';
import { Language, Transaction } from './types';
import { analyzeNotebookImage } from './services/gemini';

// --- Components ---

const FinancialCertificate = ({ 
  transactions, 
  t, 
  onClose,
  lang 
}: { 
  transactions: Transaction[], 
  t: any, 
  onClose: () => void,
  lang: Language 
}) => {
  const totalSales = transactions.reduce((acc, curr) => acc + curr.totalSales, 0);
  const score = Math.min(100, Math.max(30, Math.floor((totalSales / 50000) + 60)));
  
  const downloadCertificate = () => {
    window.print();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-[60] bg-natural-bg/90 backdrop-blur-md overflow-y-auto p-4 md:p-8"
    >
      <div className="max-w-xl mx-auto space-y-6">
        <div className="flex justify-between items-center no-print outline-none">
          <button onClick={onClose} className="p-2 hover:bg-natural-line rounded-full transition-colors border border-natural-line bg-white shadow-sm">
            <X className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            <button onClick={downloadCertificate} className="flex items-center gap-2 px-6 py-3 bg-natural-primary text-white rounded-full font-bold text-sm shadow-xl hover:shadow-2xl transition-all active:scale-95">
              <Download className="w-4 h-4" /> PDF
            </button>
          </div>
        </div>

        <div className="bg-white border-[12px] border-natural-sidebar p-8 md:p-12 rounded-[40px] shadow-2xl relative overflow-hidden print:border-none print:shadow-none border-double">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-natural-primary/5 rounded-full border border-natural-primary/10 flex items-center justify-center rotate-12">
            <Award className="w-20 h-20 text-natural-primary/10" />
          </div>

          <div className="text-center space-y-8">
            <div className="inline-flex flex-col items-center">
              <div className="p-4 bg-natural-primary/5 rounded-full mb-4">
                <ShieldCheck className="w-16 h-16 text-natural-primary" />
              </div>
              <h1 className="text-3xl font-serif font-bold italic text-natural-ink tracking-tight">
                {t.certificateTitle}
              </h1>
              <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-natural-ink/40 mt-3 border-y border-natural-line py-2 w-full">
                {t.certificateSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left py-8">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-natural-ink/40 uppercase tracking-widest">{t.issuedTo}</p>
                <p className="text-xl font-serif font-bold italic">Entrepreneur VisionLedger #VL-{Math.floor(Math.random()*10000)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-natural-ink/40 uppercase tracking-widest">{t.issuedOn}</p>
                <p className="text-xl font-serif font-bold italic">{new Date().toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US')}</p>
              </div>
            </div>

            <div className="bg-natural-sidebar p-10 rounded-[32px] border border-natural-line space-y-4 relative">
              <div className="absolute top-4 right-6 opacity-10">
                <TrendingUp className="w-12 h-12" />
              </div>
              <div className="flex justify-center items-end gap-3">
                <span className="text-7xl font-serif font-black italic text-natural-primary leading-none">{score}</span>
                <span className="text-2xl font-serif font-bold text-natural-ink/30 mb-2">/ 100</span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em]">{t.healthLevel}</p>
                <p className="text-sm text-natural-ink/60 italic mt-3 leading-relaxed">
                  {t.scoreDescription}
                </p>
              </div>
            </div>

            <div className="pt-8 space-y-6 text-left border-t border-natural-line">
              <div className="flex justify-between items-center text-sm">
                <span className="text-natural-ink/40 italic font-serif">Audit Period:</span>
                <span className="font-bold">{t.auditPeriod} (LTM)</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-natural-ink/40 italic font-serif">Validation Token:</span>
                <span className="font-mono text-[10px] font-bold bg-natural-neutral px-2 py-1 rounded">VL-AI-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
              </div>
              <p className="text-[9px] text-natural-ink/30 uppercase tracking-[0.05em] font-medium leading-relaxed text-center italic">
                Ce certificat est basé sur l'analyse multimodale des registres physiques par Gemini AI. 
                Il atteste de la transparence financière du porteur du projet.
              </p>
            </div>

            <div className="pt-8 flex justify-center opacity-10 grayscale select-none">
               <h2 className="text-3xl font-serif font-bold italic text-natural-primary tracking-tighter">VisionLedger</h2>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const LanguageSelector = ({ current, set }: { current: Language, set: (l: Language) => void }) => (
  <div className="flex gap-2 p-1.5 bg-white/50 backdrop-blur rounded-full border border-natural-line shadow-sm">
    {(['fr', 'en', 'sw'] as Language[]).map((lang) => (
      <button
        key={lang}
        onClick={() => set(lang)}
        className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase transition-all ${
          current === lang ? 'bg-natural-primary text-white' : 'text-natural-ink/50 hover:bg-natural-line'
        }`}
      >
        {lang}
      </button>
    ))}
  </div>
);

const StatCard = ({ title, value, icon: Icon, color, subValue }: { title: string, value: number, icon: any, color: string, subValue?: string }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className="bg-white p-6 rounded-[32px] border border-natural-line shadow-sm flex items-center gap-5"
  >
    <div className={`p-4 rounded-[20px] ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div className="flex-1">
      <p className="text-[10px] uppercase font-bold tracking-widest text-natural-ink/40 mb-1">{title}</p>
      <div className="flex items-baseline gap-1">
        <p className="text-3xl font-serif font-bold text-natural-ink italic">
          {new Intl.NumberFormat().format(value)}
        </p>
        <span className="text-[10px] font-bold opacity-30">CDF</span>
      </div>
      {subValue && <p className="text-[10px] font-medium text-natural-ink/40 mt-1">{subValue}</p>}
    </div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('visionledger_data');
    return saved ? JSON.parse(saved) : [];
  });
  const [view, setView] = useState<'dash' | 'history' | 'camera' | 'cert'>('dash');
  const [processing, setProcessing] = useState(false);
  const [currentScan, setCurrentScan] = useState<Partial<Transaction> | null>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    localStorage.setItem('visionledger_data', JSON.stringify(transactions));
  }, [transactions]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setProcessing(true);
    setView('camera');

    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = e.target?.result as string;
      try {
        const result = await analyzeNotebookImage(base64);
        setCurrentScan({
          ...result,
          imageUrl: base64,
          id: Date.now().toString(),
        });
      } catch (error) {
        alert("Failed to analyze image. Please try again.");
      } finally {
        setProcessing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const saveTransaction = () => {
    if (currentScan) {
      setTransactions([currentScan as Transaction, ...transactions]);
      setCurrentScan(null);
      setView('dash');
    }
  };

  const totalSales = transactions.reduce((acc, curr) => acc + curr.totalSales, 0);
  const totalCredits = transactions.reduce((acc, curr) => acc + curr.credits, 0);
  const totalExpenses = transactions.reduce((acc, curr) => acc + curr.stockExpenses, 0);

  // Aggregate data by date
  const aggregatedData = [...transactions].reverse().reduce((acc: any[], curr) => {
    const date = new Date(curr.date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', { day: '2-digit', month: 'short' });
    const existing = acc.find(d => d.date === date);
    if (existing) {
      existing.sales += curr.totalSales;
      existing.credits += curr.credits;
    } else {
      acc.push({ date, sales: curr.totalSales, credits: curr.credits });
    }
    return acc;
  }, []);

  return (
    <div className="min-h-screen bg-natural-bg text-natural-ink font-sans pb-28">
      {/* Certificate Modal Overlay */}
      <AnimatePresence mode="wait">
        {view === 'cert' && (
          <FinancialCertificate 
            transactions={transactions} 
            t={t} 
            onClose={() => setView('dash')} 
            lang={lang}
          />
        )}
      </AnimatePresence>
      {/* Header */}
      <header className="p-8 flex justify-between items-center max-w-lg mx-auto">
        <div>
          <h1 className="text-3xl font-serif font-bold text-natural-primary italic tracking-tight leading-none">
            {t.title}
          </h1>
          <p className="text-[10px] font-bold text-natural-ink/40 uppercase tracking-widest mt-1.5">{t.tagline}</p>
        </div>
        <LanguageSelector current={lang} set={setLang} />
      </header>

      <main className="max-w-lg mx-auto px-6 space-y-8">
        {view === 'dash' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Quick Stats */}
            <div className="grid grid-cols-1 gap-4">
              <StatCard title={t.totalSales} value={totalSales} icon={Wallet} color="bg-natural-primary/10 text-natural-primary" subValue="Performance mensuelle" />
              <div className="grid grid-cols-2 gap-4">
                <StatCard title={t.credits} value={totalCredits} icon={CreditCard} color="bg-natural-secondary/10 text-natural-secondary" />
                <StatCard title={t.expenses} value={totalExpenses} icon={ArrowDownLeft} color="bg-natural-ink/10 text-natural-ink" />
              </div>
            </div>

            {/* Growth Chart */}
            {transactions.length > 0 ? (
              <div className="space-y-6">
                <div className="bg-white p-8 rounded-[32px] border border-natural-line shadow-sm space-y-6">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-natural-ink/40">{t.growth}</h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={aggregatedData}>
                        <defs>
                          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2D5A27" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#2D5A27" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6E2D9" />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8C867A' }} />
                        <YAxis hide />
                        <Tooltip 
                          contentStyle={{ 
                            borderRadius: '20px', 
                            border: '1px solid #E6E2D9', 
                            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.05)',
                            backgroundColor: '#FDFBF7'
                          }}
                        />
                        <Area type="monotone" dataKey="sales" stroke="#2D5A27" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Certificate Generation Action */}
                <button 
                  onClick={() => setView('cert')}
                  className="w-full bg-white p-6 rounded-[32px] border border-natural-line flex items-center justify-between group hover:bg-natural-sidebar transition-all shadow-sm active:scale-[0.98]"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-4 bg-natural-primary text-white rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                      <Award className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <h4 className="font-serif font-bold italic text-lg leading-tight">{t.generateCertificate}</h4>
                      <p className="text-[9px] text-natural-ink/40 font-bold uppercase tracking-widest mt-1">{t.scoreTitle}</p>
                    </div>
                  </div>
                  <div className="p-2 bg-natural-sidebar rounded-full group-hover:bg-natural-primary group-hover:text-white transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </button>
              </div>
            ) : (
              <div className="bg-white p-12 rounded-[32px] border-2 border-dashed border-natural-line text-center space-y-4">
                <div className="w-16 h-16 bg-natural-sidebar rounded-full flex items-center justify-center mx-auto border border-natural-line">
                    <ImageIcon className="w-8 h-8 text-natural-ink/20" />
                </div>
                <p className="text-natural-ink/30 font-bold italic font-serif text-lg">{t.noData}</p>
              </div>
            )}

            {/* Recent Activity */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-serif font-bold italic">{t.recentActivity}</h3>
                <button 
                  onClick={() => setView('history')}
                  className="text-xs font-bold text-natural-primary uppercase tracking-widest flex items-center gap-1.5"
                >
                  {t.history} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3">
                {transactions.slice(0, 3).map((item) => (
                  <div key={item.id} className="bg-white p-5 rounded-3xl border border-natural-line flex justify-between items-center transition-all hover:bg-natural-sidebar">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-natural-neutral rounded-2xl">
                        <ArrowUpRight className="w-5 h-5 text-natural-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">{new Date(item.date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US')}</p>
                        <p className="text-[10px] font-medium text-natural-ink/40 uppercase tracking-wide">{item.notes?.slice(0, 30)}...</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-serif font-black italic text-lg text-natural-ink">
                        +{item.totalSales.toLocaleString()}
                      </p>
                      <span className="text-[8px] font-bold opacity-30 block">CDF</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {view === 'history' && (
           <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6 pb-12"
           >
             <button onClick={() => setView('dash')} className="flex items-center gap-2 text-natural-ink/50 font-bold uppercase text-[10px] tracking-widest hover:text-natural-ink">
               <X className="w-4 h-4" /> {t.cancel}
             </button>
             <h2 className="text-3xl font-serif font-bold italic tracking-tight">{t.history}</h2>
             <div className="space-y-5">
                {transactions.map((item) => (
                  <div key={item.id} className="bg-white p-8 rounded-[32px] border border-natural-line space-y-6 shadow-sm">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <p className="text-xl font-bold font-serif italic text-natural-ink">{new Date(item.date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US')}</p>
                        <p className="text-sm text-natural-ink/50 mt-1">{item.notes}</p>
                      </div>
                      <div className="w-20 h-20 bg-natural-sidebar rounded-[24px] border border-natural-line overflow-hidden p-1">
                        {item.imageUrl && <img src={item.imageUrl} alt="Scan" className="w-full h-full object-cover rounded-[20px] grayscale opacity-60" />}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                       <div className="bg-natural-primary/5 p-4 rounded-3xl border border-natural-primary/10">
                          <p className="text-[9px] font-bold text-natural-primary uppercase tracking-tighter mb-1">{t.totalSales}</p>
                          <p className="font-serif font-black italic leading-none">{item.totalSales.toLocaleString()}</p>
                       </div>
                       <div className="bg-natural-secondary/5 p-4 rounded-3xl border border-natural-secondary/10">
                          <p className="text-[9px] font-bold text-natural-secondary uppercase tracking-tighter mb-1">{t.credits}</p>
                          <p className="font-serif font-black italic leading-none">{item.credits.toLocaleString()}</p>
                       </div>
                       <div className="bg-natural-ink/5 p-4 rounded-3xl border border-natural-line">
                          <p className="text-[9px] font-bold text-natural-ink/40 uppercase tracking-tighter mb-1 text-wrap leading-tight">{t.expenses}</p>
                          <p className="font-serif font-black italic leading-none">{item.stockExpenses.toLocaleString()}</p>
                       </div>
                    </div>
                  </div>
                ))}
             </div>
           </motion.div>
        )}

        {view === 'camera' && (
          <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="space-y-6 pb-20"
          >
             {processing ? (
               <div className="bg-white p-12 rounded-[40px] border border-natural-line flex flex-col items-center justify-center space-y-8 text-center shadow-2xl shadow-natural-primary/5">
                 <div className="relative">
                   <div className="w-32 h-32 rounded-full border-4 border-natural-sidebar flex items-center justify-center">
                     <Loader2 className="w-16 h-16 text-natural-primary animate-spin" />
                   </div>
                   <motion.div 
                     animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                     transition={{ duration: 2, repeat: Infinity }}
                     className="absolute -top-3 -right-3 bg-natural-primary p-3 rounded-full text-white shadow-xl"
                   >
                     <Globe className="w-5 h-5" />
                   </motion.div>
                 </div>
                 <div className="space-y-2">
                   <h3 className="text-2xl font-serif font-bold italic text-natural-ink">{t.processing}</h3>
                   <p className="text-[10px] text-natural-ink/30 font-bold uppercase tracking-widest mt-1">VisionLedger Engine v4.0</p>
                 </div>
               </div>
             ) : (
               <div className="bg-white p-8 rounded-[40px] border border-natural-line shadow-2xl shadow-natural-primary/5 space-y-8">
                 <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-2xl font-serif font-bold italic">Vérification IA</h2>
                      <p className="text-[10px] font-bold text-natural-ink/40 uppercase tracking-widest">Identité Financière</p>
                    </div>
                    <button onClick={() => setView('dash')} className="p-3 hover:bg-natural-sidebar rounded-full transition-colors border border-natural-line">
                      <X className="w-6 h-6" />
                    </button>
                 </div>
                 
                 <div className="aspect-video bg-natural-sidebar rounded-[32px] overflow-hidden border border-natural-line p-1">
                    <div className="w-full h-full rounded-[28px] overflow-hidden relative">
                      <img src={currentScan?.imageUrl} alt="Last scan" className="w-full h-full object-cover grayscale opacity-50" />
                      <div className="absolute inset-0 bg-natural-primary/5 mix-blend-overlay"></div>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-natural-ink/40 uppercase tracking-widest ml-4">Date de transaction</label>
                      <input 
                        type="date" 
                        value={currentScan?.date} 
                        onChange={(e) => setCurrentScan({...currentScan!, date: e.target.value})}
                        className="w-full p-5 bg-natural-sidebar border border-natural-line rounded-3xl font-serif font-bold italic text-xl focus:ring-4 focus:ring-natural-primary/5 outline-none" 
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-natural-ink/40 uppercase tracking-widest ml-4">{t.totalSales} (CDF)</label>
                        <input 
                          type="number" 
                          value={currentScan?.totalSales} 
                          onChange={(e) => setCurrentScan({...currentScan!, totalSales: Number(e.target.value)})}
                          className="w-full p-6 bg-natural-primary/5 border border-natural-primary/10 rounded-3xl font-serif font-black italic text-4xl text-natural-primary focus:ring-4 focus:ring-natural-primary/10 outline-none" 
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-natural-ink/40 uppercase tracking-widest ml-4">{t.credits}</label>
                          <input 
                            type="number" 
                            value={currentScan?.credits} 
                            onChange={(e) => setCurrentScan({...currentScan!, credits: Number(e.target.value)})}
                            className="w-full p-5 bg-natural-secondary/5 border border-natural-secondary/10 rounded-3xl font-serif font-bold italic text-2xl text-natural-secondary focus:ring-4 focus:ring-natural-secondary/10 outline-none" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-natural-ink/40 uppercase tracking-widest ml-4">{t.expenses}</label>
                          <input 
                            type="number" 
                            value={currentScan?.stockExpenses} 
                            onChange={(e) => setCurrentScan({...currentScan!, stockExpenses: Number(e.target.value)})}
                            className="w-full p-5 bg-natural-ink/5 border border-natural-line rounded-3xl font-serif font-bold italic text-2xl text-natural-ink focus:ring-4 focus:ring-natural-neutral outline-none" 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-natural-ink/40 uppercase tracking-widest ml-4">Notes d'audit</label>
                        <textarea 
                          rows={3}
                          value={currentScan?.notes} 
                          onChange={(e) => setCurrentScan({...currentScan!, notes: e.target.value})}
                          className="w-full p-5 bg-natural-sidebar border border-natural-line rounded-3xl font-medium text-natural-ink/70 italic focus:ring-4 focus:ring-natural-line outline-none resize-none" 
                        />
                    </div>
                 </div>

                 <div className="flex gap-4 pt-4">
                    <button 
                      onClick={() => setView('dash')}
                      className="flex-1 p-5 rounded-[24px] font-bold uppercase tracking-widest text-[10px] bg-natural-sidebar border border-natural-line text-natural-ink/50 transition-all hover:bg-natural-line"
                    >
                      {t.cancel}
                    </button>
                    <button 
                      onClick={saveTransaction}
                      className="flex-[2] p-5 rounded-[24px] font-bold uppercase tracking-widest text-sm bg-natural-primary text-white shadow-2xl shadow-natural-primary/20 transition-all hover:bg-[#1E3D1A] flex items-center justify-center gap-3 active:scale-95"
                    >
                      <Check className="w-6 h-6 border-2 border-white/20 rounded-full p-1" /> {t.save}
                    </button>
                 </div>
               </div>
             )}
          </motion.div>
        )}
      </main>

      {/* Floating Action Bar */}
      <nav className="fixed bottom-0 left-0 right-0 p-8 flex justify-center z-50 pointer-events-none">
        <div className="bg-white/70 backdrop-blur-2xl border border-white shadow-2xl rounded-full p-2.5 flex items-center gap-3 max-w-lg w-full justify-between pointer-events-auto">
          <button 
            onClick={() => setView('dash')}
            className={`flex-1 flex flex-col items-center justify-center py-4 rounded-full transition-all ${view === 'dash' ? 'bg-natural-primary text-white shadow-lg shadow-natural-primary/20' : 'text-natural-ink/30 hover:bg-natural-sidebar'}`}
          >
            <TrendingUp className="w-6 h-6" />
          </button>
          
          <label className="flex-[3] bg-natural-primary hover:bg-[#1E3D1A] text-white rounded-full p-5 cursor-pointer shadow-2xl shadow-natural-primary/30 flex items-center justify-center gap-3 transition-all active:scale-95 border border-white/10 group">
            <Camera className="w-8 h-8 transition-transform group-hover:scale-110" />
            <span className="font-black uppercase tracking-tighter text-base leading-none">{t.scanButton}</span>
            <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileUpload} />
          </label>

          <button 
            onClick={() => setView('history')}
            className={`flex-1 flex flex-col items-center justify-center py-4 rounded-full transition-all ${view === 'history' ? 'bg-natural-primary text-white shadow-lg shadow-natural-primary/20' : 'text-natural-ink/30 hover:bg-natural-sidebar'}`}
          >
            <History className="w-6 h-6" />
          </button>
        </div>
      </nav>
    </div>
  );
}

