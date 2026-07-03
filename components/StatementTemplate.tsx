import React, { useEffect, useMemo, useState } from 'react';
import PrintPreview, { usePrint, PrintFooter } from './PrintPreview';

export enum TransactionType {
  DEBIT = 'DEBIT',
  CREDIT = 'CREDIT'
}

export interface Transaction {
  id: string;
  date: string;
  particulars: string;
  amount: number;
  type: TransactionType;
  method: string;
  referenceId?: string;
  clientId?: string;
  propertyId?: string;
  balance?: number;
  balanceAfter?: number;
  displayBalance?: number;
}

import { getBackendUrl } from '../utils/backendUrl';
const BACKEND_URL = getBackendUrl();

interface StatementTemplateProps {
  title: string;
  subtitle?: string;
  dateRange?: string;
  data: {
    transactions?: Transaction[];
    totals?: {
      debit: number;
      credit: number;
      balance: number;
    };
    amount?: number;
    method?: string;
    referenceId?: string;
    date?: string;
    particulars?: string;
    company?: CompanyData;
    manager?: {
      managerPhone?: string;
    };
  };
  type: 'ledger' | 'receipt' | 'entry' | 'summary';
  partyName?: string;
  partyDetails?: string;
  footer?: React.ReactNode;
  summaryCards?: Array<{
    label: string;
    value: string | number;
    valueColor?: string;
  }>;
}

interface CompanyData {
  companyName?: string;
  entityType?: string;
  companyPan?: string;
  companyEmail?: string;
  companyWebsite?: string;
  licenseRegistrationNumber?: string;
  urcNumber?: string;
  managerPosition?: string;
  managerAddress?: string;
  managerPAN?: string;
  managerAadhaar?: string;
  managerPhone?: string;
  managerCountryCode?: string;
  companyAddress?: string;
  companyLocality?: string;
  companyDistrict?: string;
  companyState?: string;
  companyPincode?: string;
}

const getAddressPinCode = (address: any) => address?.pinCode || address?.pincode || address?.companyPincode || '';

const getCompanyAddress = (settings: any) => {
  if (!settings) return {};
  if (settings.companyAddresses && settings.companyAddresses.length > 0) {
    return settings.companyAddresses[0];
  }
  return {
    addressLine: settings.companyAddress || settings.addressLine || settings.address || '',
    locality: settings.companyLocality || settings.locality || '',
    district: settings.companyDistrict || settings.district || '',
    state: settings.companyState || settings.state || '',
    pinCode: settings.companyPincode || settings.pinCode || settings.pincode || '',
  };
};

const getSettingsCompleteness = (settings: any) => {
  if (!settings) return 0;
  const address = getCompanyAddress(settings);

  return [
    settings.companyName,
    settings.companyLogo,
    settings.companyWatermark,
    settings.companyEmail || settings.email,
    settings.companyWebsite || settings.website,
    settings.licenseRegistrationNumber || settings.registrationNumber || settings.regNo,
    settings.managerNumber || settings.managerPhone || settings.registeredPhone || settings.companyPhone || settings.phone,
    address.addressLine || address.address,
    getAddressPinCode(address),
    settings.managers?.[0]?.phone,
  ].filter(Boolean).length;
};

const pickBestSettings = (syncedSettings: any, fetchedSettings: any) => {
  if (!syncedSettings) return fetchedSettings;
  if (!fetchedSettings) return syncedSettings;

  return getSettingsCompleteness(syncedSettings) >= getSettingsCompleteness(fetchedSettings)
    ? syncedSettings
    : fetchedSettings;
};

