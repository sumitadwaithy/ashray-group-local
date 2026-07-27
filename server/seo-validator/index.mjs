import express from 'express';
import cors from 'cors';
import { chromium } from 'playwright';
import { randomUUID } from 'crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, unlinkSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.VALIDATOR_PORT || 3456;
const REPORTS_DIR = join(__dirname, 'lighthouse-reports');

if (!existsSync(REPORTS_DIR)) mkdirSync(REPORTS_DIR, { recursive: true });

/* ── In-memory active runs for progress tracking ── */
const activeRuns = new Map();

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

/* ═══════════════════════════════════════════════════
   VALIDATION ENDPOINT (existing)
   ═══════════════════════════════════════════════════ */
app.post('/validate-seo', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'Missing url' });

  const start = performance.now();
  let browser;

  try {
    browser = await chromium.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
    });

    const context = await browser.newContext({
      userAgent:
        'Mozilla/5.0 (compatible; SEOValidatorBot/1.0; +https://ashraygroup.in)',
    });

    const page = await context.newPage();
    page.setDefaultTimeout(30000);

    const response = await page.goto(url, {
      waitUntil: 'networkidle',
      timeout: 30000,
    });

    await page.waitForFunction(() => document.readyState === 'complete', { timeout: 10000 });
    await page.waitForTimeout(500);

    const executionTimeMs = Math.round(performance.now() - start);

    const seoData = await page.evaluate(() => {
      const d = document;
      const title = d.querySelector('title')?.textContent || '';
      const metaDescription =
        d.querySelector('meta[name="description"]')?.getAttribute('content') || '';
      const canonical =
        d.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
      const robots =
        d.querySelector('meta[name="robots"]')?.getAttribute('content') || '';
      const keywords =
        d.querySelector('meta[name="keywords"]')?.getAttribute('content') || '';
      const viewport =
        d.querySelector('meta[name="viewport"]')?.getAttribute('content') || '';
      const themeColor =
        d.querySelector('meta[name="theme-color"]')?.getAttribute('content') || '';
      const favicon =
        d.querySelector('link[rel="icon"]')?.getAttribute('href') ||
        d.querySelector('link[rel="shortcut icon"]')?.getAttribute('href') || '';

      const hreflangTags = Array.from(
        d.querySelectorAll('link[rel="alternate"][hreflang]')
      ).map((el) => ({
        hreflang: el.getAttribute('hreflang') || '',
        href: el.getAttribute('href') || '',
      }));

      const ogTags = Array.from(d.querySelectorAll('meta[property^="og:"]')).map(
        (el) => ({
          property: el.getAttribute('property') || '',
          content: el.getAttribute('content') || '',
        })
      );

      const twitterTags = Array.from(
        d.querySelectorAll('meta[name^="twitter:"]')
      ).map((el) => ({
        name: el.getAttribute('name') || '',
        content: el.getAttribute('content') || '',
      }));

      const jsonLd = Array.from(
        d.querySelectorAll('script[type="application/ld+json"]')
      ).map((el) => {
        try {
          return { raw: el.textContent || '', parsed: JSON.parse(el.textContent || '{}') };
        } catch {
          return { raw: el.textContent || '', parsed: { parseError: 'Invalid JSON' } };
        }
      });

      const h1 = d.querySelector('h1')?.textContent?.trim() || '';
      const headings = Array.from(d.querySelectorAll('h1, h2, h3, h4, h5, h6')).map(
        (el) => ({
          tag: el.tagName.toLowerCase(),
          text: (el.textContent || '').trim(),
        })
      );
      const images = Array.from(d.querySelectorAll('img')).map((el) => ({
        src: el.getAttribute('src') || '',
        alt: el.getAttribute('alt') || '',
      }));
      const internalLinks = Array.from(d.querySelectorAll('a[href]'))
        .map((el) => ({
          href: el.getAttribute('href') || '',
          text: (el.textContent || '').trim().slice(0, 80),
        }))
        .filter(
          (link) =>
            link.href &&
            !link.href.startsWith('#') &&
            !link.href.startsWith('javascript:')
        );

      return {
        title, metaDescription, canonical, robots, keywords, viewport, themeColor,
        favicon, hreflangTags, ogTags, twitterTags, jsonLd, structuredData: jsonLd,
        h1, headings, images, internalLinks,
      };
    });

    const renderedHtml = await page.content();
    const renderedHead = await page.evaluate(() =>
      document.querySelector('head')?.innerHTML || ''
    );
    const screenshotBase64 = await page.screenshot({ type: 'png', fullPage: false }).then(buf => buf.toString('base64'));

    await browser.close();

    const finalUrl = response?.url() || url;
    const httpStatus = response?.status() || null;

    res.json({
      success: true, executionTimeMs, requestedUrl: url, finalUrl, httpStatus,
      renderedHtml, renderedHead, screenshot: screenshotBase64, seo: seoData,
    });
  } catch (err) {
    if (browser) await browser.close().catch(() => {});
    const executionTimeMs = Math.round(performance.now() - start);
    res.status(200).json({
      success: false, executionTimeMs, requestedUrl: url, finalUrl: null,
      httpStatus: null, renderedHtml: null, renderedHead: null, screenshot: null,
      seo: null, error: err instanceof Error ? err.message : String(err),
    });
  }
});

