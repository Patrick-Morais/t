export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 py-16 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              OptimumSpace
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              A plataforma mais avançada para otimização inteligente de espaços.
            </p>
          </div>

          {/* <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">
              Produto
            </h4>
            <ul className="space-y-2 text-sm">
              {["Funcionalidades", "Preços", "Integrações", "Atualizações"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div> */}

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">
              Empresa
            </h4>
            <ul className="space-y-2 text-sm">
              {/* , "Carreiras", "Imprensa", "Parceiros" */}
              {["Sobre"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">
              Suporte
            </h4>
            <ul className="space-y-2 text-sm">
              {/* "Documentação", "API", "Status" */}
              {["Central de Ajuda"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-slate-700 pt-8 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} OptimumSpace. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}