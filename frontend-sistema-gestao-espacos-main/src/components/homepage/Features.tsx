"use client";

import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: "📊",
    title: "Analytics em Tempo Real",
    description: "Monitore o uso dos seus espaços com dashboards intuitivos e métricas precisas.",
  },
  {
    icon: "🔒",
    title: "Segurança Enterprise",
    description: "Proteção de dados com criptografia avançada e conformidade total com LGPD.",
  },
  {
    icon: "📱",
    title: "Multiplataforma",
    description: "Acesse de qualquer lugar, em qualquer dispositivo, com sincronização em tempo real.",
  },
  {
    icon: "🎯",
    title: "Personalização Total",
    description: "Configure o sistema de acordo com suas necessidades específicas e fluxos de trabalho.",
  },
  {
    icon: "📈",
    title: "Relatórios Avançados",
    description: "Insights detalhados para tomada de decisões baseada em dados reais.",
  },
];

export default function Features() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>([]);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = cardsRef.current.indexOf(entry.target as HTMLDivElement);
          setVisibleCards((prev) => {
            const newVisible = [...prev];
            newVisible[index] = true;
            return newVisible;
          });
        }
      });
    });

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-32 px-8 bg-gray-100 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Tudo que você precisa
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Ferramentas profissionais para otimizar cada metro quadrado do seu espaço.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className={`bg-white dark:bg-slate-900 p-8 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-violet-600 dark:hover:border-violet-500 transition-all duration-500 ${
                visibleCards[index]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}