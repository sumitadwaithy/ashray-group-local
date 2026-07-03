
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useData, resolveBackendUrl } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  FileText, Download, LogOut, MapPin, Building, AlertCircle, 
  ArrowRight, FileCheck, Scale, Map, ShieldCheck, 
  PieChart, CheckCircle2, Calendar, Clock, Check,
  Menu, X, Newspaper, ExternalLink, Gift, UserPlus, Users, Sparkles,
  Printer, Receipt, CreditCard, Wallet, Banknote, ChevronRight,
  FileDown, FileSpreadsheet, Share2, Eye, FileOutput, Send, RefreshCw,
  User, Shield, Mail, Phone, Landmark, Briefcase
} from 'lucide-react';
import { Referral } from '../types';
import PrintPreview from './PrintPreview';
import { StatementPrintView } from './StatementTemplate';

const DocumentActions = ({ url, name }: { url: string, name: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu if user clicks anywhere else
  useEffect(() => {
    const closeMenu = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', closeMenu);
    return () => document.removeEventListener('mousedown', closeMenu);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-gray-50 border border-gray-200 hover:bg-red-600 hover:text-white rounded-lg font-bold text-[10px] uppercase transition-all flex items-center gap-2"
      >
        Options <ChevronRight size={12} className={isOpen ? 'rotate-90' : ''} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 shadow-2xl rounded-xl z-[100] overflow-hidden">
          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-3 text-[11px] font-bold text-gray-700 hover:bg-red-50 hover:text-red-600 border-b border-gray-50"
          >
            <Eye size={14} /> VIEW ONLINE
          </a>
          <a 
            href={url.replace('/view/', '/download/')} 
             download={name || "Document.pdf"}

            className="flex items-center gap-3 px-4 py-3 text-[11px] font-bold text-gray-700 hover:bg-red-50 hover:text-red-600"
            onClick={() => setIsOpen(false)}
          >
            <Download size={14} /> DOWNLOAD PDF
          </a>
        </div>
      )}
    </div>
  );
};

export enum TransactionType {
  DEBIT = 'DEBIT',
  CREDIT = 'CREDIT'
}

interface ClientProfileProps {
  currentUser: any;
  handleLogout: () => void;
  docs: any[];
}

