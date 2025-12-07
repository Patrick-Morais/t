"use client";

import { useEffect, useState, useRef } from "react";

const stats = [
  { number: 0, suffix: "+", label: "Empresas Atendidas" },
  { number: 35, suffix: "%", label: "Agilidade em Processos" },
  { number: 99.9, suffix: "%", label: "Uptime" },
  { number: 24, suffix: "/7", label: "Suporte" },
];

export default function Stats() {
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));
  const statsRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimated) {
        setHasAnimated(true);

        stats.forEach((stat, index) => {
          const interval = setInterval(() => {
            setCounts((prev) => {
              const newCounts = [...prev];
              if (newCounts[index] < stat.number) {
                newCounts[index] += stat.number / 30;
              }
              return newCounts;
            });
          }, 30);

          setTimeout(() => clearInterval(interval), 1000);
        });
      }
    });

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={statsRef} className="py-20 px-8 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="py-4">
              <div className="text-4xl md:text-5xl font-bold text-violet-600 mb-2">
                {Math.floor(counts[index])}{stat.suffix}
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}