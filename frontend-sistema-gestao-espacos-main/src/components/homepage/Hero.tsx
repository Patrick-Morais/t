"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="pt-40 pb-24 px-8 text-center bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h1
          className={`text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          Otimização Inteligente de Espaços
        </h1>

        <p
          className={`text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 transition-all duration-700 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          Maximize a eficiência dos seus ambientes com análises precisas e inteligência. <br /> Simples, poderoso e confiável.
        </p>

        <div
          className={`flex gap-4 justify-center flex-wrap mb-8 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <Link
            href="/register"
            className="px-8 py-4 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors font-semibold"
          >
            Iniciar Gratuitamente
          </Link>
        </div>
      </div>
    </section>
  );
}