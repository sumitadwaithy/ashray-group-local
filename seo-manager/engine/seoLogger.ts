export interface SeoLogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

let logs: SeoLogEntry[] = [
  {
    id: 'init',
    timestamp: new Date().toLocaleTimeString(),
    message: 'SEO engine initialized. Ready to crawl.',
    type: 'info'
  }
];

const MAX_LOGS = 50;

export function pushLog(message: string, type: SeoLogEntry['type'] = 'info') {
  logs = [
    ...logs.slice(-(MAX_LOGS - 1)),
    {
      id: crypto.randomUUID?.() ?? Math.random().toString(36).slice(2),
      timestamp: new Date().toLocaleTimeString(),
      message,
      type
    }
  ];
}

export function getLogs(): SeoLogEntry[] {
  return logs;
}

export function clearLogs() {
  logs = [];
}