const normalizeCompanySettings = (settings: any) => {
  if (!settings) return null;

  const address = getCompanyAddress(settings);
  const manager = settings.managers?.[0] || {};
  const phone = settings.managerPhone
    || settings.managerNumber
    || settings.companyPhone
    || settings.mobileNumber
    || settings.contactNumber
    || settings.phoneNumber
    || manager.phone
    || manager.mobile
    || manager.contactNumber
    || settings.registeredPhone
    || settings.phone
    || settings.mobile
    || settings.contact
    || '';

  const normalizedAddress = {
    addressLine: address.addressLine || settings.companyAddress || '',
    locality: address.locality || settings.companyLocality || '',
    district: address.district || settings.companyDistrict || '',
    state: address.state || settings.companyState || '',
    pinCode: address.pinCode || settings.companyPincode || '',
  };

  return {
    ...settings,
    companyName: settings.companyName || 'Ashray Group',
    companyEmail: settings.companyEmail || '',
    companyWebsite: settings.companyWebsite || '',
    licenseRegistrationNumber: settings.licenseRegistrationNumber || '',
    companyLogo: settings.companyLogo || settings.logo || '',
    companyWatermark: settings.companyWatermark || settings.companyLogo || settings.logo || '',
    managerPhone: phone,
    companyAddresses: [normalizedAddress],
    companyAddress: normalizedAddress.addressLine,
    companyLocality: normalizedAddress.locality,
    companyDistrict: normalizedAddress.district,
    companyState: normalizedAddress.state,
    companyPincode: normalizedAddress.pinCode,
    managers: [{
      ...manager,
      phone,
    }],
  };
};

