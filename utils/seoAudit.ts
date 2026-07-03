export interface SeoAuditInput {
  title: string;
  description: string;
  content: string;
  keywords: string[];

  /* NEW — pipeline fields */
  url?: string;
  canonical?: string;
  wordCount?: number;
  headings?: number;
  images?: number;
}

export interface SeoAuditResult {
  score: number;
  issues: string[];
  warnings: string[];
}

export function runSeoAudit(input: SeoAuditInput): SeoAuditResult {
  const issues: string[] = [];
  const warnings: string[] = [];

  let score = 100;
  /* NEW — derived signals */
  const wordCount = input.wordCount ?? input.content.length / 5;

  if (!input.title) {
    issues.push("Missing meta title");
    score -= 20;
  } else if (input.title.length > 60) {
    warnings.push("Meta title exceeds 60 characters");
    score -= 5;
  }

  if (!input.description) {
    issues.push("Missing meta description");
    score -= 20;
  } else if (input.description.length > 160) {
    warnings.push("Meta description exceeds 160 characters");
    score -= 5;
  }

  if (wordCount < 300) {
    warnings.push("Thin content detected (<300 words)");
    score -= 10;
  }

  if (wordCount > 1200) {
    score += 3;
  }

  if (!input.keywords || input.keywords.length === 0) {
    warnings.push("No focus keywords defined");
    score -= 5;
  }

  /* NEW — heading structure */
if (input.headings !== undefined) {
  if (input.headings === 0) {
    warnings.push("No headings detected");
    score -= 6;
  }
}

/* NEW — image signals */
if (input.images !== undefined && input.images === 0) {
  warnings.push("No images detected");
  score -= 4;
}

/* NEW — canonical */
if (input.url && input.canonical && input.url !== input.canonical) {
  warnings.push("Canonical mismatch");
  score -= 3;
}

  return {
    score: Math.max(score, 0),
    issues,
    warnings
  };
}