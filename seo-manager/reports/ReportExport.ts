import { SeoReport, ReportSection } from '../../types';

export class ReportExport {
  static toJSON(report: SeoReport): string {
    return JSON.stringify(report, null, 2);
  }

  static toCSV(report: SeoReport): string {
    const rows: string[][] = [];

    for (const section of report.sections) {
      rows.push([section.title]);
      rows.push(['Affected Pages']);
      for (const url of section.affectedPages) {
        rows.push([url]);
      }
      rows.push([]);
    }

    rows.unshift([
      'Report',
      report.meta.title,
      'Generated',
      new Date(report.meta.generatedAt).toLocaleString(),
      'Pages',
      String(report.meta.pageCount),
      'Findings',
      String(report.meta.findingCount),
    ]);

    return rows.map(r => r.map(c => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
  }

  static toHTML(report: SeoReport): string {
    const scoreColor = report.health.overall.score >= 80 ? '#10b981' :
      report.health.overall.score >= 50 ? '#f59e0b' : '#ef4444';

    const sectionsHTML = report.sections.map(s => `
      <div style="margin-bottom: 30px; page-break-inside: avoid;">
        <h2 style="color: #1e293b; font-size: 18px; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 2px solid #6366f1;">${s.title}</h2>
        <p style="color: #64748b; font-size: 14px; line-height: 1.6;">${s.summary}</p>
        ${s.affectedPages.length > 0 ? `
          <h3 style="color: #475569; font-size: 13px; margin-top: 16px; margin-bottom: 8px;">Affected Pages (${s.affectedPages.length})</h3>
          <ul style="color: #334155; font-size: 12px; line-height: 1.8;">
            ${s.affectedPages.slice(0, 50).map(u => `<li>${this.escapeHtml(u)}</li>`).join('')}
            ${s.affectedPages.length > 50 ? `<li><em>...and ${s.affectedPages.length - 50} more</em></li>` : ''}
          </ul>
        ` : ''}
        <h3 style="color: #475569; font-size: 13px; margin-top: 16px; margin-bottom: 8px;">Recommendations</h3>
        <ul style="color: #059669; font-size: 12px; line-height: 1.8;">
          ${s.recommendations.map(r => `<li>${this.escapeHtml(r)}</li>`).join('')}
        </ul>
      </div>
    `).join('');

    const findingsHTML = report.health.findings.length > 0 ? `
      <div style="margin-top: 40px; page-break-before: always;">
        <h1 style="color: #0f172a; font-size: 24px; margin-bottom: 20px;">All Findings</h1>
        <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
          <thead>
            <tr style="background: #f1f5f9;">
              <th style="padding: 10px 12px; text-align: left; border-bottom: 2px solid #e2e8f0; color: #475569;">Finding</th>
              <th style="padding: 10px 12px; text-align: left; border-bottom: 2px solid #e2e8f0; color: #475569;">Severity</th>
              <th style="padding: 10px 12px; text-align: left; border-bottom: 2px solid #e2e8f0; color: #475569;">Category</th>
            </tr>
          </thead>
          <tbody>
            ${report.health.findings.map(f => `
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 8px 12px; color: #334155;">${this.escapeHtml(f.title)}</td>
                <td style="padding: 8px 12px;">
                  <span style="padding: 2px 8px; border-radius: 4px; font-weight: 600; ${
                    f.severity === 'critical' || f.severity === 'high'
                      ? 'background: #fef2f2; color: #dc2626;'
                      : 'background: #fffbeb; color: #d97706;'
                  }">${f.severity}</span>
                </td>
                <td style="padding: 8px 12px; color: #6366f1;">${f.category.replace(/_/g, ' ')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : '';

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    @page { margin: 20mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1e293b; line-height: 1.5; }
    @media print { .no-print { display: none; } }
  </style>
</head>
<body>
  <div style="text-align: center; margin-bottom: 40px; padding-bottom: 30px; border-bottom: 3px solid #6366f1;">
    <h1 style="font-size: 28px; color: #0f172a; margin-bottom: 8px;">${this.escapeHtml(report.meta.title)}</h1>
    <p style="color: #64748b; font-size: 14px;">Generated: ${new Date(report.meta.generatedAt).toLocaleString()}</p>
    <p style="color: #64748b; font-size: 14px;">Pages: ${report.meta.pageCount} | Findings: ${report.meta.findingCount}</p>
  </div>

  <div style="text-align: center; margin-bottom: 40px;">
    <div style="display: inline-block; width: 120px; height: 120px; border-radius: 50%; background: conic-gradient(${scoreColor} ${report.health.overall.score}%, #e2e8f0 ${report.health.overall.score}%); display: flex; align-items: center; justify-content: center;">
      <div style="width: 90px; height: 90px; border-radius: 50%; background: white; display: flex; align-items: center; justify-content: center;">
        <span style="font-size: 28px; font-weight: 800; color: ${scoreColor};">${report.health.overall.score}%</span>
      </div>
    </div>
    <p style="color: #64748b; font-size: 12px; margin-top: 8px; text-transform: uppercase; letter-spacing: 0.1em;">
      ${report.health.overall.label.replace(/_/g, ' ')}
    </p>
  </div>

  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 40px;">
    ${Object.entries(report.health.categories).map(([cat, score]) => `
      <div style="background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0;">
        <h3 style="font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">${cat.replace(/_/g, ' ')}</h3>
        <p style="font-size: 24px; font-weight: 700; color: ${score!.score >= 80 ? '#10b981' : score!.score >= 50 ? '#f59e0b' : '#ef4444'};">${score!.score}%</p>
      </div>
    `).join('')}
  </div>

  <div style="margin-top: 30px;">
    ${sectionsHTML}
  </div>

  ${findingsHTML}

  <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center; color: #94a3b8; font-size: 10px;">
    <p>Website Intelligence Platform — Automated Report</p>
  </div>
</body>
</html>`;
  }

  static downloadJSON(report: SeoReport, filename?: string): void {
    const json = this.toJSON(report);
    this.downloadBlob(json, filename || `report-${report.meta.type}-${Date.now()}.json`, 'application/json');
  }

  static downloadCSV(report: SeoReport, filename?: string): void {
    const csv = this.toCSV(report);
    this.downloadBlob(csv, filename || `report-${report.meta.type}-${Date.now()}.csv`, 'text/csv');
  }

  static downloadHTML(report: SeoReport, filename?: string): void {
    const html = this.toHTML(report);
    this.downloadBlob(html, filename || `report-${report.meta.type}-${Date.now()}.html`, 'text/html');
  }

  static downloadBlob(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  private static escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
