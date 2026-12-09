"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealFigureProps {
  children: React.ReactNode;
  className?: string;
}

export function RevealFigure({ children, className = "" }: RevealFigureProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let observer: IntersectionObserver | null = null;
    const rafId = window.requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setVisible(true);
              observer?.disconnect();
            } else if (entry.boundingClientRect.top > window.innerHeight * 0.95) {
              setVisible(false);
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );
      observer.observe(el);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      className={`shutter-reveal ${className}`}
    >
      {children}
    </div>
  );
}
