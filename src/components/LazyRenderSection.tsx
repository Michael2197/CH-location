"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type LazyRenderSectionProps = {
  children: ReactNode;
  className?: string;
  fallback?: ReactNode;
  minHeight?: number;
  rootMargin?: string;
  style?: CSSProperties;
};

export function LazyRenderSection({
  children,
  className,
  fallback,
  minHeight = 0,
  rootMargin = "700px 0px",
  style,
}: LazyRenderSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = containerRef.current;

    if (!node || isVisible) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [isVisible, rootMargin]);

  return (
    <div ref={containerRef} className={className} style={style}>
      {isVisible ? children : fallback ?? <div style={{ minHeight }} />}
    </div>
  );
}
