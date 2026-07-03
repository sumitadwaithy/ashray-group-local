/* =========================================================
   SEO PIPELINE HOOK — UI BRIDGE
========================================================= */

import { useCallback, useState } from "react";

import { useData } from "../../contexts/DataContext";
import { runSeoPipeline, reanalyzeSinglePage } from "../engine/seoPipeline";

/* ========================================================= */

export function useSeoPipeline() {
  const { properties, blogs } = useData();

  const [running, setRunning] = useState(false);
  const [lastRun, setLastRun] = useState<string | null>(null);

  /* =========================================================
     FULL SYNC
  ========================================================= */

  const runFullSync = useCallback(async () => {
    setRunning(true);

    try {
      const state = await runSeoPipeline(properties, blogs);
      setLastRun(state.lastSync ?? null);
      return state;
    } finally {
      setRunning(false);
    }
  }, [properties, blogs]);

  /* =========================================================
     PAGE REANALYSIS
  ========================================================= */

  const reanalyzeUrl = useCallback(
    async (url: string) => {
      return reanalyzeSinglePage(properties, blogs, url);
    },
    [properties, blogs]
  );

  return {
    runFullSync,
    reanalyzeUrl,
    running,
    lastRun
  };
}