const formatIndian = (amount: number): string => {
  if (amount == null || isNaN(amount)) return '0.00';
  const absAmount = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (absAmount >= 10000000) {
    return `${sign}${(absAmount / 10000000).toFixed(2)} Cr`;
  } else if (absAmount >= 100000) {
    return `${sign}${(absAmount / 100000).toFixed(2)} Lakh`;
  }
  return `${sign}${absAmount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
};

const formatDrCr = (amount: number): string => {
  const abs = Math.abs(amount);
  const suffix = amount < 0 ? ' Cr' : ' Dr';
  return `${abs.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${suffix}`;
};

const formatIndianWords = (amount: number): string => {
  if (amount == null || isNaN(amount)) return 'Zero';
  if (amount === 0) return 'Zero';
  const a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const n = Math.floor(Math.abs(amount));
  if (n >= 10000000) {
    const cr = Math.floor(n / 10000000);
    const rem = n % 10000000;
    return `${a[cr]} Crore ${formatIndianWords(rem)}`;
  }
  if (n >= 100000) {
    const lakh = Math.floor(n / 100000);
    const rem = n % 100000;
    return `${b[Math.floor(lakh / 10)]} ${a[lakh % 10]} Lakh ${formatIndianWords(rem)}`;
  }
  if (n >= 1000) {
    const thou = Math.floor(n / 1000);
    const rem = n % 1000;
    return `${a[thou]} Thousand ${formatIndianWords(rem)}`;
  }
  if (n >= 100) {
    const h = Math.floor(n / 100);
    const rem = n % 100;
    return `${a[h]} Hundred ${formatIndianWords(rem)}`;
  }
  if (n >= 20) {
    return `${b[Math.floor(n / 10)]} ${a[n % 10]}`;
  }
  return a[n];
};

export const StatementContent: React.FC<StatementTemplateProps & { settings: any }> = ({
  title,
  subtitle,
  dateRange,
  data,
  type,
  partyName,
  partyDetails,
  footer,
  settings
}) => {
  const { settings: printSettings } = usePrint();

  const formatCurrency = formatIndian;
  const transactions = data.transactions || [];

  const getPageSlices = (extraFirstPageReserved = 0, minFirstCap = 4, maxFirstCap = 12) => {
    if (transactions.length === 0) return [[]];

    const PAGE_SIZES_LOCAL = {
      A4: { w: 210, h: 297 },
      A3: { w: 297, h: 420 },
      A5: { w: 148, h: 210 },
      Letter: { w: 216, h: 279 },
      Legal: { w: 216, h: 356 },
    };

    const pageSizeKey = (printSettings?.pageSize || "A4") as keyof typeof PAGE_SIZES_LOCAL;
    const size = PAGE_SIZES_LOCAL[pageSizeKey] || PAGE_SIZES_LOCAL["A4"];
    const isLandscape = printSettings?.orientation === "landscape";
    const totalHeight = isLandscape ? size.w : size.h;

    let marginTopVal = 12;
    let marginBottomVal = 12;

    if (printSettings) {
      if (printSettings.margins === 'narrow') {
        marginTopVal = 6;
        marginBottomVal = 6;
      } else if (printSettings.margins === 'normal') {
        marginTopVal = 12;
        marginBottomVal = 12;
      } else if (printSettings.margins === 'wide') {
        marginTopVal = 20;
        marginBottomVal = 20;
      } else if (printSettings.margins === 'custom') {
        marginTopVal = printSettings.marginTop ?? 25;
        marginBottomVal = printSettings.marginBottom ?? 25;
      }
    }

    const availableHeight = totalHeight - (marginTopVal + marginBottomVal);

    const headerHeight = 65;
    const titleHeight = 25;
    const partyHeight = (partyName || partyDetails) ? 35 : 0;
    const baseFirstPageOccupied = headerHeight + titleHeight + partyHeight;

    const firstPageRemainingMultipage = availableHeight - baseFirstPageOccupied - extraFirstPageReserved - 15;

    const subsequentPageHeaderHeight = 20;
    const subsequentPageRemaining = availableHeight - subsequentPageHeaderHeight - 15;

    const totalsHeight = 12;
    const termsHeight = 35;
    const firstPageRemainingSinglepage = availableHeight - baseFirstPageOccupied - extraFirstPageReserved - totalsHeight - termsHeight - 15;

    const rowHeight = 11;
    let firstPageLimitSingle = Math.max(1, Math.floor(firstPageRemainingSinglepage / rowHeight));
    let firstPageLimitMulti = Math.max(1, Math.floor(firstPageRemainingMultipage / rowHeight));

    let subsequentPageLimit = Math.max(2, Math.floor(subsequentPageRemaining / rowHeight));

    firstPageLimitSingle = Math.min(Math.max(3, firstPageLimitSingle), 10);
    firstPageLimitMulti = Math.min(Math.max(minFirstCap, firstPageLimitMulti), maxFirstCap);
    firstPageLimitSingle = Math.min(firstPageLimitSingle, firstPageLimitMulti);
    subsequentPageLimit = Math.min(Math.max(5, subsequentPageLimit), 15);

    if (transactions.length <= firstPageLimitSingle) {
      return [transactions];
    }

    const slices = [];
    slices.push(transactions.slice(0, firstPageLimitMulti));

    let current = firstPageLimitMulti;
    while (current < transactions.length) {
      const isLastPage = (current + subsequentPageLimit) >= transactions.length;
      let limit = subsequentPageLimit;
      if (isLastPage) {
        const lastPageRemaining = subsequentPageRemaining - totalsHeight - termsHeight;
        limit = Math.max(2, Math.floor(lastPageRemaining / rowHeight));
        limit = Math.min(limit, subsequentPageLimit);
      }

      const chunk = transactions.slice(current, current + limit);
      if (chunk.length > 0) {
        slices.push(chunk);
        current += chunk.length;
      } else {
        break;
      }
    }

    return slices;
  };

  const WatermarkOverlay = () => {
    const watermarkSrc = settings?.companyWatermark || settings?.companyLogo;
    if (!watermarkSrc) return null;
    return (
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0.08,
          zIndex: 0,
          pointerEvents: "none"
        }}
      >
        <img
          src={watermarkSrc}
          style={{
            width: "75%",
            maxWidth: "750px",
            height: "auto",
            objectFit: "contain",
          }}
        />
      </div>
    );
  };

  const PageWrapper: React.FC<{ children: React.ReactNode; isFirstPage?: boolean; hideHeader?: boolean; fixedHeight?: boolean; darkTheme?: boolean; forceOverflowVisible?: boolean }> = ({ children, isFirstPage = true, hideHeader = false, fixedHeight = false, darkTheme = false, forceOverflowVisible = false }) => (
    <div className={`bg-white w-[210mm] ${hideHeader ? 'p-0' : 'p-[10mm_15mm]'} font-serif text-slate-900 flex flex-col sheet relative box-border mx-auto print:w-full print:p-0`} style={{
      minHeight: type === 'receipt' ? '148mm' : '297mm',
      ...(fixedHeight ? { height: '297mm', overflow: 'hidden' } : {})
    }}>
      <style>{`
        .gradient-text {
          color: #D9001B;
        }

        @media screen {
          .sheet {
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            margin-bottom: 24px !important;
            min-height: ${type === 'receipt' ? '148mm' : '297mm'};
          }

          .gradient-text {
            background: linear-gradient(180deg, #FF3A3A 0%, #FF1E2D 60%, #D9001B 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
        }

        @media print {
          .sheet {
            box-shadow: none !important;
            margin: 0 !important;
            display: block !important;
          }
        }

        ${forceOverflowVisible ? `
        .sheet {
          overflow: visible !important;
          height: auto !important;
        }` : ''}
      `}</style>

      <div className="print-content-wrapper" style={{ zIndex: 1, minHeight: '100%', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        {!hideHeader && (
          <div className="border-b-[3px] border-[#D9001B] pb-4 mb-6">
            <div className="flex justify-between items-center text-[12px] font-bold text-slate-700 tracking-wide mb-3 font-sans lining-nums tabular-nums">
              <div>REG NO: {settings?.licenseRegistrationNumber?.toUpperCase() || '-'}</div>
              <div>EST. 2019</div>
            </div>

            <div className="flex justify-between items-start">
              <div className="flex flex-col text-left">
                <span className="text-[52px] font-extrabold font-serif leading-tight gradient-text">
                  {settings?.companyName || 'Ashray Group'}
                </span>

                <div className="text-[12px] text-slate-800 mt-2.5 font-medium max-w-[520px] leading-relaxed font-sans">
                  {(() => {
                    const parts = [
                      settings?.companyAddresses?.[0]?.addressLine,
                      settings?.companyAddresses?.[0]?.locality,
                      settings?.companyAddresses?.[0]?.district,
                      settings?.companyAddresses?.[0]?.state
                    ].filter(Boolean);
                    const address = parts.length > 0 ? parts.join(', ') : '';
                    const pincode = settings?.companyAddresses?.[0]?.pinCode;
                    return address ? `${address}${pincode ? ` - ${pincode}` : ''}` : '-';
                  })()}
                </div>

                <div className="flex flex-wrap gap-2 text-[12px] font-bold text-slate-600 mt-2 font-sans tabular-nums">
                  <span>Mob: {(data.manager?.managerPhone || data.company?.managerPhone)}</span>
                  <span className="text-slate-300">|</span>
                  <span>Mail: {settings?.companyEmail || '-'}</span>
                  <span className="text-slate-300">|</span>
                  <span>Web: {settings?.companyWebsite || '-'}</span>
                </div>
              </div>

              <div className="flex flex-col items-end text-right">
                {settings?.companyLogo && (
                  <img
                    src={settings.companyLogo}
                    style={{ width: "95px", height: "95px", objectFit: "contain" }}
                    alt="Company Logo"
                  />
                )}
              </div>
            </div>
          </div>
        )}

        {isFirstPage && !hideHeader && (
          <div className="mt-4 flex items-center justify-center relative mb-8">
            <div className="flex flex-col items-center">
              <div className="text-center font-serif text-lg font-bold tracking-[1.5px] uppercase text-indigo-700 underline underline-offset-4">
                {title}
              </div>
              {settings?.financialYearStart && settings?.financialYearEnd && (
                <div className="text-[9px] font-bold text-slate-500 mt-1 uppercase tracking-widest font-sans">
                  Financial Year: {new Date(settings.financialYearStart).getFullYear()} - {new Date(settings.financialYearEnd).getFullYear()}
                </div>
              )}
              {subtitle && <div className="text-[10px] font-bold text-slate-400 mt-0.5 font-sans">{subtitle}</div>}
            </div>
            <div className="absolute right-0 text-[10px] font-bold font-sans">
              <span className="uppercase mr-1 text-slate-400">Date:</span>
              <span className="tabular-nums">{new Date().toLocaleDateString('en-GB')}</span>
            </div>
          </div>
        )}

        {isFirstPage && !hideHeader && (partyName || partyDetails || false) && (
          <div className="mb-8 grid grid-cols-2 gap-8">
            {(partyName || partyDetails) && (
              <div className={`border ${darkTheme ? 'border-slate-600 bg-slate-800' : 'border-slate-200 bg-slate-50/30'} p-4 rounded-sm`}>
                <h3 className={`text-[10px] font-bold uppercase mb-2 border-b pb-1 tracking-[0.15em] font-sans ${darkTheme ? 'text-slate-300 border-slate-600' : 'text-slate-500 border-slate-100'}`}>Party Information:</h3>
                <p className={`font-bold text-lg ${darkTheme ? 'text-white' : 'text-slate-900'}`}>{partyName || '-'}</p>
                <div className={`text-[11px] space-y-1 mt-2 font-sans ${darkTheme ? 'text-slate-300' : 'text-slate-600'}`}>
                  {partyDetails?.split('\n').map((line, i) => <p key={i}>{line}</p>)}
                </div>
              </div>
            )}

            <div className="text-right flex flex-col justify-end">
              <div className={`text-[10px] font-bold uppercase tracking-widest font-sans ${darkTheme ? 'text-slate-400' : 'text-slate-400'}`}>Document Status</div>
              <p className={`text-xs font-medium ${darkTheme ? 'text-slate-300' : 'text-slate-600'}`}>Original Copy</p>
            </div>
          </div>
        )}

        <div className="print-table-wrapper w-full flex-grow flex flex-col">
          {children}
        </div>

        {!hideHeader && (
          <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-end text-[9px] text-slate-400 uppercase font-bold tracking-widest font-sans print:hidden">
            <p>{settings?.companyName ? `System Generated Document • ${settings.companyName}` : 'Generated by Ashray ERP'}</p>
          </div>
        )}
      </div>

      <PrintFooter />
    </div>
  );

  if (type === 'ledger') {
    const FIRST_PAGE_ROWS = 5;
    const SUBSEQUENT_PAGE_ROWS = 10;

    let pageSlices: Transaction[][];
    if (transactions.length <= FIRST_PAGE_ROWS) {
      pageSlices = [transactions, []];
    } else {
      const firstPage = transactions.slice(0, FIRST_PAGE_ROWS);
      const rest = transactions.slice(FIRST_PAGE_ROWS);
      const restSlices: Transaction[][] = [];
      for (let i = 0; i < rest.length; i += SUBSEQUENT_PAGE_ROWS) {
        restSlices.push(rest.slice(i, i + SUBSEQUENT_PAGE_ROWS));
      }
      pageSlices = [firstPage, ...restSlices, []];
    }

    return (
      <div className="space-y-6 bg-transparent">
        {pageSlices.map((slice, pageIndex) => {
          const isFirstPage = pageIndex === 0;
          const isLastPage = pageIndex === pageSlices.length - 1;

          return (
            <PageWrapper key={pageIndex} isFirstPage={isFirstPage} fixedHeight={!isLastPage} forceOverflowVisible={isLastPage}>
              {slice.length > 0 && (
              <div className="relative">
                <WatermarkOverlay />
                <table className="w-full text-left border-collapse table-fixed relative z-10">
                  <thead>
                    <tr className="bg-slate-100 border-y border-slate-900/20">
                      <th className="py-3 px-2 text-[10px] font-bold uppercase tracking-widest w-24 font-sans">Date</th>
                      <th className="py-3 px-2 text-[10px] font-bold uppercase tracking-widest font-sans">Particulars</th>
                      <th className="py-3 px-2 text-[10px] font-bold uppercase tracking-widest text-right w-28 font-sans">Debit (-)</th>
                      <th className="py-3 px-2 text-[10px] font-bold uppercase tracking-widest text-right w-28 font-sans">Credit (+)</th>
                      <th className="py-3 px-2 text-[10px] font-bold uppercase tracking-widest text-right w-32 font-sans">Balance</th>
                    </tr>
                  </thead>

                <tbody className="divide-y divide-slate-100">
                  {slice.map((tx: any, idx: number) => (
                    <tr key={idx} className="font-sans text-[11px] hover:bg-slate-50/50">
                      <td className="py-3 px-2 whitespace-nowrap font-medium text-slate-500 tabular-nums">
                        {tx.date}
                      </td>

                      <td className="py-3 px-2">
                        <div className="font-bold text-slate-800">{tx.particulars}</div>
                        {tx.referenceId && (
                          <div className="text-[9px] text-slate-400 mt-1 font-mono uppercase">
                            Ref: {tx.referenceId} | {tx.method}
                          </div>
                        )}
                      </td>

                      <td className="py-3 px-2 text-right font-bold text-red-600 font-mono tabular-nums">
                        {tx.type === TransactionType.DEBIT || tx.type === 'DEBIT' || tx.type === 'Debit' ? formatCurrency(tx.amount) : '-'}
                      </td>

                      <td className="py-3 px-2 text-right font-bold text-emerald-600 font-mono tabular-nums">
                        {tx.type === TransactionType.CREDIT || tx.type === 'CREDIT' || tx.type === 'Credit' ? formatCurrency(tx.amount) : '-'}
                      </td>

                      <td className="py-3 px-2 text-right font-black text-slate-900 font-mono tabular-nums">
                        {formatDrCr(tx.displayBalance || tx.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
              )}

              {isLastPage && data.totals && (
                <div className="border-t-2 border-slate-900 bg-slate-100 p-4 flex justify-between font-bold text-sm mt-auto">
                  <span className="uppercase text-[10px] tracking-widest">Total Summary</span>
                  <div className="flex gap-6">
                    <span className="text-red-600">₹{formatCurrency(data.totals.debit)}</span>
                    <span className="text-emerald-600">₹{formatCurrency(data.totals.credit)}</span>
                    <span className="bg-slate-900 text-white px-3 py-1 rounded">{formatDrCr(data.totals.balance)}</span>
                  </div>
                </div>
              )}

              {isLastPage && (
                <div className="mt-10 pt-6 border-t border-slate-200">
                  <h4 className="text-[9px] font-black uppercase text-slate-400 mb-3 tracking-[0.2em] font-sans">
                    Terms & Legal Information
                  </h4>

                  <div className="text-[10px] text-slate-600 leading-relaxed font-sans space-y-1">
                    <p>1. All entries are subject to verification.</p>
                    <p>2. Discrepancies must be reported within 7 days.</p>
                    <p>3. Payments via cheque/bank are subject to realization.</p>
                    <p>4. This is a system-generated document and does not require a signature.</p>
                    <p>5. Jurisdiction: As applicable at the company office address.</p>
                  </div>
                </div>
              )}
            </PageWrapper>
          );
        })}
      </div>
    );
  }

  return (
    <PageWrapper>
      <div className="relative flex-grow flex flex-col">
        <WatermarkOverlay />
        {type === 'receipt' && (
          <div className="border-[6px] border-double border-slate-300 p-6 my-0 relative flex flex-col justify-between bg-white w-full h-full z-10 print:border-[4px] shadow-[0_0_20px_rgba(0,0,0,0.05)]" style={{ minHeight: '120mm' }}>
            <div className="text-center mb-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-2">Acknowledgement Receipt</p>
              <div className="h-0.5 bg-slate-200 w-24 mx-auto" />
            </div>

            <div className="space-y-6 text-slate-800 italic leading-loose text-base">
              <p>Received with thanks FROM <span className="font-bold not-italic border-b border-slate-400 px-2 uppercase">{partyName}</span>,</p>
              <p>a sum of Rupees <span className="font-bold not-italic border-b border-slate-400 px-2 uppercase">₹{formatCurrency(data.amount || 0)}</span></p>
              <p>Words: <span className="font-bold text-xs uppercase opacity-70">({formatIndianWords(data.amount || 0)})</span></p>
              <p>vide <span className="font-bold not-italic border-b border-slate-400 px-2 uppercase tabular-nums">{data.method}</span> ref <span className="font-bold not-italic border-b border-slate-400 px-2 uppercase tabular-nums">{data.referenceId || '---'}</span></p>
              <p>dated <span className="font-bold not-italic border-b border-slate-400 px-2 uppercase tabular-nums">{data.date}</span></p>
              <p>on account of <span className="font-bold not-italic border-b border-slate-400 px-2 uppercase">{data.particulars}</span>.</p>
            </div>

            <div className="mt-16 flex justify-between items-end">
              <div className="text-center">
                <div className="h-12 w-40 border-b border-slate-300 mb-2" />
                <p className="text-[9px] font-bold uppercase text-slate-400 tracking-widest font-sans">Receiver's Signature</p>
              </div>
              <div className="text-center">
                <div className="h-12 w-48 border-b border-slate-300 mb-2 flex items-end justify-center">
                   <span className="text-slate-200 uppercase text-[10px] mb-1 font-bold font-sans">Authorized Sign</span>
                </div>
                <p className="text-[9px] font-bold uppercase text-slate-500 tracking-widest font-sans">For {settings?.companyName}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageWrapper>
  );
};

export const StatementPrintView: React.FC<StatementTemplateProps & {
  open: boolean;
  onClose: () => void;
  syncedSettings?: any;
}> = (props) => {
  const [fetchedSettings, setFetchedSettings] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const settingsSource = props.syncedSettings || fetchedSettings;

  useEffect(() => {
    if (!props.open) return;

    if (props.syncedSettings) {
      console.log('📋 Using syncedSettings:', props.syncedSettings);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    console.log('🔄 Fetching settings from backend...');
    fetch(`${BACKEND_URL}/api/settings`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch settings');
        return res.json();
      })
      .then(s => {
        console.log('✅ Backend settings received:', s);
        setFetchedSettings(s);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('❌ Failed to fetch settings:', err);
        setIsLoading(false);
      });
  }, [props.open, props.syncedSettings]);

  const settings = useMemo(
    () => {
      const normalized = normalizeCompanySettings(settingsSource);
      console.log('⚙️ Normalized settings:', normalized);
      return normalized;
    },
    [settingsSource]
  );
  const selectedAddress = settings?.companyAddresses?.[0];
  const managerPhone = settings?.managerPhone || settings?.managers?.[0]?.phone || '';

  return (
    <PrintPreview
      open={props.open}
      onClose={props.onClose}
      title={props.title}
      subtitle={props.subtitle}
      companyName={settings?.companyName}
      taxId={settings?.panNumber ? `PAN: ${settings.panNumber}` : (settings?.gstNumber ? `GST: ${settings.gstNumber}` : undefined)}
      defaultSettings={props.type === 'receipt' ? { pageSize: 'A5', orientation: 'landscape', scale: 100 } : { pageSize: 'A4', orientation: 'portrait' }}
      centerContent={props.type === 'receipt'}
    >
      <StatementContent
        {...props}
        settings={settings}
        data={{
          ...props.data,
          company: {
            ...(props.data.company || {}),
            companyName: settings?.companyName,
            companyEmail: settings?.companyEmail,
            companyWebsite: settings?.companyWebsite,
            licenseRegistrationNumber: settings?.licenseRegistrationNumber,
            companyAddress: selectedAddress?.addressLine,
            companyLocality: selectedAddress?.locality,
            companyDistrict: selectedAddress?.district,
            companyState: selectedAddress?.state,
            companyPincode: selectedAddress?.pinCode,
            managerPhone,
          },
          manager: {
            ...(props.data.manager || {}),
            managerPhone,
          },
        }}
      />
    </PrintPreview>
  );
};