/* ═══════════════════════════════════════════════════
   LIGHTHOUSE ENDPOINTS
   ═══════════════════════════════════════════════════ */

app.post('/lighthouse/run', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'Missing url' });

  const runId = randomUUID();

  const run = {
    id: runId,
    url,
    status: 'queued',
    logs: [],
    result: null,
    error: null,
    startTime: new Date().toISOString(),
    endTime: null,
  };
  activeRuns.set(runId, run);

  runLighthouseBackground(runId, url).catch(() => {});

  res.json({ runId });
});

app.get('/lighthouse/status/:runId', (req, res) => {
  const run = activeRuns.get(req.params.runId);
  if (!run) return res.status(404).json({ error: 'Run not found' });
  if (run.status === 'complete' || run.status === 'error') {
    res.json({
      id: run.id,
      url: run.url,
      status: run.status,
      logs: run.logs,
      startTime: run.startTime,
      endTime: run.endTime,
      result: run.result,
      error: run.error,
    });
  } else {
    res.json({
      id: run.id,
      url: run.url,
      status: run.status,
      logs: run.logs,
      startTime: run.startTime,
      endTime: null,
      result: null,
      error: null,
    });
  }
});

app.get('/lighthouse/history', (_req, res) => {
  try {
    const files = readdirSync(REPORTS_DIR)
      .filter(f => f.endsWith('.json'))
      .sort()
      .reverse()
      .slice(0, 50);

    const reports = files.map(f => {
      try {
        return JSON.parse(readFileSync(join(REPORTS_DIR, f), 'utf-8'));
      } catch { return null; }
    }).filter(r => r !== null);

    res.json({ reports });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
  }
});

app.get('/lighthouse/report/:id', (req, res) => {
  try {
    const files = readdirSync(REPORTS_DIR).filter(f => f.startsWith(req.params.id));
    if (files.length === 0) return res.status(404).json({ error: 'Report not found' });
    const report = JSON.parse(readFileSync(join(REPORTS_DIR, files[0]), 'utf-8'));
    res.json({ report });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
  }
});

app.post('/lighthouse/compare', (req, res) => {
  const { runId1, runId2 } = req.body;
  try {
    const files = readdirSync(REPORTS_DIR);
    let r1 = null, r2 = null;

    const f1 = files.find(f => f.startsWith(runId1));
    const f2 = files.find(f => f.startsWith(runId2));

    if (!f1 || !f2) return res.status(404).json({ error: 'One or both runs not found' });

    r1 = JSON.parse(readFileSync(join(REPORTS_DIR, f1), 'utf-8'));
    r2 = JSON.parse(readFileSync(join(REPORTS_DIR, f2), 'utf-8'));

    const diff = buildComparison(r1, r2);
    res.json({ run1: r1, run2: r2, diff });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
  }
});

app.delete('/lighthouse/history/:id', (req, res) => {
  try {
    const files = readdirSync(REPORTS_DIR).filter(f => f.startsWith(req.params.id));
    files.forEach(f => { unlinkSync(join(REPORTS_DIR, f)); });
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
  }
});

/* ── Helper: Build comparison delta between two reports ── */
function buildComparison(r1, r2) {
  const s1 = r1.scores || {};
  const s2 = r2.scores || {};
  const m1 = r1.metrics || {};
  const m2 = r2.metrics || {};

  return {
    scores: {
      performance: { before: s1.performance, after: s2.performance, delta: (s2.performance ?? 0) - (s1.performance ?? 0) },
      accessibility: { before: s1.accessibility, after: s2.accessibility, delta: (s2.accessibility ?? 0) - (s1.accessibility ?? 0) },
      bestPractices: { before: s1.bestPractices, after: s2.bestPractices, delta: (s2.bestPractices ?? 0) - (s1.bestPractices ?? 0) },
      seo: { before: s1.seo, after: s2.seo, delta: (s2.seo ?? 0) - (s1.seo ?? 0) },
    },
    metrics: {
      lcp: { before: m1.lcp, after: m2.lcp, delta: m2.lcp != null && m1.lcp != null ? m2.lcp - m1.lcp : null },
      fcp: { before: m1.fcp, after: m2.fcp, delta: m2.fcp != null && m1.fcp != null ? m2.fcp - m1.fcp : null },
      cls: { before: m1.cls, after: m2.cls, delta: m2.cls != null && m1.cls != null ? m2.cls - m1.cls : null },
      inp: { before: m1.inp, after: m2.inp, delta: m2.inp != null && m1.inp != null ? m2.inp - m1.inp : null },
      tbt: { before: m1.tbt, after: m2.tbt, delta: m2.tbt != null && m1.tbt != null ? m2.tbt - m1.tbt : null },
      speedIndex: { before: m1.speedIndex, after: m2.speedIndex, delta: m2.speedIndex != null && m1.speedIndex != null ? m2.speedIndex - m1.speedIndex : null },
      tti: { before: m1.tti, after: m2.tti, delta: m2.tti != null && m1.tti != null ? m2.tti - m1.tti : null },
    },
    timestamp: new Date().toISOString(),
  };
}

