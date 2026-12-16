"use client";

import { useEffect, useRef, useState } from "react";

type TextRevealProps = {
  children: string;
  className?: string;
  id?: string;
};

export function TextReveal({ children, className = "", id }: TextRevealProps) {
  const sectionRef = useRef<HTMLHeadingElement>(null);
  const [progress, setProgress] = useState(0);
  const words = children.split(" ");

  useEffect(() => {
    const updateProgress = () => {
      const element = sectionRef.current;
      if (!element) return;
      const bounds = element.getBoundingClientRect();
      const start = window.innerHeight * 0.78;
      const end = window.innerHeight * 0.2;
      setProgress(Math.max(0, Math.min(1, (start - bounds.top) / (start - end))));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <h2 ref={sectionRef} id={id} className={`text-reveal ${className}`}>
      {words.map((word, index) => {
        const wordProgress = Math.max(0, Math.min(1, progress * words.length - index));
        return (
          <span className={`text-reveal__word ${index >= words.length - 2 ? "text-reveal__word--accent" : ""}`} key={`${word}-${index}`}>
            <span aria-hidden="true">{word}</span>
            <span className="text-reveal__active" style={{ opacity: wordProgress }}>
              {word}
            </span>
          </span>
        );
      })}
    </h2>
  );
}
