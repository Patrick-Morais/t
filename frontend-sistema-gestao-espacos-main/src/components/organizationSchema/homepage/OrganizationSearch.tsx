import { Search, Filter, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface OrganizationSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onFilterClick: () => void;
  onCreateClick: () => void;
  hasActiveFilters?: boolean;
}

export function OrganizationSearch({
  searchTerm,
  onSearchChange,
  onFilterClick,
  onCreateClick,
  hasActiveFilters = false,
}: OrganizationSearchProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
      {/* Campo de busca */}
      <div className="flex-1 min-w-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Buscar organizações..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Botões de ação */}
      <div className="flex gap-3 sm:gap-4">
        <Button
          variant="outline"
          onClick={onFilterClick}
          className="flex-1 sm:flex-none relative cursor-pointer"
        >
          <Filter className="h-4 w-4 mr-2" />
          Filtros
          {hasActiveFilters && (
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-purple-600 rounded-full border-2 border-white dark:border-gray-900" />
          )}
        </Button>
        
        <Button
          onClick={onCreateClick}
          className="flex-1 sm:flex-none bg-purple-600 hover:bg-purple-700 text-white cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Nova Organização</span>
          <span className="sm:hidden">Nova</span>
        </Button>
      </div>
    </div>
  );
}