/* ── Helper: Run Lighthouse in background with progress tracking ── */
async function runLighthouseBackground(runId, url) {
  const run = activeRuns.get(runId);
  if (!run) return;

  function addLog(msg, type = 'info') {
    if (run) {
      run.logs.push({ timestamp: new Date().toISOString(), message: msg, type });
    }
  }

  run.status = 'running';
  addLog('Launching Chrome...');

  let chrome = null;

  try {
    let lighthouseModule, chromeLaunchModule;
    try {
      lighthouseModule = await import('lighthouse');
      chromeLaunchModule = await import('chrome-launcher');
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Import failed';
      addLog(`Lighthouse packages not installed: ${msg}`, 'error');
      run.status = 'error';
      run.error = 'Lighthouse packages not available. Install with: npm install lighthouse chrome-launcher';
      run.endTime = new Date().toISOString();
      return;
    }

    const lighthouse = lighthouseModule.default;
    const { launch: chromeLaunch } = chromeLaunchModule;

    const chromePath = process.env.CHROME_PATH || (() => {
      try { return chromium.executablePath(); } catch { return undefined; }
    })();

    chrome = await chromeLaunch({
      chromePath,
      chromeFlags: [
        '--headless',
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--disable-software-rasterizer',
        '--disable-storage-reset',
      ],
    });

    addLog(`Chrome launched on port ${chrome.port}`);
    addLog('Collecting trace...');

    const options = {
      logLevel: 'info',
      output: 'html',
      port: chrome.port,
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    };

    addLog('Running Lighthouse...');
    const runnerResult = await lighthouse(url, options);
    addLog('Calculating metrics...');

    const lhr = runnerResult.lhr;
    const htmlReport = runnerResult.report;

    addLog('Generating report...');

    const audits = lhr.audits || {};
    const categories = lhr.categories || {};

    const score = (cat) => categories[cat] ? Math.round((categories[cat].score ?? 0) * 100) : null;

    const getNumeric = (id) => audits[id]?.numericValue ?? null;
    const getDisplay = (id) => audits[id]?.displayValue ?? null;

    const opportunities = Object.values(audits)
      .filter(a => a.details?.type === 'opportunity' && a.score !== null && a.score < 1)
      .sort((a, b) => (b.numericValue ?? 0) - (a.numericValue ?? 0))
      .slice(0, 20)
      .map(a => ({
        id: a.id,
        title: a.title,
        description: a.description,
        score: a.score,
        numericValue: a.numericValue,
        displayValue: a.displayValue,
        potentialSavings: a.details?.overallSavingsMs != null
          ? `${(a.details.overallSavingsMs / 1000).toFixed(1)} s`
          : a.details?.overallSavingsBytes != null
            ? `${(a.details.overallSavingsBytes / 1024).toFixed(0)} KB`
            : null,
        metricSavings: {
          lcpMs: a.details?.overallSavingsLcpMs ?? null,
          fcpMs: a.details?.overallSavingsFcpMs ?? null,
        },
      }));

    const diagnostics = Object.values(audits)
      .filter(a => a.details?.type === 'diagnostic' && a.id !== 'resource-summary')
      .slice(0, 30)
      .map(a => ({
        id: a.id,
        title: a.title,
        description: a.description,
        score: a.score,
        numericValue: a.numericValue,
        displayValue: a.displayValue,
      }));

    const resourceSummary = (() => {
      const rs = audits['resource-summary'];
      let items = [];
      if (rs?.details?.items) items = rs.details.items;
      const totalByWeight = audits['total-byte-weight'];

      const findItem = (label) => items.find(i => i.label === label) || {};

      const total = findItem('total');
      const images = findItem('image');
      const scripts = findItem('script');
      const stylesheets = findItem('stylesheet');

      return {
        totalTransferSize: total.transferSize || total.transferSize === 0 ? total.transferSize : (totalByWeight?.numericValue || totalByWeight?.rawValue || 0),
        totalRequestCount: total.requestCount || 0,
        imageTransferSize: images.transferSize || 0,
        imageRequestCount: images.requestCount || 0,
        scriptTransferSize: scripts.transferSize || 0,
        scriptRequestCount: scripts.requestCount || 0,
        styleTransferSize: stylesheets.transferSize || 0,
        styleRequestCount: stylesheets.requestCount || 0,
      };
    })();

    const largestImage = (() => {
      const lcpAudit = audits['largest-contentful-paint-element'];
      const lcpItems = lcpAudit?.details?.items || [];
      const lcpNode = lcpItems[0]?.node;
      return lcpNode?.nodeLabel || lcpNode?.selector || null;
    })();

    const hasCaching = (() => {
      const cacheAudit = audits['uses-long-cache-ttl'];
      return cacheAudit?.score === 1;
    })();

    const hasCompression = (() => {
      const compressionAudit = audits['uses-text-compression'];
      return compressionAudit?.score === 1;
    })();

    const usesModernFormats = (() => {
      const modernAudit = audits['modern-image-formats'];
      return modernAudit?.score === 1;
    })();

    const renderBlockingResources = (() => {
      const rbr = audits['render-blocking-resources'];
      const items = rbr?.details?.items || [];
      return items.map(i => i.url || i.node?.selector || '').filter(Boolean);
    })();

    const lazyLoading = (() => {
      const offscreen = audits['offscreen-images'];
      const items = offscreen?.details?.items || [];
      return items.filter(i => i.isLazyLoaded !== false).length;
    })();

    const auditResult = {
      id: runId,
      url,
      timestamp: lhr.timespan?.startTime || lhr.fetchTime || new Date().toISOString(),
      lighthouseVersion: lhr.lighthouseVersion,
      scores: {
        performance: score('performance'),
        accessibility: score('accessibility'),
        bestPractices: score('best-practices'),
        seo: score('seo'),
      },
      metrics: {
        fcp: getNumeric('first-contentful-paint'),
        lcp: getNumeric('largest-contentful-paint'),
        cls: getNumeric('cumulative-layout-shift'),
        inp: getNumeric('interaction-to-next-paint'),
        tbt: getNumeric('total-blocking-time'),
        speedIndex: getNumeric('speed-index'),
        tti: getNumeric('interactive'),
      },
      displayValues: {
        fcp: getDisplay('first-contentful-paint'),
        lcp: getDisplay('largest-contentful-paint'),
        cls: getDisplay('cumulative-layout-shift'),
        inp: getDisplay('interaction-to-next-paint'),
        tbt: getDisplay('total-blocking-time'),
        speedIndex: getDisplay('speed-index'),
        tti: getDisplay('interactive'),
      },
      opportunities,
      diagnostics,
      resourceSummary,
      largestImage,
      hasCaching,
      hasCompression,
      usesModernFormats,
      renderBlockingResources,
      lazyLoadingCount: lazyLoading,
    };

    addLog('Saving report...');
    const savePath = join(REPORTS_DIR, `${runId}-${Date.now()}.json`);
    writeFileSync(savePath, JSON.stringify(auditResult, null, 2));

    addLog('Completed.', 'success');

    try { chrome?.disconnect(); } catch {}
    try { chrome?.process?.kill?.(); } catch {}

    run.status = 'complete';
    run.result = auditResult;
    run.endTime = new Date().toISOString();
  } catch (err) {
    try { chrome?.disconnect(); } catch {}
    try { chrome?.process?.kill?.(); } catch {}

    const msg = err instanceof Error ? err.message : String(err);
    addLog(`Failed: ${msg}`, 'error');
    run.status = 'error';
    run.error = msg;
    run.endTime = new Date().toISOString();
  }

  /* Clean up old runs from memory after 5 minutes */
  setTimeout(() => { activeRuns.delete(runId); }, 300000);
}

/* ── Cleanup stale runs every 10 minutes ── */
setInterval(() => {
  const cutoff = Date.now() - 600000;
  for (const [id, run] of activeRuns) {
    if (run.endTime && new Date(run.endTime).getTime() < cutoff) {
      activeRuns.delete(id);
    }
  }
}, 600000);

/* ── Health check ── */
app.get('/health', (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`[seo-validator] listening on http://localhost:${PORT}`);
  console.log(`[seo-validator] POST /validate-seo  { url: "https://..." }`);
  console.log(`[seo-validator] POST /lighthouse/run  { url: "https://..." }`);
  console.log(`[seo-validator] GET  /lighthouse/status/:runId`);
  console.log(`[seo-validator] GET  /lighthouse/history`);
  console.log(`[seo-validator] GET  /lighthouse/report/:id`);
  console.log(`[seo-validator] POST /lighthouse/compare  { runId1, runId2 }`);
  console.log(`[seo-validator] Lighthouse reports stored in: ${REPORTS_DIR}`);
});
