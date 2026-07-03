import { SeoAuditResult } from "../utils/seoAudit";

export interface AdvancedScore {
  technical: number;
  content: number;
  structure: number;
  authority: number; 
  ux: number;      
  total: number;
}

export function calculateAdvancedScore(audit: SeoAuditResult): AdvancedScore {

  const technical = Math.max(100 - audit.issues.length * 12, 0);
  const content = Math.max(100 - audit.warnings.length * 6, 0);
  const structure = audit.score;

  /* NEW — simulated authority layer */
  const authority = Math.max(structure - audit.warnings.length * 2, 0);

  /* NEW — UX heuristic */
  const ux = Math.max(structure - audit.issues.length * 3, 0);

  const total = Math.floor(
    (technical + content + structure + authority + ux) / 5
  );

  return {
    technical,
    content,
    structure,
    authority,
    ux,
    total
  };
}