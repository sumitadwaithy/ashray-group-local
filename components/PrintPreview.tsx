import React, { useRef, useState, useEffect, useLayoutEffect, useCallback, createContext, useContext } from "react";
import { createPortal } from "react-dom";

// ─────────────────────────────────────────────────────────────────────────────
// CONTEXT
// ─────────────────────────────────────────────────────────────────────────────

interface PrintContextType {
  settings: PrintSettings;
  generatedAt: Date;
}

const PrintContext = createContext<PrintContextType | null>(null);

export const usePrint = () => {
  const context = useContext(PrintContext);
  if (!context) {
    return {
      settings: DEFAULT_SETTINGS,
      generatedAt: new Date(),
    };
  }
  return context;
};

export const PrintFooter: React.FC = () => {
  const { settings, generatedAt } = usePrint();

  if (!settings.showPageNumbers && !settings.showDate) return null;

  return (
    <div
      id="ashray-footer-container"
      style={{
        position: "absolute",
        bottom: "10mm",
        left: 0,
        right: 0,
        textAlign: "center",
        fontSize: "10px",
        color: "#666",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "2px",
        pointerEvents: "none",
      }}
    >
      {settings.showPageNumbers && (
        <div className="page-number-container">
          Page <span className="page-number"></span>
        </div>
      )}
      {settings.showDate && (
        <div className="print-date">
          Printed on: {formatDate(generatedAt)} {formatTime(generatedAt)}
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export type PrintOrientation = "portrait" | "landscape";
export type PrintPageSize = "A4" | "A3" | "A5" | "Letter" | "Legal";
export type PrintColorMode = "color" | "grayscale" | "blackwhite";

export interface PrintSettings {
  orientation: PrintOrientation;
  pageSize: PrintPageSize;
  colorMode: PrintColorMode;
  showPageNumbers: boolean;
  showDate: boolean;
  margins: "none" | "normal" | "narrow" | "wide" | "custom";
  marginTop: number;
  marginRight: number;
  marginBottom: number;
  marginLeft: number;
  copies: number;
  scale: number;
}

export interface PrintPreviewProps {
  title?: string;
  subtitle?: string;
  companyName?: string;
  taxId?: string;
  period?: string;
  summaryCards?: Array<{
    label: string;
    value: string | number;
    valueColor?: string;
  }>;
  children: React.ReactNode;
  footerText?: string;
  footerValue?: string;
  footerValueColor?: string;
  onClose?: () => void;
  onComplete?: () => void | Promise<void>;
  defaultSettings?: Partial<PrintSettings>;
  open?: boolean;
  centerContent?: boolean;
  configPanel?: React.ReactNode;
}

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────

const PAGE_SIZES: Record<PrintPageSize, { w: number; h: number }> = {
  A4: { w: 210, h: 297 },
  A3: { w: 297, h: 420 },
  A5: { w: 148, h: 210 },
  Letter: { w: 216, h: 279 },
  Legal: { w: 216, h: 356 },
};

const MARGIN_MAP: Record<Exclude<PrintSettings["margins"], "custom">, string> = {
  none: "0mm",
  narrow: "6mm",
  normal: "12mm",
  wide: "20mm",
};

const DEFAULT_SETTINGS: PrintSettings = {
  orientation: "portrait",
  pageSize: "A4",
  colorMode: "color",
  showPageNumbers: false,
  showDate: false,
  margins: "normal",
  marginTop: 25,
  marginRight: 25,
  marginBottom: 25,
  marginLeft: 35,
  copies: 1,
  scale: 100,
};

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function formatTime(d: Date): string {
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

// ─────────────────────────────────────────────────────────────────────────────
// PRINT STYLES
// ─────────────────────────────────────────────────────────────────────────────

const PRINT_STYLE_ID = "ashray-print-preview-styles";

function injectPrintStyles(settings: PrintSettings, generatedAt: Date, centerContent?: boolean) {
  let el = document.getElementById(PRINT_STYLE_ID) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement("style");
    el.id = PRINT_STYLE_ID;
    document.head.appendChild(el);
  }

  const size = PAGE_SIZES[settings.pageSize] || PAGE_SIZES["A4"];
  const isLandscape = settings.orientation === "landscape";
  const w = isLandscape ? size.h : size.w;
  const h = isLandscape ? size.w : size.h;

  let marginTop: string, marginRight: string, marginBottom: string, marginLeft: string;

  if (settings.margins === "custom") {
    marginTop = `${settings.marginTop}mm`;
    marginRight = `${settings.marginRight}mm`;
    marginBottom = `${settings.marginBottom}mm`;
    marginLeft = `${settings.marginLeft}mm`;
  } else {
    const preset = MARGIN_MAP[settings.margins as keyof typeof MARGIN_MAP] || "12mm";
    marginTop = preset;
    marginRight = preset;
    marginBottom = preset;
    marginLeft = preset;
  }

  const filter =
    settings.colorMode === "grayscale"
      ? "filter: grayscale(100%);"
      : settings.colorMode === "blackwhite"
      ? "filter: grayscale(100%) contrast(200%);"
      : "";

  el.textContent = `
    .preview-scroll-container {
      counter-reset: page;
      background: #525659;
      padding: 40px 0;
    }

    .sheet {
      --ashray-print-margin-top: ${marginTop};
      --ashray-print-margin-right: ${marginRight};
      --ashray-print-margin-bottom: ${marginBottom};
      --ashray-print-margin-left: ${marginLeft};
      counter-increment: page;
      position: relative;
      width: ${w}mm !important;
      min-height: ${h}mm !important;
      height: auto !important;
      padding: ${marginTop} ${marginRight} ${marginBottom} ${marginLeft} !important;
      margin: 0 auto 20px !important;
      background: white !important;
      box-sizing: border-box !important;
      box-shadow: 0 0 10px rgba(0,0,0,0.3) !important;
      display: ${centerContent ? 'flex' : 'block'} !important;
      ${centerContent ? `
      align-items: center !important;
      justify-content: center !important;
      ` : ''}
      overflow: visible !important;
    }

    .sheet:last-child {
      page-break-after: auto !important;
      margin-bottom: 0 !important;
    }

    .page-number::after {
      content: counter(page);
    }

    @media print {
      @page {
        size: ${w}mm ${h}mm;
        margin: ${marginTop} ${marginRight} ${marginBottom} ${marginLeft} !important;
      }

      html, body {
        margin: 0 !important;
        padding: 0 !important;
        background: white !important;
        height: auto !important;
        min-height: 0 !important;
        overflow: visible !important;
      }

      body > *:not(.print-reset-wrapper):not(script):not(style) {
        display: none !important;
      }

      .print-reset-wrapper {
        overflow: visible !important;
        height: auto !important;
        min-height: 0 !important;
        width: auto !important;
        max-width: none !important;
        max-height: none !important;
        position: static !important;
        display: block !important;
        transform: none !important;
        margin: 0 !important;
        padding: 0 !important;
        border: none !important;
        box-shadow: none !important;
        background: transparent !important;
      }

      #ashray-printable-area {
        position: static !important;
        left: 0 !important;
        top: 0 !important;
        width: ${w}mm !important;
        height: auto !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        box-sizing: border-box;
        ${filter}
        display: block !important;
        transform: none !important;
        overflow: visible !important;
      }

      .no-print {
        display: none !important;
      }

      * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }

      #ashray-footer-container {
        display: none !important;
      }

      .sheet {
        --ashray-print-margin-top: ${marginTop};
        --ashray-print-margin-right: ${marginRight};
        --ashray-print-margin-bottom: ${marginBottom};
        --ashray-print-margin-left: ${marginLeft};
        margin: 0 !important;
        box-shadow: none !important;
        page-break-after: always !important;
        break-after: page !important;
        break-inside: auto !important;
        display: ${centerContent ? 'flex' : 'block'} !important;
        ${centerContent ? `
        align-items: center !important;
        justify-content: center !important;
        ` : ''}
        position: relative !important;
        width: 100% !important;
        height: auto !important;
        min-height: calc(${h}mm - var(--ashray-print-margin-top) - var(--ashray-print-margin-bottom)) !important;
        padding: 0 !important;
        overflow: visible !important;
        box-sizing: border-box !important;
      }

      .sheet:last-child {
        page-break-after: auto !important;
        break-after: auto !important;
      }

      ${(!settings.showPageNumbers && !settings.showDate) ? `
      .sheet::after {
        display: none !important;
      }
      ` : `
      .sheet::after {
        content: "${settings.showPageNumbers ? `Page " counter(page) "` : ""}${settings.showPageNumbers && settings.showDate ? "  |  " : ""}${settings.showDate ? `Printed on: ${formatDate(generatedAt)} ${formatTime(generatedAt)}` : ""}";
        position: absolute;
        bottom: 10mm;
        left: 0;
        right: 0;
        text-align: center;
        font-size: 10px;
        color: #666;
        visibility: visible !important;
        display: block !important;
      }
      `}

      .page-number::after {
        content: counter(page);
      }
    }
  `;
}

// ─────────────────────────────────────────────────────────────────────────────
// SETTINGS PANEL
// ─────────────────────────────────────────────────────────────────────────────

interface SettingsPanelProps {
  settings: PrintSettings;
  onChange: (patch: Partial<PrintSettings>) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onChange }) => {
  const row = (label: string, children: React.ReactNode) => (
    <div style={styles.settingRow}>
      <span style={styles.settingLabel}>{label}</span>
      <div style={styles.settingControl}>{children}</div>
    </div>
  );

  const select = <K extends keyof PrintSettings>(
    key: K,
    options: Array<{ value: PrintSettings[K]; label: string }>
  ) => (
    <select
      style={styles.select}
      value={settings[key] as string}
      onChange={(e) => onChange({ [key]: e.target.value } as Partial<PrintSettings>)}
    >
      {options.map((o) => (
        <option key={String(o.value)} value={String(o.value)}>
          {o.label}
        </option>
      ))}
    </select>
  );

  const toggle = (key: keyof PrintSettings, label: string) => (
    <label style={styles.toggleLabel}>
      <input
        type="checkbox"
        checked={settings[key] as boolean}
        onChange={(e) => onChange({ [key]: e.target.checked } as Partial<PrintSettings>)}
        style={styles.checkbox}
      />
      {label}
    </label>
  );

  return (
    <div style={styles.settingsPanel}>
      <p style={styles.settingsTitle}>Print Settings</p>

      {row(
        "Page size",
        select("pageSize", [
          { value: "A4", label: "A4" },
          { value: "A3", label: "A3" },
          { value: "A5", label: "A5 (Receipt)" },
          { value: "Letter", label: "Letter" },
          { value: "Legal", label: "Legal" },
        ])
      )}

      {row(
        "Orientation",
        select("orientation", [
          { value: "portrait", label: "Portrait" },
          { value: "landscape", label: "Landscape" },
        ])
      )}

      {row(
        "Margins",
        select("margins", [
          { value: "none", label: "None" },
          { value: "normal", label: "Normal" },
          { value: "narrow", label: "Narrow" },
          { value: "wide", label: "Wide" },
          { value: "custom", label: "Custom" },
        ])
      )}

      {settings.margins === "custom" && (
        <div style={{ padding: "0 10px 10px 10px", background: "rgba(0,0,0,0.2)", borderRadius: 6, marginTop: -8, marginBottom: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", paddingTop: 10 }}>
            <div>
              <span style={{ fontSize: 10, color: "#888", display: "block", marginBottom: 4 }}>Top (mm)</span>
              <input
                type="number"
                value={settings.marginTop}
                onChange={(e) => onChange({ marginTop: parseInt(e.target.value) || 0 })}
                style={{ ...styles.select, width: "100%" }}
              />
            </div>
            <div>
              <span style={{ fontSize: 10, color: "#888", display: "block", marginBottom: 4 }}>Bottom (mm)</span>
              <input
                type="number"
                value={settings.marginBottom}
                onChange={(e) => onChange({ marginBottom: parseInt(e.target.value) || 0 })}
                style={{ ...styles.select, width: "100%" }}
              />
            </div>
            <div>
              <span style={{ fontSize: 10, color: "#888", display: "block", marginBottom: 4 }}>Left (mm)</span>
              <input
                type="number"
                value={settings.marginLeft}
                onChange={(e) => onChange({ marginLeft: parseInt(e.target.value) || 0 })}
                style={{ ...styles.select, width: "100%" }}
              />
            </div>
            <div>
              <span style={{ fontSize: 10, color: "#888", display: "block", marginBottom: 4 }}>Right (mm)</span>
              <input
                type="number"
                value={settings.marginRight}
                onChange={(e) => onChange({ marginRight: parseInt(e.target.value) || 0 })}
                style={{ ...styles.select, width: "100%" }}
              />
            </div>
          </div>
        </div>
      )}

      {row(
        "Color",
        select("colorMode", [
          { value: "color", label: "Color" },
          { value: "grayscale", label: "Grayscale" },
          { value: "blackwhite", label: "Black & White" },
        ])
      )}

      {row(
        "Scale",
        <div style={styles.scaleRow}>
          <input
            type="range"
            min={50}
            max={150}
            step={5}
            value={settings.scale}
            onChange={(e) => onChange({ scale: Number(e.target.value) })}
            style={styles.slider}
          />
          <span style={styles.scaleValue}>{settings.scale}%</span>
        </div>
      )}

      {row(
        "Copies",
        <input
          type="number"
          min={1}
          max={99}
          value={settings.copies}
          onChange={(e) => onChange({ copies: Math.max(1, parseInt(e.target.value) || 1) })}
          style={{ ...styles.select, width: 64 }}
        />
      )}

      <div style={styles.divider} />
      <p style={styles.settingsSectionTitle}>Options</p>

      {toggle("showPageNumbers", "Page numbers")}
      {toggle("showDate", "Print date/time")}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// PAPER SHEET
// ─────────────────────────────────────────────────────────────────────────────

interface PaperSheetProps {
  settings: PrintSettings;
  children: React.ReactNode;
  generatedAt: Date;
}

const PaperSheet = React.forwardRef<HTMLDivElement, PaperSheetProps>(
  ({ settings, children, generatedAt }, ref) => {
    const size = PAGE_SIZES[settings.pageSize] || PAGE_SIZES["A4"];
    const isLandscape = settings.orientation === "landscape";
    const widthMm = isLandscape ? size.h : size.w;
    const heightMm = isLandscape ? size.w : size.h;

    const previewScale = 560 / (widthMm * 3.78);

    const colorFilter =
      settings.colorMode === "grayscale"
        ? "grayscale(100%)"
        : settings.colorMode === "blackwhite"
        ? "grayscale(100%) contrast(200%)"
        : "none";

    return (
      <div
        style={{
          width: `${widthMm}mm`,
          height: "auto",
          minHeight: `${heightMm}mm`,
          background: "transparent",
          display: "flex",
          flexDirection: "column",
          filter: colorFilter,
          transform: `scale(${previewScale * (settings.scale / 100)})`,
          transformOrigin: "top center",
          transition: "transform 0.2s",
          fontSize: 11,
          color: "#111",
          fontFamily: "'Georgia', serif",
          overflow: "visible",
        }}
        id="ashray-printable-area"
        ref={ref}
      >
        <div style={{ minHeight: `${heightMm}mm`, padding: 0, display: "block", overflow: "visible", position: "relative" }}>
          {children}
        </div>
      </div>
    );
  }
);
PaperSheet.displayName = "PaperSheet";

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ────────────────────────────────────────────────────────────────────────────

const PrintPreview: React.FC<PrintPreviewProps> = ({
  title,
  subtitle,
  companyName = "Ashray Group",
  taxId,
  period,
  summaryCards,
  children,
  footerText,
  footerValue,
  footerValueColor,
  onClose,
  onComplete,
  defaultSettings,
  open = true,
  centerContent = false,
  configPanel,
}) => {
  const [settings, setSettings] = useState<PrintSettings>({
    ...DEFAULT_SETTINGS,
    ...defaultSettings,
  });
  const [generatedAt] = useState(new Date());
  const paperRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState(1);

  const patchSettings = useCallback((patch: Partial<PrintSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  useLayoutEffect(() => {
    if (open) {
      injectPrintStyles(settings, generatedAt, centerContent);
    }
    return () => {
      const el = document.getElementById(PRINT_STYLE_ID);
      if (el) el.remove();
    };
  }, [settings, open, generatedAt, centerContent]);

  useLayoutEffect(() => {
    if (!open || !paperRef.current) return;

    const updatePageCount = () => {
      const pages = paperRef.current?.querySelectorAll(".sheet").length || 1;
      setPageCount(Math.max(1, pages));
    };

    updatePageCount();
    const raf = window.requestAnimationFrame(updatePageCount);
    const observer = new MutationObserver(updatePageCount);
    observer.observe(paperRef.current, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [open, children]);

  const handlePrint = () => {
    injectPrintStyles(settings, generatedAt, centerContent);
    setTimeout(() => window.print(), 80);
  };

  if (!open) return null;

  const pageCountLabel = `${pageCount} ${pageCount === 1 ? "page" : "pages"}`;

  const content = (
    <PrintContext.Provider value={{ settings, generatedAt }}>
      <div style={styles.overlay} className="print-reset-wrapper">
        <div style={styles.dialog} className="print-reset-wrapper">
          {/* LEFT: PAPER PREVIEW */}
          <div style={styles.previewPanel} className="print-reset-wrapper">
            <div style={styles.previewScroll} className="preview-scroll-container print-reset-wrapper">
              <PaperSheet
                ref={paperRef}
                settings={settings}
                generatedAt={generatedAt}
              >
                {children}
              </PaperSheet>
            </div>
          </div>

          {/* RIGHT: SETTINGS */}
          <div style={styles.rightPanel} className="no-print">
            <div style={styles.dialogHeader}>
              <div>
                <span style={styles.dialogTitle}>Print</span>
              </div>
              <span style={styles.pageCount}>{pageCountLabel}</span>
            </div>

            {configPanel && (
              <div style={{ background: '#1a1a1a', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                {configPanel}
              </div>
            )}

            <div style={styles.settingsScroll}>
              <SettingsPanel settings={settings} onChange={patchSettings} />
            </div>

            <div style={styles.dialogActions}>
              <button style={styles.cancelBtn} onClick={onClose}>
                Cancel
              </button>
              <button style={styles.saveBtn} onClick={handlePrint}>
                Print
              </button>
            </div>
          </div>
        </div>
      </div>
    </PrintContext.Provider>
  );

  return typeof document !== "undefined" ? createPortal(content, document.body) : content;
};

export default PrintPreview;

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.55)",
    backdropFilter: "blur(2px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
  },
  dialog: {
    display: "flex",
    width: "min(1100px, 96vw)",
    height: "min(780px, 94vh)",
    background: "#2b2b2b",
    borderRadius: 10,
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
  },
  previewPanel: {
    flex: 1,
    background: "#3a3a3a",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  previewScroll: {
    flex: 1,
    overflowY: "auto",
    overflowX: "auto",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "28px 20px",
  },
  rightPanel: {
    width: 280,
    minWidth: 260,
    background: "#2b2b2b",
    display: "flex",
    flexDirection: "column",
    borderLeft: "1px solid rgba(255,255,255,0.08)",
  },
  dialogHeader: {
    padding: "18px 20px 12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },
  dialogTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: 600,
    fontFamily: "system-ui, sans-serif",
  },
  pageCount: {
    color: "#aaa",
    fontSize: 12,
    fontFamily: "system-ui, sans-serif",
  },
  settingsScroll: {
    flex: 1,
    overflowY: "auto",
  },
  settingsPanel: {
    padding: "8px 0",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  settingsTitle: {
    color: "#ccc",
    fontSize: 11,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    padding: "6px 20px 2px",
    margin: 0,
  },
  settingsSectionTitle: {
    color: "#ccc",
    fontSize: 11,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    padding: "4px 20px 2px",
    margin: 0,
  },
  settingRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "7px 20px",
  },
  settingLabel: {
    color: "#ddd",
    fontSize: 13,
  },
  settingControl: {
    display: "flex",
    alignItems: "center",
  },
  select: {
    background: "#3d3d3d",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: 6,
    color: "#fff",
    fontSize: 12,
    padding: "4px 8px",
    cursor: "pointer",
    outline: "none",
    minWidth: 120,
  },
  scaleRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  slider: {
    width: 90,
    accentColor: "#4a90d9",
    cursor: "pointer",
  },
  scaleValue: {
    color: "#ccc",
    fontSize: 12,
    width: 36,
    textAlign: "right",
  },
  toggleLabel: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "5px 20px",
    cursor: "pointer",
    color: "#ddd",
    fontSize: 13,
  },
  checkbox: {
    accentColor: "#4a90d9",
    width: 14,
    height: 14,
    cursor: "pointer",
  },
  divider: {
    height: 1,
    background: "rgba(255,255,255,0.08)",
    margin: "8px 20px",
  },
  dialogActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 10,
    padding: "14px 20px",
    borderTop: "1px solid rgba(255,255,255,0.08)",
  },
  cancelBtn: {
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.2)",
    color: "#ccc",
    borderRadius: 20,
    padding: "7px 20px",
    fontSize: 13,
    cursor: "pointer",
    fontFamily: "system-ui, sans-serif",
  },
  saveBtn: {
    background: "#4a90d9",
    border: "none",
    color: "#fff",
    borderRadius: 20,
    padding: "7px 22px",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "system-ui, sans-serif",
  },
};
