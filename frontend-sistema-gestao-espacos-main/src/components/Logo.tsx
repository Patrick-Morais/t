// Logo.tsx
export default function Logo() {
  return (
    <div className="flex items-center">
      {/* Ícone da Logo */}
      <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-violet-700 rounded-lg flex items-center justify-center relative overflow-hidden">
        <div className="absolute top-1.5 left-1.5 w-3 h-3 bg-white rounded-xs"></div>
        <div className="absolute bottom-1.5 right-1.5 w-2 h-2 bg-white rounded-xs"></div>
      </div>

       {/* Nome da Logo */}
      <span className="hidden sm:inline text-xl font-semibold text-gray-900 dark:text-white pl-2">
        Optimum<span className="text-violet-600 dark:text-violet-400 font-bold">Space</span>
      </span>
    </div>
  );
}