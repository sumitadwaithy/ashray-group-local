import { useEffect, useRef } from "react";
import { useData } from "../contexts/DataContext";
import { startSeoScheduler } from "./engine/seoScheduler";

const SeoSchedulerBootstrap = () => {
  const { properties, blogs } = useData();

  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    if (!properties.length && !blogs.length) return;

    startSeoScheduler(properties, blogs);

    started.current = true;
  }, [properties, blogs]);

  return null;
};

export default SeoSchedulerBootstrap;