export const ClientProfile: React.FC<ClientProfileProps> = ({ currentUser, handleLogout, docs }) => {
  const { properties, referrals, addReferral, transactions, pendingReceipts, settings, pullFromCloud } = useData();
  const { t } = useLanguage();
  const ledgerRef = useRef<HTMLDivElement>(null);
  const [backendUrl, setBackendUrl] = useState('');
  
  useEffect(() => {
    resolveBackendUrl().then(setBackendUrl);
  }, []);
  
  // View State (Dashboard)
  const CONSOLIDATED_ID = '__consolidated__';
  const [selectedInvestmentId, setSelectedInvestmentId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'financials' | 'documents' | 'referrals' | 'profile'>('financials');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Referral Modal State
  const [isReferralModalOpen, setIsReferralModalOpen] = useState(false);
  const [referralForm, setReferralForm] = useState({ name: '', phone: '', notes: '' });
  const [referralSubmitting, setReferralSubmitting] = useState(false);
  const [referralSuccess, setReferralSuccess] = useState(false);

  // Receipt Modal State
  const [viewReceiptPdf, setViewReceiptPdf] = useState<string | null>(null);
  const [printReceiptPdf, setPrintReceiptPdf] = useState<string | null>(null);
  const [previewDoc, setPreviewDoc] = useState<any | null>(null);
  const [printDocUrl, setPrintDocUrl] = useState<string | null>(null);
  const [printDocTitle, setPrintDocTitle] = useState<string>('Document Print');
  const [isRefreshingLedger, setIsRefreshingLedger] = useState(false);
  const [showStatementPreview, setShowStatementPreview] = useState(false);
  const [showReferralPreview, setShowReferralPreview] = useState(false);

  // Derived State for Dashboard
  const activeInvestments = useMemo(() => currentUser?.investments || [], [currentUser]);
  const userReferrals = useMemo(() => referrals.filter(r => r.referrerClientId === currentUser?.id), [referrals, currentUser]);
  const totalReferralBonus = useMemo(() => userReferrals.reduce((sum, r) => sum + r.bonusAmount, 0), [userReferrals]);
  
  useEffect(() => {
    if (activeInvestments.length > 0 && !selectedInvestmentId) {
      if (activeInvestments.length > 1) {
        setSelectedInvestmentId(CONSOLIDATED_ID);
      } else {
        setSelectedInvestmentId(activeInvestments[0].propertyId + (activeInvestments[0].plotId || ''));
      }
    }
  }, [activeInvestments, selectedInvestmentId]);

  const currentInvestment = useMemo(() => {
    if (selectedInvestmentId === CONSOLIDATED_ID) {
      return {
        isConsolidated: true,
        propertyId: CONSOLIDATED_ID,
        plotId: CONSOLIDATED_ID,
        amount: activeInvestments.reduce((sum: number, inv: any) => sum + (inv.amount || 0), 0),
        purchaseDate: activeInvestments.reduce((earliest: string, inv: any) => {
          return !earliest || inv.purchaseDate < earliest ? inv.purchaseDate : earliest;
        }, ''),
      };
    }
    if (!selectedInvestmentId) return activeInvestments[0];
    return activeInvestments.find((inv: any) => (inv.propertyId + (inv.plotId || '')) === selectedInvestmentId) || activeInvestments[0];
  }, [activeInvestments, selectedInvestmentId]);

  const currentProperty = useMemo(() => {
    return properties.find(p => p.id === currentInvestment?.propertyId);
  }, [properties, currentInvestment]);

  const currentPlot = useMemo(() => {
    return currentProperty?.inventory?.find(p => p.id === currentInvestment?.plotId);
  }, [currentProperty, currentInvestment]);

  // Pre-compute financials for each individual investment, keyed by combined ID
  const perInvestmentFinancials = useMemo(() => {
    if (!currentUser || !transactions) return {};
    const clientTransactions = transactions.filter((tx: any) => tx.clientId === currentUser.id);
    const result: Record<string, any> = {};
    
    const matchesInvestment = (tx: any, inv: any) => {
      if (!tx.propertyId || tx.propertyId !== inv.propertyId) return false;
      if (tx.plotId && inv.plotId) return tx.plotId === inv.plotId;
      const invProp = properties.find(p => p.id === inv.propertyId);
      const invPlot = invProp?.inventory?.find((pl: any) => pl.id === inv.plotId);
      const plotNum = String(invPlot?.plotNumber || inv.plotId || '').trim();
      if (!plotNum || plotNum === 'N/A') return true;
      const particulars = (tx.particulars || '').toLowerCase();
      const cleanPlotNum = plotNum.toLowerCase().replace(/^plot\s*no\.?\s*/, '').replace(/^plot\s*/, '').trim();
      if (!cleanPlotNum) return true;
      if (particulars.includes(`plot no. ${cleanPlotNum}`) ||
          particulars.includes(`plot no: ${cleanPlotNum}`) ||
          particulars.includes(`plot ${cleanPlotNum}`) ||
          particulars.includes(`plot-${cleanPlotNum}`) ||
          particulars.includes(`unit ${cleanPlotNum}`) ||
          particulars.includes(`plot no. ${plotNum.toLowerCase()}`) ||
          particulars.includes(cleanPlotNum)) {
        return true;
      }
      const plotPattern = /plot\s*(?:no\.?|number|id)?[:\s\-#]*(\d+)/gi;
      let m;
      const found: string[] = [];
      while ((m = plotPattern.exec(particulars)) !== null) found.push(m[1]);
      if (found.length > 0) return found.includes(cleanPlotNum);
      return true;
    };

    activeInvestments.forEach((inv: any) => {
      const invId = inv.propertyId + (inv.plotId || '');
      const invPayments = clientTransactions
        .filter((tx: any) => matchesInvestment(tx, inv))
        .map((tx: any) => ({
          id: tx.id, date: tx.date, amount: tx.amount,
          type: tx.type === 'CREDIT' ? 'Credit' : 'Debit',
          description: tx.particulars, paymentMode: tx.method,
          reference: tx.referenceId,
          entryType: 'Payment' as 'Payment' | 'Bonus'
        }));
      
      const sorted = [...invPayments].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      const total = inv.amount || 0;
      let running = total;
      const ledger = sorted.map((entry: any) => {
        if (entry.type === 'Credit') running -= entry.amount;
        else running += entry.amount;
        return { ...entry, balanceAfter: running };
      });
      const credits = sorted.filter(p => p.type === 'Credit').reduce((s, p) => s + p.amount, 0);
      const due = Math.max(0, total - credits);
      const pct = total > 0 ? Math.min((credits / total) * 100, 100) : 0;
      
      result[invId] = { paid: credits, total, due, percent: pct, ledgerRows: ledger, isConsolidated: false };
    });
    
    // Consolidated financials using all client transactions (including unclassified)
    const allPayments = clientTransactions
      .map((tx: any) => ({
        id: tx.id, date: tx.date, amount: tx.amount,
        type: tx.type === 'CREDIT' ? 'Credit' : 'Debit',
        description: tx.particulars, paymentMode: tx.method,
        reference: tx.referenceId,
        entryType: 'Payment' as 'Payment' | 'Bonus'
      }));
    const allSorted = [...allPayments].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const totalAll = activeInvestments.reduce((sum: number, inv: any) => sum + (inv.amount || 0), 0);
    let runningAll = totalAll;
    const ledgerAll = allSorted.map((entry: any) => {
      if (entry.type === 'Credit') runningAll -= entry.amount;
      else runningAll += entry.amount;
      return { ...entry, balanceAfter: runningAll };
    });
    const creditsAll = allSorted.filter(p => p.type === 'Credit').reduce((s, p) => s + p.amount, 0);
    const dueAll = Math.max(0, totalAll - creditsAll);
    const pctAll = totalAll > 0 ? Math.min((creditsAll / totalAll) * 100, 100) : 0;
    result[CONSOLIDATED_ID] = { paid: creditsAll, total: totalAll, due: dueAll, percent: pctAll, ledgerRows: ledgerAll, isConsolidated: true };
    
    return result;
  }, [currentUser, activeInvestments, transactions]);

  // Derive displayed financials from selectedInvestmentId (source of truth)
  const investmentFinancials = useMemo(() => {
    const id = selectedInvestmentId || CONSOLIDATED_ID;
    const result = perInvestmentFinancials[id];
    if (result) return result;
    // Fallback: try consolidated if the specific investment lookup fails
    return perInvestmentFinancials[CONSOLIDATED_ID] || { paid: 0, total: 0, due: 0, percent: 0, ledgerRows: [], isConsolidated: true };
  }, [selectedInvestmentId, perInvestmentFinancials]);

  const statementTransactions = useMemo(() => {
    if (!currentUser || !currentInvestment) return [];
    
    const isConsolidated = investmentFinancials.isConsolidated;
    const label = isConsolidated ? 'Opening Balance (All Properties)' : 'Opening Balance (Total Liability)';

    const openingEntry = {
      id: 'opening_balance',
      date: currentInvestment.purchaseDate,
      particulars: label,
      amount: investmentFinancials.total,
      type: TransactionType.DEBIT,
      method: 'Opening',
      referenceId: 'OPENING',
      balance: investmentFinancials.total,
    };

    const txEntries = investmentFinancials.ledgerRows.map((entry: any, idx: number) => ({
      id: entry.id || `ledger_${idx}`,
      date: entry.date,
      particulars: entry.description,
      amount: entry.amount,
      type: entry.type === 'Credit' ? TransactionType.CREDIT : TransactionType.DEBIT,
      method: entry.paymentMode || 'N/A',
      referenceId: entry.reference || 'N/A',
      balance: entry.balanceAfter,
    }));

    return [openingEntry, ...txEntries];
  }, [currentUser, currentInvestment, investmentFinancials]);

  const statementTotals = useMemo(() => {
    const totalDebit = investmentFinancials.total;
    const totalCredit = investmentFinancials.paid;
    const balance = investmentFinancials.due;
    return { debit: totalDebit, credit: totalCredit, balance };
  }, [investmentFinancials]);

  // Handlers for Exporting/Printing
  const handlePrint = (e: React.MouseEvent) => { e.preventDefault(); setShowStatementPreview(true); };
  const handlePdf = (e: React.MouseEvent) => { e.preventDefault(); setShowStatementPreview(true); };
  const handleRefreshLedger = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsRefreshingLedger(true);
    try {
      await pullFromCloud();
    } finally {
      setIsRefreshingLedger(false);
    }
  };
  const handleExportExcel = (e: React.MouseEvent) => {
    e.preventDefault();
    const headers = ["Date", "Description", "Mode/Ref", "Debit (₹)", "Credit (₹)", "Balance (₹)"];
    const rows = investmentFinancials.ledgerRows.map((row: any) => [
      row.date, row.description, `${row.paymentMode || ''}/${row.reference || ''}`,
      row.type === 'Debit' ? row.amount : 0, row.type === 'Credit' ? row.amount : 0, row.balanceAfter
    ]);
    rows.unshift([currentInvestment?.purchaseDate || '', "Opening Balance", "Initial Recognition", investmentFinancials.total, 0, investmentFinancials.total]);
    const csvContent = [[`STATEMENT - ${currentUser?.name?.toUpperCase()}`], [`Property: ${currentProperty?.title}`], [], headers, ...rows]
      .map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.setAttribute("href", URL.createObjectURL(blob));
    link.setAttribute("download", `Statement_${currentUser?.name.replace(/\s+/g, '_')}.csv`);
    link.click();
  };

  // Referral Export/Print Handlers
  const handleReferralPrint = (e: React.MouseEvent) => { e.preventDefault(); setShowReferralPreview(true); };
  const handleReferralPdf = (e: React.MouseEvent) => { e.preventDefault(); setShowReferralPreview(true); };
  const handleReferralExcel = (e: React.MouseEvent) => {
    e.preventDefault();
    const headers = ["Friend Name", "Phone", "Status", "Date", "Bonus (₹)"];
    const rows = userReferrals.map(r => [r.refereeName, r.refereePhone, r.status, r.date, r.bonusAmount > 0 ? r.bonusAmount : '---']);
    const csvContent = [[`REFERRAL SUMMARY - ${currentUser?.name?.toUpperCase()}`], [], headers, ...rows]
      .map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.setAttribute("href", URL.createObjectURL(blob));
    link.setAttribute("download", `Referrals_${currentUser?.name.replace(/\s+/g, '_')}.csv`);
    link.click();
  };

  // Referral Submission

  const handleSubmitReferral = async (e: React.FormEvent) => {

    e.preventDefault();

    setReferralSubmitting(true);

    const newReferral: Referral = {

      id: `WEBREF_${Date.now()}`,

      referrerClientId: currentUser.id,

      refereeName: referralForm.name,

      refereePhone: referralForm.phone,

      status: 'Pending',

      bonusAmount: 0,

      date: new Date().toISOString().split('T')[0],

      notes: referralForm.notes

    };

    try {

      await fetch(`${backendUrl}/api/referral/upsert`, {

        method: 'POST',

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify(newReferral)

      });

    } catch (e) {
      console.error("Failed to post referral to backend:", e);
    }

    addReferral(newReferral);

    setReferralSubmitting(false);

    setReferralSuccess(true);

    setReferralForm({ name: '', phone: '', notes: '' });

    setTimeout(() => { setIsReferralModalOpen(false); setReferralSuccess(false); }, 3000);
  };

  // Valuation Logic
  const valuationData = useMemo(() => {
      if (!currentProperty || !currentInvestment) return null;
      const marketRate = currentProperty.currentMarketRate || currentProperty.ratePerSqft || 0;
      const plotSize = currentPlot?.size || currentProperty.plotSize || 0;
      const currentValuation = plotSize * marketRate;
      const purchasePrice = currentInvestment.amount;
      const appreciation = currentValuation - purchasePrice;
      const growthPercent = purchasePrice > 0 ? (appreciation / purchasePrice) * 100 : 0;
      return { purchasePrice, currentRate: marketRate, currentValuation, appreciation, growthPercent };
  }, [currentProperty, currentInvestment, currentPlot]);

  const formatPhoneNumber = (val: string) => val.replace(/\D/g, '').slice(0, 10);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 text-gray-900 print:bg-white print:p-0">
      <div className="bg-red-700 text-white pt-24 pb-20 px-4 print:hidden">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold font-playfair">{t('welcome_back')}, {currentUser.name}</h1>
                <p className="text-red-200 text-sm mt-1 uppercase tracking-wider font-bold">Client ID: {currentUser.id.toUpperCase()}</p>
            </div>
            <div className="flex gap-2">
                <button onClick={handleLogout} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors text-sm font-medium"><LogOut size={16}/> {t('logout')}</button>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative print:mt-0 print:px-0">
        <div className="flex flex-col lg:flex-row gap-8">
            <div className={`w-full lg:w-72 flex-shrink-0 space-y-4 print:hidden ${isSidebarOpen ? 'block' : 'hidden lg:block'}`}>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                    <div className="p-4 bg-gray-50 border-b border-gray-100 font-bold text-gray-700 flex justify-between items-center text-xs uppercase tracking-wider">
                        My Portfolio
                        <Building size={14} className="text-gray-400" />
                    </div>
                    <div className="divide-y divide-gray-50">
                        {activeInvestments.length > 1 && (
                            <button onClick={() => setSelectedInvestmentId(CONSOLIDATED_ID)} className={`w-full text-left p-4 hover:bg-gray-50 transition-colors group flex items-center justify-between ${selectedInvestmentId === CONSOLIDATED_ID ? 'bg-amber-50 border-l-4 border-amber-600' : ''}`}>
                                <div>
                                    <div className={`font-bold text-sm ${selectedInvestmentId === CONSOLIDATED_ID ? 'text-amber-700' : 'text-gray-800'}`}>Consolidated Ledger</div>
                                    <div className="text-xs text-gray-500 truncate max-w-[180px]">{activeInvestments.length} Properties Total</div>
                                </div>
                                <ChevronRight size={14} className={`transition-transform ${selectedInvestmentId === CONSOLIDATED_ID ? 'translate-x-1 text-amber-600' : 'text-gray-300 group-hover:translate-x-1'}`} />
                            </button>
                        )}
                        {activeInvestments.map((inv: any, idx: number) => {
                            const prop = properties.find(p => p.id === inv.propertyId);
                            const plot = prop?.inventory?.find(pl => pl.id === inv.plotId);
                            const invId = inv.propertyId + (inv.plotId || '');
                            const isSelected = invId === selectedInvestmentId;
                            return (
                                <button key={invId} onClick={() => setSelectedInvestmentId(invId)} className={`w-full text-left p-4 hover:bg-gray-50 transition-colors group flex items-center justify-between ${isSelected ? 'bg-red-50 border-l-4 border-red-600' : ''}`}>
                                    <div>
                                        <div className={`font-bold text-sm ${isSelected ? 'text-red-700' : 'text-gray-800'}`}>{plot ? `Plot No. ${plot.plotNumber}` : prop?.type}</div>
                                        <div className="text-xs text-gray-500 truncate max-w-[180px]">{prop?.title}</div>
                                        <div className="text-[10px] font-bold text-gray-400 mt-0.5">₹{(inv.amount || 0).toLocaleString('en-IN')}</div>
                                    </div>
                                    <ChevronRight size={14} className={`transition-transform ${isSelected ? 'translate-x-1 text-red-600' : 'text-gray-300 group-hover:translate-x-1'}`} />
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-xl shadow-lg p-6 text-white group cursor-pointer" onClick={() => setActiveTab('referrals')}>
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-orange-100">Referral Earnings</h3>
                        <Gift size={18} className="text-white/40 group-hover:scale-110 transition-transform"/>
                    </div>
                    <div className="mb-4">
                        <span className="text-3xl font-black">₹{totalReferralBonus.toLocaleString('en-IN')}</span>
                        <p className="text-[10px] text-orange-50 mt-1 flex items-center gap-1 font-bold">
                            <Sparkles size={10}/> FROM {userReferrals.filter(r => r.bonusAmount > 0).length} CONVERSIONS
                        </p>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); setIsReferralModalOpen(true); }} className="w-full bg-white/20 hover:bg-white/30 text-[10px] font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1 uppercase tracking-widest">
                        Submit Referral <ArrowRight size={12}/>
                    </button>
                </div>
            </div>

            <div className="flex-1 space-y-6">
                {(currentProperty || investmentFinancials.isConsolidated) && (
                    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden print:shadow-none print:border-none">
                        <div className="flex border-b border-gray-100 px-4 overflow-x-auto bg-gray-50/50 print:hidden">
                            {investmentFinancials.isConsolidated && (
                                <div className="px-4 py-4 bg-amber-50/50 w-full">
                                    <p className="text-[10px] font-bold text-amber-700 uppercase tracking-widest flex items-center gap-1.5">
                                        <PieChart size={14}/> Consolidated Ledger — All Properties
                                    </p>
                                </div>
                            )}
                            {!investmentFinancials.isConsolidated && <>
                                <TabButton active={activeTab === 'financials'} onClick={() => setActiveTab('financials')} icon={<PieChart size={16}/>} label="Financials" />
                                <TabButton active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={<User size={16}/>} label="Profile & KYC" />
                                <TabButton active={activeTab === 'documents'} onClick={() => setActiveTab('documents')} icon={<FileText size={16}/>} label="Documents" />
                                <TabButton active={activeTab === 'referrals'} onClick={() => setActiveTab('referrals')} icon={<Gift size={16}/>} label="Referrals & Rewards" />
                            </>}
                        </div>

                        <div className="p-6 print:p-0">
                            {activeTab === 'financials' && (
                                <div className="animate-fade-in space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 print:hidden">
                                        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group">
                                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Total Contract Value</p>
                                            <p className="text-2xl font-bold text-gray-900">₹{investmentFinancials.total.toLocaleString('en-IN')}</p>
                                            {investmentFinancials.isConsolidated && (
                                                <p className="text-[9px] text-gray-400 mt-1">Across {activeInvestments.length} properties</p>
                                            )}
                                        </div>
                                        <div className="bg-white p-5 rounded-2xl border border-green-100 shadow-sm relative overflow-hidden group">
                                            <p className="text-[10px] font-bold text-green-600 uppercase mb-2">Total Credits Applied</p>
                                            <p className="text-2xl font-bold text-green-800">₹{investmentFinancials.paid.toLocaleString('en-IN')}</p>
                                            <div className="mt-3 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-green-500 rounded-full transition-all duration-1000" style={{width: `${investmentFinancials.percent}%`}}></div>
                                            </div>
                                            <p className="text-[9px] text-green-600 mt-1 uppercase font-bold">Includes Referral Bonuses</p>
                                        </div>
                                        <div className="bg-white p-5 rounded-2xl border border-red-100 shadow-sm relative overflow-hidden group">
                                            <p className="text-[10px] font-bold text-red-600 uppercase mb-2">Balance Outstanding</p>
                                            <p className="text-2xl font-bold text-red-800">₹{investmentFinancials.due.toLocaleString('en-IN')}</p>
                                        </div>
                                    </div>

                                    <div ref={ledgerRef} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm print:border-none print:shadow-none">
                                        <div className="px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center bg-gray-50/50 gap-4 print:hidden">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-1.5 h-6 ${investmentFinancials.isConsolidated ? 'bg-amber-600' : 'bg-red-600'} rounded-full`}></div>
                                                <h3 className="font-bold text-gray-800 uppercase text-xs tracking-widest">{investmentFinancials.isConsolidated ? 'Consolidated Account Ledger' : 'Account Ledger'}</h3>
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                  type="button"
                                                  onClick={handleRefreshLedger}
                                                  disabled={isRefreshingLedger}
                                                  className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[10px] font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-60 transition-all uppercase"
                                                  title="Refresh ledger and receipt sync"
                                                >
                                                  <RefreshCw size={12} className={isRefreshingLedger ? 'animate-spin' : ''}/> Refresh
                                                </button>
                                                <button type="button" onClick={handlePrint} className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[10px] font-bold text-gray-600 hover:bg-gray-50 transition-all uppercase"><Printer size={12}/> Print</button>
                                                <div className="flex rounded-lg overflow-hidden border border-red-600 font-bold text-[10px] uppercase">
                                                    <button type="button" onClick={handlePdf} className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white hover:bg-red-700 transition-colors border-r border-red-500">PDF</button>
                                                    <button type="button" onClick={handleExportExcel} className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white hover:bg-red-700 transition-colors">Excel</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-xs text-left border-collapse">
                                                <thead className="bg-gray-100/80 text-gray-500 uppercase font-bold text-[10px] tracking-wider border-y border-gray-200">
                                                    <tr>
                                                        <th className="px-6 py-3 border-r border-gray-200">Date</th>
                                                        <th className="px-6 py-3 border-r border-gray-200">Description</th>
                                                        <th className="px-6 py-3 text-right border-r border-gray-200 w-28">Debit (₹)</th>
                                                        <th className="px-6 py-3 text-right border-r border-gray-200 w-28">Credit (₹)</th>
                                                        <th className="px-6 py-3 text-right border-r border-gray-200 w-32">Balance (₹)</th>
                                                        <th className="px-6 py-3 text-center w-20 print:hidden">Receipt</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-100">
                                                    <tr className="bg-gray-50/40">
                                                        <td className="px-6 py-4 font-mono text-gray-400 italic border-r border-gray-100">{currentInvestment?.purchaseDate}</td>
                                                        <td className="px-6 py-4 border-r border-gray-100 font-bold text-gray-500">Opening Balance (Total Liability)</td>
                                                        <td className="px-6 py-4 text-right font-bold">{investmentFinancials.total.toLocaleString('en-IN')}</td>
                                                        <td className="px-6 py-4 text-right text-gray-300 italic">---</td>
                                                        <td className="px-6 py-4 text-right font-bold">{investmentFinancials.total.toLocaleString('en-IN')}</td>
                                                        <td className="px-6 py-4 text-center print:hidden"><Receipt size={14} className="text-gray-300 mx-auto"/></td>
                                                    </tr>
                                                    {investmentFinancials.ledgerRows.map((entry: any, idx: number) => (
                                                        <tr key={idx} className={`hover:bg-red-50/30 transition-colors ${entry.entryType === 'Bonus' ? (entry.type === 'Debit' ? 'bg-red-50/30' : 'bg-orange-50/20') : ''}`}>
                                                            <td className="px-6 py-4 font-mono text-gray-700 border-r border-gray-100">{entry.date}</td>
                                                            <td className="px-6 py-4 border-r border-gray-100">
                                                                <div className="font-bold flex items-center gap-1.5">{(entry.description || '').startsWith('Referral Bonus') && <Gift size={14} className="text-orange-500 flex-shrink-0" />}{entry.description}</div>
                                                                <div className="text-[10px] text-gray-400">{entry.paymentMode}/{entry.reference}</div>
                                                            </td>
                                                            <td className={`px-6 py-4 text-right font-bold ${entry.type === 'Debit' ? 'text-red-600' : 'text-gray-300'}`}>{entry.type === 'Debit' ? entry.amount.toLocaleString('en-IN') : '---'}</td>
                                                            <td className={`px-6 py-4 text-right font-bold ${entry.entryType === 'Bonus' && entry.type !== 'Debit' ? 'text-orange-600' : entry.type === 'Credit' ? 'text-green-700' : 'text-gray-300'}`}>{entry.type === 'Credit' ? entry.amount.toLocaleString('en-IN') : '---'}</td>
                                                            <td className="px-6 py-4 text-right font-bold">{entry.balanceAfter.toLocaleString('en-IN')}</td>
                                                            <td className="px-6 py-4 text-center print:hidden">
                                                                {(() => {
                                                                     const receiptDoc = (docs || []).find(d => d.category === 'RECEIPT' && String(d.transactionId) === String(entry.id));
                                                                     const pendingRcpt = (pendingReceipts || []).find((r: any) => String(r.transactionId) === String(entry.id));
                                                                    const isPrintedStatus = !!receiptDoc || !!(pendingRcpt && (pendingRcpt.printed === true || pendingRcpt.printed === 'true' || pendingRcpt.printed === 1));
                                                                    const hasReceiptPdf = !!receiptDoc && receiptDoc.has_file !== false;
                                                                    const isPending = !!pendingRcpt && !isPrintedStatus;
                                                                    
                                                                     if (hasReceiptPdf) {
                                                                        const serveUrl = `${backendUrl}/api/doc/serve/${encodeURIComponent(receiptDoc.id)}`;
                                                                        return (
                                                                            <div className="flex justify-center gap-1.5">
                                                                                <button onClick={() => setViewReceiptPdf(serveUrl)} className="p-1.5 rounded-lg transition-all shadow-sm text-blue-600 bg-blue-50 hover:bg-blue-100" title="View Receipt">
                                                                                    <Eye size={16} />
                                                                                </button>
                                                                                <button onClick={() => setPrintReceiptPdf(serveUrl)} className="p-1.5 rounded-lg transition-all shadow-sm text-emerald-600 bg-emerald-50 hover:bg-emerald-100" title="Print Receipt">
                                                                                    <FileText size={16} />
                                                                                </button>
                                                                            </div>
                                                                        );
                                                                    }

                                                                    if (isPrintedStatus) {
                                                                        return (
                                                                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-50 text-amber-600 text-[9px] font-bold uppercase tracking-wider" title="Receipt was generated, but the PDF file has not finished syncing yet">
                                                                                <Clock size={12} /> Syncing
                                                                            </span>
                                                                        );
                                                                    }
                                                                    
                                                                    if (isPending) {
                                                                        return (
                                                                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-red-50 text-red-600 text-[9px] font-bold uppercase tracking-wider cursor-not-allowed" title="Pending Receipt">
                                                                                <Receipt size={12} /> Pending
                                                                            </span>
                                                                        );
                                                                    }
                                                                    
                                                                    return (
                                                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-red-50 text-red-500 text-[9px] font-bold uppercase tracking-wider cursor-not-allowed" title="No Receipt">
                                                                            <Receipt size={12} /> None
                                                                        </span>
                                                                    );
                                                                })()}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                                <tfoot className="bg-gray-100/80 border-t border-gray-200">
                                                    <tr>
                                                        <td colSpan={2} className="px-6 py-3 font-bold text-right uppercase text-[9px]">Summary</td>
                                                        <td className="px-6 py-3 text-right font-black">{investmentFinancials.total.toLocaleString('en-IN')}</td>
                                                        <td className="px-6 py-3 text-right font-black text-green-700">{investmentFinancials.paid.toLocaleString('en-IN')}</td>
                                                        <td className="px-6 py-3 text-right text-base font-black text-red-600 bg-red-50">₹{investmentFinancials.due.toLocaleString('en-IN')}</td>
                                                        <td className="print:hidden"></td>
                                                    </tr>
                                                </tfoot>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'referrals' && (
                                <div className="animate-fade-in space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-orange-50 p-8 rounded-3xl border border-orange-100 relative overflow-hidden group">
                                            <div className="absolute top-0 right-0 p-8 opacity-5 -mr-4 -mt-4 group-hover:scale-110 transition-transform"><UserPlus size={96}/></div>
                                            <h3 className="font-bold text-xl text-orange-900 mb-2">Help a friend invest</h3>
                                            <p className="text-orange-800 text-sm mb-6 leading-relaxed">Refer someone interested in land or property. When they buy, we allot a referral bonus directly to your account.</p>
                                            <button onClick={() => setIsReferralModalOpen(true)} className="bg-orange-600 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-orange-600/30 hover:bg-orange-700 transition-colors">Submit a Referral</button>
                                        </div>
                                        <div className="bg-gray-900 p-8 rounded-3xl text-white">
                                            <div className="flex justify-between items-start mb-6">
                                                <div>
                                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Total Bonus Earned</p>
                                                    <div className="text-4xl font-black text-orange-400">₹{totalReferralBonus.toLocaleString('en-IN')}</div>
                                                </div>
                                                <div className="p-4 bg-white/5 rounded-2xl"><Gift className="text-orange-400" size={32}/></div>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-orange-400 font-bold bg-white/5 p-3 rounded-xl border border-white/5">
                                                <Sparkles size={14}/> Referrals automagically apply as credits to your ledger.
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-bold text-gray-900 uppercase text-xs tracking-widest">Referral History</h3>
                                            <div className="flex items-center gap-2">
                                                <button type="button" onClick={handleReferralPrint} className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[10px] font-bold text-gray-600 hover:bg-gray-50 transition-all uppercase"><Printer size={12}/> Print</button>
                                                <div className="flex rounded-lg overflow-hidden border border-red-600 font-bold text-[10px] uppercase">
                                                    <button type="button" onClick={handleReferralPdf} className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white hover:bg-red-700 transition-colors border-r border-red-500">PDF</button>
                                                    <button type="button" onClick={handleReferralExcel} className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white hover:bg-red-700 transition-colors">Excel</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                                            <table className="w-full text-xs text-left">
                                                <thead className="bg-gray-50 text-gray-500 uppercase font-bold text-[9px] tracking-wider border-b border-gray-200">
                                                    <tr>
                                                        <th className="px-6 py-4">Friend Name</th>
                                                        <th className="px-6 py-4">Status</th>
                                                        <th className="px-6 py-4">Date</th>
                                                        <th className="px-6 py-4 text-right">Bonus (₹)</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-100">
                                                    {userReferrals.length > 0 ? userReferrals.map((ref: any, idx: number) => (
                                                        <tr key={idx} className="hover:bg-gray-50">
                                                            <td className="px-6 py-4">
                                                                <div className="font-bold text-gray-900">{ref.refereeName}</div>
                                                                <div className="text-[10px] text-gray-400">Ref ID: {ref.id.toUpperCase()}</div>
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                                                                    ref.status === 'Bonus Paid (Cash)' ? 'bg-blue-100 text-blue-700' :
                                                                    ref.status === 'Bonus Paid (Credit)' ? 'bg-green-100 text-green-700' :
                                                                    ref.status === 'Bonus Paid' ? 'bg-green-100 text-green-700' :
                                                                    ref.status === 'Converted' ? 'bg-blue-100 text-blue-700' :
                                                                    'bg-yellow-100 text-yellow-700'
                                                                }`}>{ref.status}</span>
                                                            </td>
                                                            <td className="px-6 py-4 text-gray-500">{ref.date}</td>
                                                            <td className="px-6 py-4 text-right font-bold text-orange-600">{ref.bonusAmount > 0 ? `₹${ref.bonusAmount.toLocaleString('en-IN')}` : '---'}</td>
                                                        </tr>
                                                    )) : (
                                                        <tr><td colSpan={4} className="p-12 text-center text-gray-400">No referral activity recorded yet.</td></tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}
                            
                            {activeTab === 'profile' && (
                                <div className="animate-fade-in max-w-4xl mx-auto py-4">
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                        {/* Identity & Contact Group */}
                                        <div className="space-y-8">
                                            
                                            {/* Group 1: Personal Details */}
                                            <div>
                                                <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest mb-4 border-b border-gray-200 pb-2">Personal Details</h3>
                                                <dl className="space-y-4 text-sm">
                                                    <div className="flex justify-between items-center group">
                                                        <dt className="text-gray-500 font-medium">Guardian Name</dt>
                                                        <dd className="font-semibold text-gray-900">{currentUser.fatherName || '-'}</dd>
                                                    </div>
                                                    <div className="flex justify-between items-center group">
                                                        <dt className="text-gray-500 font-medium">Occupation</dt>
                                                        <dd className="font-semibold text-gray-900">{currentUser.occupation || '-'}</dd>
                                                    </div>
                                                    <div className="flex justify-between items-center group">
                                                        <dt className="text-gray-500 font-medium">Gender & Age</dt>
                                                        <dd className="font-semibold text-gray-900">{currentUser.gender || 'N/A'} <span className="text-gray-300 mx-1">•</span> {currentUser.age || 'N/A'} Yrs</dd>
                                                    </div>
                                                    <div className="flex justify-between items-center group">
                                                        <dt className="text-gray-500 font-medium">Date of Birth</dt>
                                                        <dd className="font-mono text-xs font-bold text-gray-700 bg-gray-50 px-2 py-1 rounded border border-gray-100">{currentUser.dob || '-'}</dd>
                                                    </div>
                                                </dl>
                                            </div>

                                            {/* Group 2: Contact Info */}
                                            <div>
                                                <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest mb-4 border-b border-gray-200 pb-2">Contact Details</h3>
                                                <dl className="space-y-4 text-sm">
                                                    <div className="flex justify-between items-center">
                                                        <dt className="text-gray-500 font-medium flex items-center gap-2"><Phone size={14} className="text-gray-400"/> Phone</dt>
                                                        <dd className="font-mono text-xs font-bold text-gray-900">{currentUser.phone || '-'}</dd>
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <dt className="text-gray-500 font-medium flex items-center gap-2"><Mail size={14} className="text-gray-400"/> Email</dt>
                                                        <dd className="font-semibold text-gray-900">{currentUser.email || '-'}</dd>
                                                    </div>
                                                    <div className="pt-2">
                                                        <dt className="text-gray-500 font-medium flex items-center gap-2 mb-2"><MapPin size={14} className="text-gray-400"/> Registered Address</dt>
                                                        <dd className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                                            <p className="text-gray-800 font-medium leading-relaxed mb-2">
                                                                {currentUser.address || '-'}
                                                            </p>
                                                            {(currentUser.district || currentUser.state || currentUser.pincode) && (
                                                                <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">
                                                                    {[currentUser.district, currentUser.state, currentUser.pincode].filter(Boolean).join(', ')}
                                                                </p>
                                                            )}
                                                        </dd>
                                                    </div>
                                                </dl>
                                            </div>
                                        </div>

                                        {/* KYC & Financials Group */}
                                        <div className="space-y-8">
                                            
                                            {/* Group 3: Statutory KYC */}
                                            <div>
                                                <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest mb-4 border-b border-gray-200 pb-2">Statutory KYC</h3>
                                                <div className="flex flex-col gap-3">
                                                    <div className="border border-gray-200 rounded-xl p-4 flex justify-between items-center bg-white shadow-sm hover:border-gray-300 transition-colors">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                                                                <FileText size={14} className="text-gray-500" />
                                                            </div>
                                                            <span className="font-bold text-gray-700 text-sm">PAN Card</span>
                                                        </div>
                                                        <span className="font-mono font-bold tracking-widest text-gray-900">{currentUser.pan || '-'}</span>
                                                    </div>
                                                    <div className="border border-gray-200 rounded-xl p-4 flex justify-between items-center bg-white shadow-sm hover:border-gray-300 transition-colors">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                                                                <Shield size={14} className="text-gray-500" />
                                                            </div>
                                                            <span className="font-bold text-gray-700 text-sm">Aadhaar</span>
                                                        </div>
                                                        <span className="font-mono font-bold tracking-widest text-gray-900">{currentUser.aadhaar || '-'}</span>
                                                    </div>
                                                    <div className="border border-gray-200 rounded-xl p-4 flex justify-between items-center bg-white shadow-sm hover:border-gray-300 transition-colors">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100">
                                                                <Briefcase size={14} className="text-gray-500" />
                                                            </div>
                                                            <span className="font-bold text-gray-700 text-sm">GSTIN</span>
                                                        </div>
                                                        <span className="font-mono font-bold tracking-widest text-gray-900">{currentUser.gstin || '-'}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Group 4: Settlement Account */}
                                            <div>
                                                <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest mb-4 border-b border-gray-200 pb-2">Settlement Account</h3>
                                                <div className="relative rounded-2xl overflow-hidden bg-gray-900 p-6 shadow-xl pt-8 pb-10">
                                                    {/* Card Pattern overlay */}
                                                    <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '12px 12px'}}></div>
                                                    <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 opacity-10 pointer-events-none">
                                                        <Landmark size={180} className="text-white" />
                                                    </div>
                                                    
                                                    <div className="relative z-10">
                                                        <div className="flex justify-between items-end mb-8">
                                                            <div>
                                                                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">Bank Name</p>
                                                                <p className="text-xl text-white font-playfair tracking-wide">{currentUser.bankName || 'Not Provided'}</p>
                                                            </div>
                                                            <div className="w-10 h-8 rounded bg-gray-800/80 border border-gray-700/50 flex items-center justify-center shadow-inner">
                                                                <div className="w-4 h-4 rounded-full bg-gray-600/50 shadow-inner"></div>
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="mb-6">
                                                            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-2">Account Number</p>
                                                            <p className="text-white font-mono tracking-widest text-xl drop-shadow-sm font-medium">
                                                                {currentUser.accountNumber ? `•••• •••• •••• ${currentUser.accountNumber.slice(-4)}` : '•••• •••• •••• ••••'}
                                                            </p>
                                                        </div>
                                                        
                                                        <div className="flex justify-between items-center text-sm">
                                                            <div>
                                                                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">IFSC Code</p>
                                                                <p className="text-gray-200 font-mono tracking-wider font-bold">{currentUser.ifscCode || '---'}</p>
                                                            </div>
                                                            <div className="text-right">
                                                                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">Status</p>
                                                                <div className="flex items-center gap-1.5 justify-end">
                                                                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                                                                    <span className="text-emerald-400 font-bold text-[10px] uppercase tracking-wider">Active</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'documents' && (
  <div className="animate-fade-in">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-6 bg-red-600 rounded-full"></div>
        <h3 className="font-bold text-gray-800 uppercase text-xs tracking-widest">
          Property Documents
        </h3>
      </div>

      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
    {(docs || []).filter(d => d.clientId === currentUser?.id && d.category !== 'RECEIPT' && d.category !== 'REPORT' && d.type !== 'virtual').length} Documents Available
      </p>
    </div>

    {(docs || []).filter(d => d.clientId === currentUser?.id && d.category !== 'RECEIPT' && d.category !== 'REPORT' && d.type !== 'virtual').length > 0 ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {(docs || [])
          .filter(d => d.clientId === currentUser?.id && d.category !== 'RECEIPT' && d.category !== 'REPORT' && d.type !== 'virtual')
          .map((doc, idx) => {
            const isReceipt = doc.category === 'RECEIPT';
            const docName = doc.name || doc.file_name || doc.id;
            const viewUrl = `${backendUrl}/api/doc/serve/${encodeURIComponent(doc.id)}`;
            const downloadUrl = isReceipt
              ? `${backendUrl}/api/doc/serve/${encodeURIComponent(doc.id)}`
              : `${backendUrl}/api/doc/view/${encodeURIComponent(docName)}`;

            return (
              <div
                key={idx}
                className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all hover:shadow-md hover:border-red-100"
              >
                <div className="p-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${isReceipt ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                    {isReceipt ? (
                      <Receipt size={24} />
                    ) : doc.file_name?.includes('.pdf') || doc.type === 'pdf' ? (
                      <FileText size={24} />
                    ) : (
                      <FileSpreadsheet size={24} />
                    )}
                  </div>

                  <h4 className="font-bold text-gray-900 mb-1 truncate">
                    {isReceipt ? `Receipt - ${doc.payeeName || doc.name?.replace('Receipt_', '').replace(/\.pdf$/, '') || 'Unknown'}` : doc.name}
                  </h4>

                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                      {isReceipt ? 'Receipt' : doc.category || ""}
                    </span>

                    <span className="text-[10px] font-mono text-gray-400">
                      {doc.dateUploaded || doc.date || ""}
                    </span>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-red-600/90 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-3 backdrop-blur-[2px]">
                  
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(doc)}
                    className="flex items-center gap-2 bg-white text-red-600 px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-gray-50 transition-colors shadow-lg cursor-pointer"
                  >
                    <Eye size={16} /> Preview Document
                  </button>

                  <a
                    href={downloadUrl}
                    download
                    className="flex items-center gap-2 bg-red-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-red-800 transition-colors shadow-lg border border-red-500/30"
                  >
                    <Download size={16} /> Download PDF
                  </a>

                </div>
              </div>
            );
          })}
      </div>
    ) : (
      <div className="p-20 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <FileText size={24} className="text-gray-300" />
        </div>
        <h3 className="font-bold text-gray-900 mb-1">No documents found</h3>
        <p className="text-gray-500 text-sm">
          Documents for this property will appear here once uploaded.
        </p>
      </div>
    )}
  </div>
)}
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* REFERRAL SUBMISSION MODAL */}
      {isReferralModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
                {referralSuccess ? (
                    <div className="p-12 text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><Check className="text-green-600 w-8 h-8"/></div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Referral Submitted!</h3>
                        <p className="text-gray-500 text-sm">Our team will contact your friend and link their conversion to your rewards profile.</p>
                    </div>
                ) : (
                    <>
                        <div className="bg-orange-600 p-6 text-white flex justify-between items-center">
                            <h3 className="font-bold text-lg flex items-center gap-2"><UserPlus size={20}/> Submit a Referral</h3>
                            <button onClick={() => setIsReferralModalOpen(false)}><X/></button>
                        </div>
                        <form onSubmit={handleSubmitReferral} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Friend's Full Name</label>
                                <input required className="w-full p-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-orange-500" value={referralForm.name} onChange={e => setReferralForm({...referralForm, name: e.target.value})} placeholder="e.g. Rahul Sharma" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Friend's Phone Number</label>
                                <input required type="tel" className="w-full p-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-orange-500" value={referralForm.phone} onChange={e => setReferralForm({...referralForm, phone: e.target.value})} placeholder="+91 98765 00000" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Additional Notes (Optional)</label>
                                <textarea className="w-full p-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-orange-500" rows={2} value={referralForm.notes} onChange={e => setReferralForm({...referralForm, notes: e.target.value})} placeholder="Interested in Crystal City plots..." />
                            </div>
                            <button disabled={referralSubmitting} className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2">
                                {referralSubmitting ? <><RefreshCcw size={18} className="animate-spin"/> Submitting...</> : <><Send size={18}/> Send to Ashray Group</>}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
      )}

       {viewReceiptPdf && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center bg-slate-950/80 p-4 md:p-8 backdrop-blur-md overflow-y-auto" onClick={() => setViewReceiptPdf(null)}>
          <div 
            className="bg-white rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] w-full max-w-4xl h-[80vh] mt-4 md:mt-8 overflow-hidden flex flex-col relative animate-fade-in border border-white/20" 
            onClick={e => e.stopPropagation()}
          >
            {/* Elegant Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white flex-shrink-0 z-20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600 shadow-sm border border-red-100">
                  <Receipt size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 tracking-tight">Receipt Preview</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.15em]">Live Document</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a 
                  href={viewReceiptPdf} 
                  download 
                  className="hidden md:flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95"
                >
                  <Download size={14} /> Download
                </a>
                
                <button 
                  onClick={() => setViewReceiptPdf(null)} 
                  className="p-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all border border-red-100 group flex items-center gap-2 pr-3"
                  title="Close Preview"
                >
                  <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                  <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">Close</span>
                </button>
              </div>
            </div>
            
            {/* Viewer Stage */}
            <div className="flex-1 bg-gray-50/50 p-2 md:p-6 overflow-hidden flex flex-col">
              {viewReceiptPdf.endsWith('.pdf') || viewReceiptPdf.includes('/api/doc/') ? (
                <div className="flex-1 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden relative group">
                  <iframe 
                    src={`${viewReceiptPdf}#toolbar=0&navpanes=0&view=FitH`} 
                    className="absolute inset-0 w-full h-full border-0"
                    title="Receipt PDF" 
                  />
                  
                  {/* Floating Action for Mobile/Overlay */}
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-6">
                  <div className="w-24 h-24 bg-white rounded-[2rem] shadow-xl flex items-center justify-center border border-gray-50 text-gray-200">
                    <Receipt size={48} />
                  </div>
                  <div className="text-center">
                    <h4 className="text-lg font-bold text-gray-700">Preview Not Ready</h4>
                    <p className="text-sm text-gray-400 mt-2 max-w-xs mx-auto">
                      Your receipt is being generated and synced. Please try 
                      <button 
                        onClick={(e) => { e.preventDefault(); handleRefreshLedger(e as any); }}
                        className="mx-1.5 text-red-600 hover:underline font-bold"
                      >
                        refreshing
                      </button> 
                      the ledger.
                    </p>
                  </div>
                </div>
              )}
              
              {/* Trust Badge Footer */}
              <div className="mt-6 flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-widest px-2">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span>System Secure</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5"><Shield size={12}/> Authenticated</span>
                  <span>Ashray Group Digital</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {printReceiptPdf && (
        <PrintPreview
          open={!!printReceiptPdf}
          onClose={() => setPrintReceiptPdf(null)}
          title="Payment Receipt"
          companyName={settings?.companyName || 'Ashray Group'}
          taxId={`GST/PAN: ${settings?.taxId || settings?.gstNumber || settings?.panNumber || ''}`}
          defaultSettings={{ pageSize: 'A5', orientation: 'portrait', margins: 'none', scale: 100 }}
          centerContent={true}
        >
          <div className="w-full bg-white overflow-hidden" style={{ height: '210mm' }}>
            <iframe
              src={`${printReceiptPdf}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
              className="w-full h-full border-0 bg-white"
              title="Synced Receipt PDF"
            />
          </div>
        </PrintPreview>
      )}

      {showStatementPreview && currentUser && currentInvestment && (
        <StatementPrintView
          open={showStatementPreview}
          onClose={() => setShowStatementPreview(false)}
          title="Account Ledger"
          subtitle={`Customer Statement - ${currentUser.name}`}
          partyName={currentUser.name}
          partyDetails={`${currentUser.phone || ''}\n${currentUser.address || ''}\n${[currentUser.district, currentUser.state, currentUser.pincode].filter(Boolean).join(', ')}`}
          type="ledger"
          syncedSettings={settings}
          data={{
            transactions: statementTransactions,
            totals: statementTotals,
          }}
        />
      )}

      {showReferralPreview && currentUser && (
        <StatementPrintView
          open={showReferralPreview}
          onClose={() => setShowReferralPreview(false)}
          title="Referral History"
          subtitle={`Referral Statement - ${currentUser.name}`}
          partyName={currentUser.name}
          partyDetails={`${currentUser.phone || ''}\n${currentUser.address || ''}\n${[currentUser.district, currentUser.state, currentUser.pincode].filter(Boolean).join(', ')}`}
          type="ledger"
          syncedSettings={settings}
          data={{
            transactions: userReferrals.map(r => ({
              id: r.id,
              date: r.date,
              particulars: `Referral: ${r.refereeName} (${r.refereePhone})`,
              amount: r.bonusAmount,
              type: r.bonusAmount > 0 ? TransactionType.CREDIT : TransactionType.DEBIT,
              method: r.status,
              referenceId: r.id,
              displayBalance: r.bonusAmount,
            })),
            totals: {
              debit: 0,
              credit: totalReferralBonus,
              balance: totalReferralBonus,
            },
          }}
        />
      )}

      {previewDoc && (
        <div className="fixed inset-0 bg-slate-950/80 z-[100] flex items-start justify-center p-4 pt-28 md:p-8 md:pt-36 backdrop-blur-sm overflow-y-auto" onClick={() => setPreviewDoc(null)}>
          <div className="bg-slate-900 rounded-2xl w-full max-w-5xl h-[70vh] flex flex-col overflow-hidden shadow-2xl border border-slate-800" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center p-4 border-b border-slate-800 bg-slate-800/50">
              <h3 className="font-bold text-white flex items-center">
                <FileText size={18} className="mr-2 text-red-400" />
                {previewDoc.name}
              </h3>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    const docUrl = previewDoc.fileData && previewDoc.fileData.startsWith('data:') 
                      ? previewDoc.fileData 
                      : `${backendUrl}/api/doc/view/${encodeURIComponent(previewDoc.name || previewDoc.file_name || previewDoc.id)}`;
                    setPrintDocTitle(previewDoc.name || 'Document');
                    setPrintDocUrl(docUrl);
                  }}
                  className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                  title="Print Document"
                >
                  <Printer size={18} />
                </button>
                <button 
                  onClick={() => {
                    const a = document.createElement('a');
                    a.href = `${backendUrl}/api/doc/download/${encodeURIComponent(previewDoc.name || previewDoc.file_name || previewDoc.id)}`;
                    a.download = previewDoc.name || 'download';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                  }}
                  className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                  title="Download"
                >
                  <Download size={18} />
                </button>
                <button 
                  onClick={() => setPreviewDoc(null)}
                  className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-slate-950 overflow-auto flex items-center justify-center p-4">
              {previewDoc.fileData && previewDoc.fileData.startsWith('data:') ? (
                previewDoc.type === 'pdf' || previewDoc.name?.toLowerCase().endsWith('.pdf') ? (
                  <iframe src={previewDoc.fileData} className="w-full h-full rounded-lg bg-white" title={previewDoc.name} />
                ) : (
                  <img src={previewDoc.fileData} alt={previewDoc.name} className="max-w-full max-h-full object-contain rounded-lg" />
                )
              ) : (
                previewDoc.name?.toLowerCase().endsWith('.pdf') || previewDoc.file_name?.toLowerCase().endsWith('.pdf') || previewDoc.type === 'pdf' ? (
                  <iframe 
                    src={`${backendUrl}/api/doc/view/${encodeURIComponent(previewDoc.name || previewDoc.file_name || previewDoc.id)}`}
                    className="w-full h-full rounded-lg bg-white"
                    title={previewDoc.name}
                  />
                ) : (
                  <img 
                    src={`${backendUrl}/api/doc/view/${encodeURIComponent(previewDoc.name || previewDoc.file_name || previewDoc.id)}`}
                    alt={previewDoc.name}
                    className="max-w-full max-h-full object-contain rounded-lg"
                  />
                )
              )}
            </div>
          </div>
        </div>
      )}

      {printDocUrl && (
        <PrintPreview
          open={!!printDocUrl}
          onClose={() => setPrintDocUrl(null)}
          title={printDocTitle}
          companyName={settings?.companyName || 'Ashray Group'}
          taxId={`GST/PAN: ${settings?.taxId || settings?.gstNumber || settings?.panNumber || ''}`}
          defaultSettings={{ pageSize: 'A4', orientation: 'portrait', margins: 'none', scale: 100 }}
          centerContent={true}
        >
          <div className="w-full bg-white overflow-hidden" style={{ height: '297mm' }}>
            <iframe
              src={`${printDocUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
              className="w-full h-full border-0 bg-white"
              title="Synced Document PDF"
            />
          </div>
        </PrintPreview>
      )}
    </div>
  );
};

const TabButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
    <button type="button" onClick={onClick} className={`flex items-center gap-2 px-6 py-4 text-[10px] font-bold border-b-2 transition-all whitespace-nowrap uppercase tracking-widest ${active ? 'border-red-600 text-red-600 bg-red-50/50' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}>
        {icon} {label}
    </button>
);

const RefreshCcw = ({ size, className }: { size: number, className: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>
);

export default ClientProfile;
