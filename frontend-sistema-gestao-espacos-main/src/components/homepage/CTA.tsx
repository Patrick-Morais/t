import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 px-8 bg-gray-100 dark:bg-slate-800">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Pronto para começar?
        </h2>

        <div className="flex gap-4 justify-center flex-wrap mt-8">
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