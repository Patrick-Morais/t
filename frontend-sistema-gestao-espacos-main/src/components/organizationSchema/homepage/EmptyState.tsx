import { SearchX, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  hasFilters?: boolean;
  onClearFilters?: () => void;
  onCreateNew?: () => void;
}

export function EmptyState({ 
  hasFilters = false, 
  onClearFilters,
  onCreateNew 
}: EmptyStateProps) {
  // Estado vazio com filtros ativos
  if (hasFilters) {
    return (
      <div className="col-span-full text-center py-12 px-4">
        <SearchX className="h-16 w-16 mx-auto mb-4 text-gray-400" />
        <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-50">
          Nenhuma organização encontrada
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Tente outros termos de busca ou ajuste os filtros
        </p>
        {onClearFilters && (
          <Button
            variant="outline"
            onClick={onClearFilters}
            className="hover:bg-purple-50 dark:hover:bg-purple-950/30"
          >
            Limpar Filtros
          </Button>
        )}
      </div>
    );
  }

  // Estado vazio inicial (sem organizações cadastradas)
  return (
    <div className="col-span-full text-center py-16 px-4">
      <div className="max-w-md mx-auto">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-purple-100 dark:bg-purple-950/30 flex items-center justify-center">
          <Building2 className="h-10 w-10 text-purple-600" />
        </div>
        <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-gray-50">
          Nenhuma organização ainda
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Crie sua primeira organização para começar a colaborar com sua equipe
        </p>
        {onCreateNew && (
          <Button
            onClick={onCreateNew}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6"
          >
            Criar Primeira Organização
          </Button>
        )}
      </div>
    </div>
  );
}