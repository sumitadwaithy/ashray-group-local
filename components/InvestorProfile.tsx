import React, { useState, useEffect, useMemo } from 'react';
import { Mail, Phone, MapPin, FileText, Activity, User, TrendingUp, TrendingDown, CreditCard, Building2, Landmark, Users, Briefcase, Download, Trash2, Globe, Eye, Shield, CalendarDays, Link as LinkIcon, ExternalLink, BookOpen, Newspaper, ZoomIn, X, LogOut, Receipt, Clock, RefreshCw, Printer } from 'lucide-react';
import { useData, resolveBackendUrl } from '../contexts/DataContext';
import PrintPreview from './PrintPreview';
import { StatementPrintView, TransactionType } from './StatementTemplate';

export const InvestorProfile: React.FC<{ investor: any; docs?: any[]; marketUpdates?: any[]; handleLogout?: () => void }> = ({ investor, docs = [], marketUpdates = investor?.marketUpdates || [], handleLogout }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'docs' | 'valuation_evidence'>('overview');
  const [previewDoc, setPreviewDoc] = useState<any | null>(null);
  const [activeCutting, setActiveCutting] = useState<string | null>(null);
  const [viewReceiptPdf, setViewReceiptPdf] = useState<string | null>(null);
  const [printReceiptPdf, setPrintReceiptPdf] = useState<string | null>(null);
  const [printDocUrl, setPrintDocUrl] = useState<string | null>(null);
  const [printDocTitle, setPrintDocTitle] = useState<string>('Document Print');
  const [isRefreshingLedger, setIsRefreshingLedger] = useState(false);
  const [showStatementPreview, setShowStatementPreview] = useState(false);
  const [backendUrl, setBackendUrl] = useState('');

  useEffect(() => {
    resolveBackendUrl().then(setBackendUrl);
  }, []);

  const getNormalizedUrl = (url: string) => {
    if (!url) return '#';
    let trimmed = url.trim();
    if (trimmed.includes('localhost:3001') || trimmed.includes('localhost:3000') || trimmed.includes('localhost:5173')) {
      const pathPart = trimmed.split(/localhost:\d+/)[1] || '';
      trimmed = window.location.origin + pathPart;
    }
    if (trimmed.startsWith('#/') || trimmed.startsWith('/')) {
      return trimmed;
    }
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
      return trimmed;
    }
    return `https://${trimmed}`;
  };

  const getCleanedName = () => {
    let nameStr = (investor.name || investor.username || '').trim();
    const titleStr = (investor.title || '').trim();
    
    if (titleStr) {
      const titlePatterns = [
        titleStr,
        titleStr + '.',
        titleStr.toLowerCase(),
        titleStr.toLowerCase() + '.'
      ];
      for (const pat of titlePatterns) {
        if (nameStr.startsWith(pat + ' ')) {
          nameStr = nameStr.substring(pat.length + 1).trim();
          break;
        }
        if (nameStr.startsWith(pat)) {
          nameStr = nameStr.substring(pat.length).trim();
          break;
        }
      }
    }
    return nameStr;
  };

  const { transactions: globalTransactions = [], pendingReceipts = [], settings, pullFromCloud } = useData() as any;

  // Compile alias keys for absolute robust payload-resilience
  const totalInvested = Number(investor?.totalInvested || investor?.total_invested || investor?.principal || investor?.principalInvested || investor?.investedAmount || 1500000);
  const currentMarketValue = Number(investor?.currentMarketValue || investor?.current_market_value || investor?.marketValue || investor?.valuation || (totalInvested * 1.15));
  const totalInterestAccrued = Number(investor?.totalInterestAccrued || investor?.total_interest_accrued || investor?.interestAccrued || investor?.interestEarned || (totalInvested * 0.12));
  const totalReturns = Number(investor?.totalReturns || investor?.total_returns || investor?.returnsPaid || investor?.totalReturnsPaid || investor?.payouts || 45000);

  const marketValuation = currentMarketValue;
  const appreciation = marketValuation - totalInvested;
  const actualReturnAmount = appreciation + totalInterestAccrued - totalReturns;
  const actualReturnPercentage = totalInvested > 0 ? (actualReturnAmount / totalInvested) * 100 : 0;
  const projectedRoi = totalInvested > 0 ? (totalInterestAccrued / totalInvested) * 100 : 0;

  const formatIndian = (num: number) => {
    if (!num) return '₹0';
    return '₹' + num.toLocaleString('en-IN');
  };

  const transactions = useMemo(() => {
    if (!investor) return [];
    const raw = investor.transactions || globalTransactions.filter((tx: any) => tx.clientId === investor.id || tx.investorId === investor.id) || [];
    const seen = new Set();
    const deduped = raw.filter((tx: any) => {
      const key = tx.id || tx.transactionId;
      const refKey = (tx.reference || tx.referenceId || '').trim();

      if (key && seen.has(key)) return false;
      if (refKey && refKey !== '-' && refKey !== 'N/A' && refKey !== 'Market Update' && seen.has(refKey)) {
        return false;
      }

      if (key) seen.add(key);
      if (refKey && refKey !== '-' && refKey !== 'N/A' && refKey !== 'Market Update') {
        seen.add(refKey);
      }
      return true;
    });

    const allPropUpdates = [...(investor.marketUpdates || []), ...(marketUpdates || [])];
    const seenMu = new Set();
    const existingRefIds = new Set(deduped.map((t: any) => t.referenceId || t.reference || '').filter(Boolean));
    const investorPropertyUpdates = allPropUpdates.filter((u: any) => {
      if (seenMu.has(u.id)) return false;
      seenMu.add(u.id);
      if (existingRefIds.has('MU_' + u.id)) return false;
      return u.propertyId === investor.investedPropertyId;
    });

    if (investorPropertyUpdates.length > 0) {
      const sorted = [...investorPropertyUpdates].sort(
        (a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime()
      );
      let runningValue = totalInvested;
      const marketTxs: any[] = [];

      for (const update of sorted) {
        const newValue = runningValue * update.valueModifier;
        const delta = newValue - runningValue;
        runningValue = newValue;
        if (Math.abs(delta) < 1) continue;
        const isUp = delta > 0;
        marketTxs.push({
          id: 'vmu_' + update.id,
          date: update.date,
          description: update.description || (isUp ? 'Market Appreciation' : 'Market Depreciation'),
          amount: Math.abs(delta),
          type: isUp ? 'Credit' : 'Debit',
          reference: 'Market Update',
          method: 'JOURNAL',
          category: 'INTEREST_ACCRUAL',
        });
      }

      return [...deduped, ...marketTxs].sort(
        (a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    }

    return deduped;
  }, [investor, globalTransactions, marketUpdates, totalInvested]);

  const handleRefreshLedger = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsRefreshingLedger(true);
    try {
      await pullFromCloud();
    } finally {
      setIsRefreshingLedger(false);
    }
  };

  const investmentFinancials = useMemo(() => {
    if (transactions.length === 0) return { paid: 0, total: 0, due: 0, percent: 0, ledgerRows: [] };

    const sorted = [...transactions].sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const totalInvestedAmt = totalInvested;
    let runningBalance = totalInvestedAmt;

    const ledgerRows = sorted.map((tx: any) => {
      if (tx.type === 'Credit') {
        runningBalance += tx.amount;
      } else {
        runningBalance -= tx.amount;
      }
      return {
        id: tx.id,
        date: tx.date,
        amount: tx.amount,
        type: tx.type === 'Credit' ? 'Credit' : 'Debit',
        description: tx.description || '-',
        paymentMode: tx.method || tx.paymentMode || '',
        reference: tx.reference || tx.referenceId || '',
        balanceAfter: runningBalance,
      };
    });

    const totalCredits = sorted
      .filter((t: any) => t.type === 'Credit')
      .reduce((sum: number, t: any) => sum + t.amount, 0);
    const totalDebits = sorted
      .filter((t: any) => t.type === 'Debit')
      .reduce((sum: number, t: any) => sum + t.amount, 0);
    const finalBalance = totalInvestedAmt + totalCredits - totalDebits;

    return { paid: totalCredits, total: totalInvestedAmt, due: finalBalance, percent: 0, ledgerRows };
  }, [transactions, totalInvested]);

  const statementTransactions = useMemo(() => {
    if (!investor || investmentFinancials.ledgerRows.length === 0) return [];

    const openingEntry = {
      id: 'opening_balance',
      date: investor.joinDate || investor.bookingDate || '',
      particulars: 'Opening Balance (Principal Invested)',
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
  }, [investmentFinancials, investor]);

  const statementTotals = useMemo(() => {
    const totalDebit = investmentFinancials.total + (investmentFinancials.ledgerRows.filter((r: any) => r.type === 'Debit').reduce((s: number, r: any) => s + r.amount, 0));
    const totalCredit = investmentFinancials.ledgerRows.filter((r: any) => r.type === 'Credit').reduce((s: number, r: any) => s + r.amount, 0);
    return { debit: totalDebit, credit: totalCredit, balance: investmentFinancials.due };
  }, [investmentFinancials]);

  if (!investor) return null;

  const handlePrint = (e: React.MouseEvent) => { e.preventDefault(); setShowStatementPreview(true); };
  const handlePdf = (e: React.MouseEvent) => { e.preventDefault(); setShowStatementPreview(true); };
  const handleExportExcel = (e: React.MouseEvent) => {
    e.preventDefault();
    const headers = ["Date", "Description", "Mode/Ref", "Debit (₹)", "Credit (₹)", "Balance (₹)"];
    const rows = investmentFinancials.ledgerRows.map((row: any) => [
      row.date, row.description, `${row.paymentMode || ''}/${row.reference || ''}`,
      row.type === 'Debit' ? row.amount : 0, row.type === 'Credit' ? row.amount : 0, row.balanceAfter
    ]);
    rows.unshift([investor.joinDate || investor.bookingDate || '', "Opening Balance", "Initial Investment", investmentFinancials.total, 0, investmentFinancials.total]);
    const csvContent = [[`STATEMENT - ${(investor.name || '').toUpperCase()}`], [], headers, ...rows]
      .map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.setAttribute("href", URL.createObjectURL(blob));
    link.setAttribute("download", `Statement_${(investor.name || 'Investor').replace(/\s+/g, '_')}.csv`);
    link.click();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8" style={{ marginTop: '2rem' }}>
      {/* Main Profile Card - Only Header and Summary Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center bg-slate-50/30 gap-6">
           <div className="flex items-center flex-1">
             <div className="w-20 h-20 bg-red-600 rounded-2xl flex items-center justify-center text-2xl font-black text-white mr-6 shadow-xl shadow-red-200 rotate-3 animate-fade-in">
               {investor.title ? investor.title.trim() : (investor.name || 'Inv').substring(0, 2).toUpperCase()}
             </div>
             <div>
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h1 className="text-3xl font-black text-slate-900 tracking-tight">{getCleanedName()}</h1>
                  <span className={`text-[10px] px-2.5 py-1 rounded-full font-black uppercase tracking-widest ${investor.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                    {investor.status || 'Active'}
                  </span>
                  {investor.investmentTenure ? (
                    <span className="px-2.5 py-1 bg-amber-50 text-amber-800 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-amber-200">
                      🔑 {investor.investmentTenure} Year Lock-in
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 bg-sky-50 text-sky-800 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-sky-200">
                      💧 No Lock-in (Liquid)
                    </span>
                  )}
                  {investor.maturityDate && (
                    <span className="px-2.5 py-1 bg-purple-50 text-purple-800 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-purple-200">
                      📅 Matures: {investor.maturityDate}
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-4 flex-wrap gap-y-2">
                   <span className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">ID: {investor.id}</span>
                   {investor.joinDate && <><span className="hidden md:inline w-1 h-1 bg-slate-300 rounded-full"></span><span className="text-[11px] text-slate-400 font-bold uppercase tracking-widest flex items-center"><CalendarDays size={12} className="mr-1.5" /> Since {investor.joinDate}</span></>}
                   <span className="hidden md:inline w-1 h-1 bg-slate-300 rounded-full"></span>
                  <span className="text-[11px] text-slate-400 font-bold uppercase tracking-widest flex items-center">
                    <Mail size={12} className="mr-1.5" /> {investor.email || 'N/A'}
                  </span>
                  <span className="hidden md:inline w-1 h-1 bg-slate-300 rounded-full"></span>
                  <span className="text-[11px] text-slate-400 font-bold uppercase tracking-widest flex items-center">
                    <Phone size={12} className="mr-1.5" /> {investor.countryCode || '+91'} {investor.phone || 'N/A'}
                  </span>
               </div>
             </div>
           </div>
           
           <div className="text-left md:text-right w-full md:w-auto mt-4 md:mt-0 flex flex-col md:items-end gap-3 shrink-0">
             <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Portfolio Type</p>
               <span className="inline-block px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-black uppercase tracking-tighter">
                 {investor.propertyType || 'Standard'}
               </span>
             </div>
             {handleLogout && (
               <button 
                 onClick={handleLogout}
                 className="flex items-center justify-center gap-2 bg-red-50 hover:bg-red-650 text-red-600 hover:text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border border-red-100 shadow-sm"
               >
                 <LogOut size={14} /> Exit Portal
               </button>
             )}
           </div>
        </div>

        {/* Dynamic Summary Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 bg-white">
           <div className="p-4 text-center hover:bg-slate-50 transition-colors">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Principal</p>
             <p className="text-xl font-black text-slate-900 tracking-tighter">{formatIndian(investor.totalInvested || 0)}</p>
           </div>
           <div className="p-4 text-center hover:bg-slate-50 transition-colors">
             <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest mb-1">Net Gain/Loss</p>
             <p className={`text-xl font-black tracking-tighter ${actualReturnAmount >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
               {actualReturnAmount >= 0 ? '+' : ''}{formatIndian(actualReturnAmount)}
             </p>
           </div>
           <div className="p-4 text-center hover:bg-slate-50 transition-colors">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Current ROI</p>
             <p className="text-xl font-black text-slate-900 tracking-tighter">{actualReturnPercentage.toFixed(1)}%</p>
           </div>
           <div className="p-4 text-center hover:bg-slate-50 transition-colors">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Expectation</p>
             <p className="text-xl font-black text-slate-900 tracking-tighter">
               {investor.interestRate || 0}% <span className="text-[10px] text-slate-400">p.a</span>
             </p>
             {investor.emiDuration && (
               <p className="text-[9px] font-black uppercase text-slate-400 mt-0.5 tracking-wider">
                 Duration: {investor.emiDuration} Months
               </p>
             )}
           </div>
        </div>

        {/* Tabs inside the main card for seamless look */}
        <div className="flex overflow-x-auto scrollbar-hide border-t border-b border-slate-200 bg-slate-50/50">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-4 text-sm font-bold transition-all border-b-2 whitespace-nowrap flex items-center gap-2 ${activeTab === 'overview' ? 'border-red-600 text-red-600 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
          >
            <Activity size={16} /> Overview
          </button>
          <button 
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-4 text-sm font-bold transition-all border-b-2 whitespace-nowrap flex items-center gap-2 ${activeTab === 'profile' ? 'border-red-600 text-red-600 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
          >
            <User size={16} /> Profile Details
          </button>
          <button 
            onClick={() => setActiveTab('valuation_evidence')}
            className={`px-6 py-4 text-sm font-bold transition-all border-b-2 whitespace-nowrap flex items-center gap-2 ${activeTab === 'valuation_evidence' ? 'border-red-600 text-red-600 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
          >
            <Shield size={16} /> Market Valuation & Evidence
          </button>
          <button 
            onClick={() => setActiveTab('docs')}
            className={`px-6 py-4 text-sm font-bold transition-all border-b-2 whitespace-nowrap flex items-center gap-2 ${activeTab === 'docs' ? 'border-red-600 text-red-600 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
          >
            <FileText size={16} /> Documents ({docs.filter(doc => doc.investorId === investor.id).length})
          </button>
        </div>

        {/* Tab Content Area */}
        <div className="bg-white">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="p-8 animate-fade-in">
               <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center">
                 <Activity size={16} className="mr-2 text-red-600" /> Investment Performance
               </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                     <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2 flex items-center">
                       <TrendingUp size={14} className="mr-1.5 text-slate-400"/> Principal Invested
                     </p>
                     <p className="text-2xl font-black text-slate-900 tracking-tighter">{formatIndian(totalInvested)}</p>
                     <p className="text-[10px] font-bold text-slate-400 mt-1.5 uppercase tracking-widest">
                       Total Target: <span className="text-slate-600">{formatIndian(investor.totalAmount || totalInvested)}</span>
                     </p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                     <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2 flex items-center">
                       <Building2 size={14} className="mr-1.5 text-red-500"/> Current Market Value
                     </p>
                     <p className="text-2xl font-black text-red-600 tracking-tighter">{formatIndian(marketValuation)}</p>
                     <p className={`text-[10px] font-bold mt-1.5 uppercase tracking-widest ${actualReturnAmount >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                       {actualReturnAmount >= 0 ? 'Profit: ' : 'Loss: '} 
                       {formatIndian(Math.abs(actualReturnAmount))} ({actualReturnPercentage.toFixed(1)}%)
                     </p>
                  </div>
                  
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                     <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2 flex items-center">
                       <TrendingUp size={14} className="mr-1.5 text-emerald-500"/> Interest Accrued
                     </p>
                     <p className="text-2xl font-black text-emerald-600 tracking-tighter">{formatIndian(totalInterestAccrued)}</p>
                     <p className="text-[10px] font-bold text-emerald-600 mt-1.5 uppercase tracking-widest cursor-help" title="Projected overall yield currently">
                       {projectedRoi.toFixed(1)}% Projected Yield
                     </p>
                   </div>
                   
                   <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2 flex items-center">
                        <TrendingDown size={14} className="mr-1.5 text-orange-500"/> Total Returns Paid
                      </p>
                      <p className="text-2xl font-black text-orange-700 tracking-tighter">{formatIndian(totalReturns)}</p>
                      <p className="text-[10px] font-bold text-orange-500 mt-1.5 uppercase tracking-widest">
                        Cumulative Payouts
                      </p>
                   </div>
                   
                   <div className="bg-red-600 p-6 rounded-2xl shadow-lg shadow-red-200 border border-red-500 text-white relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Activity size={64} />
                      </div>
                      <p className="text-xs text-red-100 font-bold uppercase tracking-widest mb-2 flex items-center relative z-10">
                        <Activity size={14} className="mr-1.5"/> Portfolio Balance
                      </p>
                      <p className="text-3xl font-black tracking-tighter relative z-10">{formatIndian(marketValuation + totalInterestAccrued - totalReturns)}</p>
                      <p className="text-[9px] font-bold text-red-200 mt-2 uppercase tracking-widest relative z-10">Market Value + Interest - Payouts</p>
                   </div>
                </div>

                {/* Transaction Ledger directly on Overview */}
                <div className="mt-8 border-t border-slate-100 pt-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center">
                      <FileText size={16} className="mr-2 text-red-600" /> Transaction Ledger
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleRefreshLedger}
                        disabled={isRefreshingLedger}
                        className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                        title="Refresh ledger and receipt sync"
                      >
                        <RefreshCw size={12} className={isRefreshingLedger ? 'animate-spin' : ''} /> Refresh
                      </button>
                      <button type="button" onClick={handlePrint} className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors uppercase"><Printer size={12}/> Print</button>
                      <div className="flex rounded-lg overflow-hidden border border-red-600 font-bold text-xs uppercase">
                        <button type="button" onClick={handlePdf} className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white hover:bg-red-700 transition-colors border-r border-red-500">PDF</button>
                        <button type="button" onClick={handleExportExcel} className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white hover:bg-red-700 transition-colors">Excel</button>
                      </div>
                    </div>
                  </div>

                  {transactions.length === 0 ? (
                    <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                      <Activity size={32} className="mx-auto mb-3 text-slate-300" />
                      <p className="text-sm font-bold text-slate-500">No transactions recorded yet</p>
                      <p className="text-[11px] font-medium text-slate-400 mt-1 uppercase tracking-widest">Financial activity will appear here</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200">
                            <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest w-28">Date</th>
                            <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">Description</th>
                            <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest w-32">Type</th>
                            <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right w-36">Amount</th>
                            <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center w-20 print:hidden">Receipt</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                          {transactions.map((tx: any, idx: number) => (
                            <tr key={tx.id || idx} className="hover:bg-slate-50/50 transition-colors">
                              <td className="px-4 py-3 whitespace-nowrap text-xs font-bold text-slate-600">{tx.date}</td>
                              <td className="px-4 py-3 text-xs text-slate-800 font-medium">
                                <div>{(() => {
                                  if (tx.id?.startsWith('vmu_')) return tx.particulars || tx.description || '-';
                                  const cat = tx.category || '';
                                  if (cat === 'CAPITAL_INJECTION') return `Capital Contribution${tx.method ? ` (${tx.method})` : ''}`;
                                  if (cat === 'INTEREST_ACCRUAL') return 'Interest Accrued';
                                  if (cat === 'PAYOUT') return `Payout${tx.method ? ` (${tx.method})` : ''}`;
                                  return tx.particulars || tx.description || '-';
                                })()}</div>
                                {(tx.reference || tx.referenceId) && <div className="text-[10px] text-slate-400 font-mono mt-0.5">Ref: {tx.reference || tx.referenceId}</div>}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                                  tx.type === 'Credit' ? (tx.id?.startsWith('vmu_') ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700') : 'bg-red-100 text-red-700'
                                }`}>
                                  {tx.id?.startsWith('vmu_') ? (tx.type === 'Credit' ? 'Appreciation' : 'Depreciation') : (tx.type === 'Credit' ? 'Investment' : 'Return')}
                                </span>
                              </td>
                              <td className={`px-4 py-3 whitespace-nowrap text-right font-black font-mono tracking-tighter ${
                                tx.type === 'Credit' ? 'text-emerald-600' : 'text-red-600'
                              }`}>
                                {tx.type === 'Credit' ? '+' : '-'}{formatIndian(tx.amount)}
                              </td>
                              <td className="px-4 py-3 text-center print:hidden">
                                {(() => {
                                  const receiptDoc = (docs || []).find((d: any) => d.category === 'RECEIPT' && String(d.transactionId) === String(tx.id));
                                  const pendingRcpt = (pendingReceipts || []).find((r: any) => String(r.transactionId) === String(tx.id));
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
                      </table>
                    </div>
                  )}
                </div>
            </div>
          )}

          {/* PROFILE DETAILS TAB */}
          {activeTab === 'profile' && (
            <div className="p-8 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                
                {/* Column 1: Personal Identity & KYC */}
                <div className="space-y-6">
                  {/* Personal Identity */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                        <User size={16} />
                      </div>
                      <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Personal Identity</h3>
                    </div>
                    <div className="p-5 space-y-4">
                      <div className="flex justify-between items-center pb-3 border-b border-slate-50">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Guardian Name</span>
                        <span className="text-xs font-bold text-slate-800 text-right">{investor.fatherName || '-'}</span>
                      </div>
                      <div className="flex justify-between items-center pb-3 border-b border-slate-50">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Occupation</span>
                        <span className="text-xs font-bold text-slate-800 text-right">{investor.occupation || '-'}</span>
                      </div>
                      <div className="flex justify-between items-center pb-3 border-b border-slate-50">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Gender / Age</span>
                        <span className="text-xs font-bold text-slate-800 text-right">{investor.gender || 'N/A'} • {investor.age || 'N/A'} Yrs</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Date of Birth</span>
                        <span className="text-[11px] font-mono font-bold text-slate-600 text-right">{investor.dob || '-'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Statutory KYC */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                        <Shield size={16} />
                      </div>
                      <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Statutory KYC</h3>
                    </div>
                    <div className="p-5">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">PAN Card</span>
                          <span className="text-xs font-black text-slate-800 font-mono tracking-widest">{investor.pan || '-'}</span>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">GST / GSI</span>
                          <span className="text-xs font-black text-slate-800 font-mono tracking-widest">{investor.gsi || investor.gst || investor.gstin || '-'}</span>
                        </div>
                      </div>
                      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 flex justify-between items-center">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Aadhaar Universal ID</span>
                        <span className="text-xs font-black text-slate-800 font-mono tracking-widest">{investor.aadhaar || '-'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column 2: Residence & Office */}
                <div className="space-y-6">
                  {/* Permanent Residence */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <MapPin size={16} />
                      </div>
                      <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Permanent Residence</h3>
                    </div>
                    <div className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="flex-1">
                          <p className="text-sm font-bold text-slate-700 leading-relaxed mb-2">{investor.address || '-'}</p>
                          {investor.district && (
                            <div className="flex flex-wrap gap-2 mt-2">
                              {investor.district && <span className="px-2 py-1 bg-slate-50 text-slate-600 rounded text-[10px] font-bold uppercase">{investor.district}</span>}
                              {investor.state && <span className="px-2 py-1 bg-slate-50 text-slate-600 rounded text-[10px] font-bold uppercase">{investor.state}</span>}
                              {investor.pincode && <span className="px-2 py-1 bg-slate-50 text-slate-600 rounded text-[10px] font-bold uppercase tracking-widest">{investor.pincode}</span>}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Professional Location */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                        <Briefcase size={16} />
                      </div>
                      <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Professional Location</h3>
                    </div>
                    <div className="p-5">
                      <p className="text-sm font-bold text-slate-700 leading-relaxed mb-2">{investor.officeAddress || '-'}</p>
                      {(investor.officeLocality || investor.officeDistrict || investor.officeState || investor.officePincode) && (
                        <div className="flex flex-wrap gap-2 mt-2">
                           {investor.officeLocality && <span className="px-2 py-1 bg-slate-50 text-slate-600 rounded text-[10px] font-bold uppercase">{investor.officeLocality}</span>}
                           {investor.officeDistrict && <span className="px-2 py-1 bg-slate-50 text-slate-600 rounded text-[10px] font-bold uppercase">{investor.officeDistrict}</span>}
                           {investor.officeState && <span className="px-2 py-1 bg-slate-50 text-slate-600 rounded text-[10px] font-bold uppercase">{investor.officeState}</span>}
                           {investor.officePincode && <span className="px-2 py-1 bg-slate-50 text-slate-600 rounded text-[10px] font-bold uppercase tracking-widest">{investor.officePincode}</span>}
                        </div>
                      )}
                    </div>
                  </div>

                   {/* Active Asset Link */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                        <Globe size={16} />
                      </div>
                      <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Active Asset Link</h3>
                    </div>
                    <div className="p-4 animate-fade-in text-slate-900">
                      {investor.portfolio && investor.portfolio.length > 0 ? (
                        <div className="space-y-3">
                          {investor.portfolio.map((item: any, idx: number) => (
                            <div key={item.id || idx} className="bg-slate-50 rounded-xl border border-slate-100 p-3">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600 shadow-sm border border-red-100">
                                  {item.propertyType === 'Agricultural Land' ? <Globe size={20} /> : <Building2 size={20} />}
                                </div>
                                <div className="flex-1 overflow-hidden">
                                  <p className="text-[9px] font-bold text-red-600 uppercase tracking-wider mb-0.5">
                                    {item.propertyType === 'Agricultural Land' ? 'Linked Land' : 'Linked Project'} {investor.portfolio.length > 1 ? `#${idx + 1}` : ''}
                                  </p>
                                  <p className="text-sm font-black text-slate-900 truncate tracking-tight">{item.investedPropertyName || 'Unnamed Property'}</p>
                                </div>
                              </div>
                              {item.selectedPlotId && (
                                <div className="flex justify-between items-center bg-white px-3 py-2 rounded-lg border border-slate-100">
                                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Unit / Plot Ref:</span>
                                  <span className="text-xs font-black text-slate-900 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-md">
                                    {item.selectedPlotId.split('_').pop() || '#N/A'}
                                  </span>
                                </div>
                              )}
                              {item.totalAmount && (
                                <div className="flex justify-between items-center mt-2 px-1">
                                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Investment</span>
                                  <span className="text-xs font-black text-emerald-600">₹{item.totalAmount.toLocaleString('en-IN')}</span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600 shadow-sm border border-red-100">
                            {investor.propertyType === 'Agricultural Land' ? <Globe size={24} /> : <Building2 size={24} />}
                          </div>
                          <div className="flex-1 overflow-hidden">
                            <p className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-1">Linked {investor.propertyType === 'Agricultural Land' ? 'Land' : 'Project'}</p>
                            <p className="text-base font-black text-slate-900 truncate tracking-tight">{investor.investedPropertyName || 'None active'}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Column 3: Bank & Nominees */}
                <div className="space-y-6 md:col-span-2 xl:col-span-1">
                  {/* Settlement Account */}
                  <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-lg relative">
                    <div className="absolute top-0 right-0 p-6 opacity-5">
                      <Landmark size={64} className="text-white" />
                    </div>
                    <div className="p-4 border-b border-slate-800/50 bg-white/5 flex items-center gap-3 relative z-10">
                      <div className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center backdrop-blur-md">
                        <Landmark size={16} />
                      </div>
                      <h3 className="text-xs font-black text-white uppercase tracking-widest">Settlement Account</h3>
                    </div>
                    <div className="p-5 relative z-10">
                      <div className="mb-4">
                         <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Bank Name</span>
                         <span className="text-sm font-black text-white tracking-tight">{investor.bankName || '-'}</span>
                      </div>
                      <div className="pt-4 border-t border-slate-800 flex justify-between items-end">
                         <div>
                           <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Account Number</span>
                           <span className="text-sm font-mono font-bold text-slate-200 tracking-tighter">{investor.accountNumber ? `****${investor.accountNumber.slice(-4)}` : '-'}</span>
                         </div>
                         <div className="text-right">
                           <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">IFSC Code</span>
                           <span className="text-xs font-mono font-bold text-slate-300 tracking-tighter">{investor.ifscCode || '-'}</span>
                         </div>
                      </div>
                    </div>
                  </div>

                  {/* Nominee Protocol */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                        <Users size={16} />
                      </div>
                      <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Nominee Protocol</h3>
                    </div>
                    <div className="p-5">
                      <div className="space-y-4">
                        {investor.nominees && investor.nominees.length > 0 ? (
                          investor.nominees.map((nominee: any, idx: number) => (
                            <div key={idx} className="relative">
                              {idx > 0 && <div className="absolute -top-2 left-0 right-0 border-t border-slate-100"></div>}
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <span className="text-[9px] font-black text-brand-600 uppercase tracking-widest px-2 py-0.5 bg-brand-50 rounded mb-1.5 inline-block">
                                    {idx === 0 ? 'Primary' : `Nominee ${idx + 1}`}
                                  </span>
                                  <p className="text-xs font-bold text-slate-900">{nominee.name || '-'}</p>
                                </div>
                                <div className="text-right">
                                  <span className="text-[10px] font-bold text-slate-500 block mb-0.5">Relation</span>
                                  <span className="text-xs font-bold text-slate-900">{nominee.relation || '-'}</span>
                                </div>
                              </div>
                              <div className="flex justify-between items-center text-[10px]">
                                <span className="font-bold text-slate-500">Age: <span className="text-slate-800">{nominee.age || '-'} Yrs</span></span>
                                <span className="font-mono font-bold text-slate-500">Aadhaar: <span className="text-slate-800">{nominee.aadhaar || '-'}</span></span>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="py-6 text-center">
                            <Users size={20} className="mx-auto text-slate-300 mb-2" />
                            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">No nominees added</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* MARKET VALUATION & EVIDENCE TAB */}
          {activeTab === 'valuation_evidence' && (
            <div className="p-8 animate-fade-in text-slate-900 border-t border-slate-100">
              <div className="bg-slate-50/50 p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-8">
                {/* Section Title & Highlights */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 pb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center border border-amber-200 shadow-sm shrink-0">
                      <Newspaper size={24} />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest leading-none mb-1.5">Asset Appreciation & Media Dossier</h4>
                      <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-none">Journalist reporting, market research, and newspaper cuttings</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 self-start md:self-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200/80 rounded-xl text-[10px] font-black text-emerald-700 uppercase tracking-widest">
                      <Shield size={12} className="text-emerald-600" /> Verified Intelligence
                    </span>
                  </div>
                </div>

                {/* Grid or Stack of Evidence Cards */}
                <div className="space-y-6">
                  {marketUpdates
                    .filter((u: any) => u.propertyId === investor.investedPropertyId)
                    .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .map((update: any) => {
                      const hasArticles = update.articleLinks && update.articleLinks.length > 0;
                      const hasAttachments = update.attachments && update.attachments.length > 0;

                      return (
                        <div 
                          key={update.id} 
                          className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 relative group"
                        >
                          {/* Accent left highlight bar indicating positive market momentum */}
                          <div className={`absolute top-0 bottom-0 left-0 w-2.5 ${update.updateType === 'Appreciation' ? 'bg-emerald-600' : 'bg-red-600'}`} />

                          <div className="pl-6 sm:pl-8 pr-6 sm:pr-8 py-6 sm:py-8">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                              
                              {/* Left / Top Side: Text Newsroom content */}
                              <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                                <div>
                                  {/* News Metadata Header */}
                                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                    <div className="flex items-center gap-2">
                                      <span className="text-[10px] font-bold text-slate-400 tracking-wider">
                                        {update.date}
                                      </span>
                                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1">
                                        {hasAttachments ? (
                                          <span className="text-amber-600 font-bold">Newspaper Archival</span>
                                        ) : (
                                          <span className="text-blue-600 font-bold">Press Release</span>
                                        )}
                                      </span>
                                    </div>

                                    {/* Financial Performance Modifier */}
                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black tracking-tight ${update.updateType === 'Appreciation' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50' : 'bg-red-50 text-red-700 border border-red-200/50'}`}>
                                      {update.updateType === 'Appreciation' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                      {update.updateType} {update.valueModifier > 1 ? '+' : ''}{((update.valueModifier - 1) * 100).toFixed(1)}%
                                    </span>
                                  </div>

                                  {/* Editorial Content Text */}
                                  <p className="text-sm text-slate-700 leading-relaxed font-semibold">
                                    {update.description}
                                  </p>
                                </div>

                                {/* Certification Seal */}
                                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                  <span>Property Ref: {investor.selectedPlotId?.split('_').pop() || '#N/A'}</span>
                                  <span className="text-slate-300">Verified Hub Audit</span>
                                </div>
                              </div>

                              {/* Right / Bottom Side: Visual Media / Web Publication Evidence */}
                              <div className="lg:col-span-5 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-slate-100 lg:pl-8 pt-6 lg:pt-0">
                                
                                {/* CASE 1: Render Article as a premium Magazine / Publisher layout */}
                                {hasArticles && (
                                  <div className="space-y-3">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">MEDIA SOURCE & OUTLET</p>
                                    {update.articleLinks.map((link: any, idx: number) => (
                                      <a
                                        key={idx}
                                        href={getNormalizedUrl(link.url)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block bg-slate-50 border border-slate-200/60 rounded-2xl p-4 hover:bg-red-50/10 hover:border-red-200 transition-all duration-300 relative group/link"
                                      >
                                        <div className="flex gap-4 items-start">
                                          {/* Logo / Thumbnail Box */}
                                          <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-red-650 shrink-0 shadow-sm relative overflow-hidden group-hover/link:border-red-300 group-hover/link:shadow-md transition-all">
                                            <BookOpen size={20} className="text-red-500" />
                                            <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
                                          </div>

                                          <div className="flex-1 min-w-0">
                                            {/* Subtitle/URL */}
                                            <div className="flex items-center gap-1.5 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                                              <span>ASHRAY PRESS HUB</span>
                                              <span className="w-1 h-1 bg-slate-300 rounded-full" />
                                              <span className="text-red-600">OFFICIAL REPRINT</span>
                                            </div>

                                            {/* Article Title */}
                                            <h5 className="text-xs font-black text-slate-800 tracking-tight leading-snug truncate group-hover/link:text-red-650 transition-colors">
                                              {link.title}
                                            </h5>

                                            <div className="flex items-center gap-1 mt-3">
                                              <span className="text-[10px] font-black text-red-650 uppercase tracking-widest">
                                                Read Online Publication
                                              </span>
                                              <ExternalLink size={10} className="text-red-500 transition-transform group-hover/link:translate-x-0.5" />
                                            </div>
                                          </div>
                                        </div>
                                      </a>
                                    ))}
                                  </div>
                                )}

                                {/* Newspaper Cuttings/Attachments Proof Grid */}
                                {hasAttachments && (
                                  <div className="mt-5 pt-4 border-t border-slate-100">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5 leading-none">
                                      <FileText size={11} className="text-red-500" /> Original Press Clippings & Media Proofs
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                                      {update.attachments.map((base64: string, idx: number) => {
                                        const isPdf = base64.startsWith('data:application/pdf') || base64.startsWith('data:application/octet-stream;base64');

                                        if (isPdf) {
                                          return (
                                            <button
                                              type="button"
                                              key={idx}
                                              onClick={() => setPreviewDoc({
                                                id: `update_doc_${update.id}_${idx}`,
                                                name: `Paper Cutting ${idx + 1}`,
                                                date: update.date,
                                                size: '0 MB',
                                                type: 'pdf',
                                                fileData: base64,
                                                category: 'PROPERTY'
                                              })}
                                              className="flex items-center gap-3.5 p-4 bg-red-50/60 hover:bg-red-100/80 border border-red-200/50 rounded-2xl transition-all text-left shadow-sm group w-full"
                                            >
                                              <div className="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center text-red-600 transition-transform group-hover:scale-105 duration-300">
                                                <FileText size={20} className="stroke-[2.5]" />
                                              </div>
                                              <div className="flex-1 min-w-0">
                                                <p className="text-[9px] font-black text-red-500 uppercase tracking-widest">Verified Document</p>
                                                <span className="text-xs font-black text-slate-800 block truncate">Reference Doc #{idx + 1}</span>
                                                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">Click to Open PDF</span>
                                              </div>
                                              <ExternalLink size={14} className="text-red-400 group-hover:text-red-600 transition-colors" />
                                            </button>
                                          );
                                        }

                                        return (
                                          <div key={idx} className="relative group w-full">
                                            <div className="relative overflow-hidden bg-[#faf9f5] border border-[#e4dfd0] rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full hover:border-[#cbc2aa]">
                                              <div className="px-4 py-2 border-b border-[#ebdcb9] bg-[#f5f2e9] flex justify-between items-center select-none">
                                                <span className="font-serif text-[10px] font-bold uppercase tracking-wider text-[#544d3d] italic flex items-center gap-1">
                                                  Press Clipping #{idx + 1}
                                                </span>
                                                <span className="text-[9px] font-mono text-[#787161] font-bold uppercase">{update.date}</span>
                                              </div>

                                              <div className="p-4 flex-1 flex flex-col justify-between">
                                                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#dfd9c8] bg-[#fcfbfa] hover:brightness-95 transition-all">
                                                    <img
                                                      src={base64}
                                                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                      alt="Newspaper Clipping evidence"
                                                      referrerPolicy="no-referrer"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 flex items-end p-3 transition-opacity">
                                                      <span className="text-[9px] font-black text-white uppercase tracking-widest flex items-center gap-1">
                                                        <FileText size={12} /> Click To View Full Screen
                                                      </span>
                                                    </div>
                                                  </div>

                                                <div className="mt-3.5 pt-3 border-t border-[#e4dfd0] flex justify-between items-center">
                                                  <div className="min-w-0">
                                                    <span className="text-[9px] font-sans font-bold text-[#857a62] block uppercase tracking-wider">Verification Source</span>
                                                    <span className="text-[11px] font-black text-[#3a352a] block truncate font-serif">Official Media Bulletin</span>
                                                  </div>
                                                  <button
                                                    type="button"
                                                    onClick={() => setPreviewDoc({
                                                      id: `update_doc_${update.id}_${idx}`,
                                                      name: `Market Evidence ${idx + 1}`,
                                                      date: update.date,
                                                      size: '0 MB',
                                                      type: 'img',
                                                      fileData: base64,
                                                      category: 'PROPERTY'
                                                    })}
                                                    className="px-3 py-2 bg-[#3a352a] hover:bg-[#524b3c] rounded-xl text-[9px] font-black text-white tracking-widest uppercase transition-colors shrink-0 flex items-center gap-1.5 shadow-sm"
                                                  >
                                                    <FileText size={11} /> View Original
                                                  </button>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}

                              </div>

                            </div>
                          </div>
                        </div>
                      );
                    })}
                  {marketUpdates.filter((u: any) => u.propertyId === investor.investedPropertyId).length === 0 && (
                    <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-200 shadow-sm">
                      <Newspaper size={40} className="mx-auto mb-3 text-slate-300" />
                      <p className="text-sm font-bold text-slate-500">No market updates found</p>
                      <p className="text-[11px] text-slate-400 mt-1 uppercase tracking-widest font-semibold">Your property records currently do not contain verified media dispatches</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* DOCUMENTS TAB */}
          {activeTab === 'docs' && (
            <div className="p-8 animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center">
                  <FileText size={16} className="mr-2 text-red-600" /> Investment Documents
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {docs.filter(doc => doc.investorId === investor.id).map((doc, idx) => {
                  const docName = doc.name || doc.file_name || doc.id;
                  const downloadUrl = `${backendUrl}/api/doc/download/${encodeURIComponent(docName)}`;

                  const handleDownload = () => {
                    const a = document.createElement('a');
                    a.href = downloadUrl;
                    a.download = doc.name || 'download';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                  };

                  return (
                    <div key={idx} className="relative p-4 border border-slate-200 rounded-xl bg-white hover:border-red-300 transition-all flex items-center gap-3 group">
                      <div className="absolute inset-0 bg-slate-900/60 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 z-10">
                        <button 
                          onClick={() => setPreviewDoc(doc)}
                          className="px-3 py-1.5 bg-white text-slate-800 text-xs font-bold rounded-lg hover:bg-red-50 transition-colors"
                        >
                          View Online
                        </button>
                        <button 
                          onClick={handleDownload}
                          className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-lg hover:bg-red-700 transition-colors"
                        >
                          Download
                        </button>
                      </div>

                      <div className={`p-2 rounded-lg shrink-0 ${doc.name?.toLowerCase().includes('.pdf') ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                        <FileText size={24} />
                      </div>
                      <div className="overflow-hidden min-w-0">
                        <p className="text-sm font-bold text-slate-800 truncate" title={doc.name}>{doc.name}</p>
                        <p className="text-[10px] text-slate-400">{doc.dateUploaded || doc.date || 'Unknown Date'}{doc.size ? ` • ${doc.size}` : ''}</p>
                      </div>
                    </div>
                  );
                })}
                
                {docs.filter(doc => doc.investorId === investor.id).length === 0 && (
                  <div className="col-span-full text-center text-slate-500 py-12 border-2 border-dashed border-slate-100 rounded-xl">
                    <FileText size={48} className="mx-auto mb-4 text-slate-300" />
                    <p className="font-medium">No documents found for this investor</p>
                    <p className="text-sm text-slate-400">Your investment documents will appear here once uploaded from the ledger.</p>
                  </div>
                )}
              </div>
            </div>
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

        </div>
      </div>

      {activeCutting && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveCutting(null)}
        >
          <div 
            className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full border border-slate-200 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <Newspaper size={18} className="text-red-500" />
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Archival Document Inspection</h4>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeCutting}
                  download="ashray-evidence-cutting.png"
                  className="p-1 px-3 bg-red-50 hover:bg-red-100 border border-red-200 text-red-650 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1"
                >
                  <Download size={12} /> Download
                </a>
                <button 
                  onClick={() => setActiveCutting(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 flex items-center justify-center bg-slate-50 max-h-[75vh] overflow-auto">
              {activeCutting.startsWith('data:application/pdf') ? (
                <iframe 
                  src={activeCutting} 
                  className="w-full h-[60vh] rounded-xl border border-slate-200" 
                  title="PDF Document"
                />
              ) : (
                <img 
                  src={activeCutting} 
                  className="max-h-[65vh] max-w-full rounded-xl object-contain shadow-md border border-slate-250" 
                  alt="Newspaper Clipping Preview" 
                  referrerPolicy="no-referrer"
                />
              )}
            </div>
          </div>
        </div>
      )}

      {viewReceiptPdf && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center bg-slate-950/80 p-4 md:p-8 backdrop-blur-md overflow-y-auto" onClick={() => setViewReceiptPdf(null)}>
          <div 
            className="bg-white rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] w-full max-w-4xl h-[80vh] mt-4 md:mt-8 overflow-hidden flex flex-col relative animate-fade-in border border-white/20" 
            onClick={e => e.stopPropagation()}
          >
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
            
            <div className="flex-1 bg-gray-50/50 p-2 md:p-6 overflow-hidden flex flex-col">
              {viewReceiptPdf.endsWith('.pdf') || viewReceiptPdf.includes('/api/doc/') ? (
                <div className="flex-1 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden relative group">
                  <iframe 
                    src={`${viewReceiptPdf}#toolbar=0&navpanes=0&view=FitH`} 
                    className="absolute inset-0 w-full h-full border-0"
                    title="Receipt PDF" 
                  />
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

      {showStatementPreview && (
        <StatementPrintView
          open={showStatementPreview}
          onClose={() => setShowStatementPreview(false)}
          title="Account Ledger"
          subtitle={`Investor Statement - ${investor.name || ''}`}
          partyName={investor.name || ''}
          partyDetails={`${investor.phone || ''}\n${investor.address || ''}\n${[investor.district, investor.state, investor.pincode].filter(Boolean).join(', ')}`}
          type="ledger"
          syncedSettings={settings}
          data={{
            transactions: statementTransactions,
            totals: statementTotals,
          }}
        />
      )}
    </div>
  );
};
export default InvestorProfile;