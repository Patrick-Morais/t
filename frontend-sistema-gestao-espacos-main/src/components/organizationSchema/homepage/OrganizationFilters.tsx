import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Building2, Crown, Filter, Loader2 } from 'lucide-react';
import { OrganizationType } from '@/types/organization';

interface OrganizationFiltersProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeFilters: {
    ownership: string[];
    types: string[];
  };
  onToggleOwnershipFilter: (value: string) => void;
  onToggleTypeFilter: (value: string) => void;
  onClearFilters: () => void;
  ownerCount: number;
  memberCount: number;
  organizationTypes: OrganizationType[];
  typesLoading?: boolean;
}

export function OrganizationFilters({
  open,
  onOpenChange,
  activeFilters,
  onToggleOwnershipFilter,
  onToggleTypeFilter,
  onClearFilters,
  ownerCount,
  memberCount,
  organizationTypes,
  typesLoading = false,
}: OrganizationFiltersProps) {
  const totalActiveFilters = activeFilters.ownership.length + activeFilters.types.length;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md bg-white dark:bg-slate-900 flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              <span>Filtros</span>
              {totalActiveFilters > 0 && (
                <span className="px-2 py-0.5 text-xs font-semibold bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 rounded-full">
                  {totalActiveFilters}
                </span>
              )}
            </div>
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Filtro de Propriedade */}
          <div>
            <h3 className="font-semibold mb-1 flex items-center gap-2 text-gray-900 dark:text-gray-50">
              <Crown className="h-4 w-4 text-purple-500" />
              Propriedade
            </h3>
            <div className="space-y-1">
              {/* Filtro Proprietário */}
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-950/30 cursor-pointer transition-colors">
                <Checkbox
                  id="owner"
                  checked={activeFilters.ownership.includes('owner')}
                  onCheckedChange={() => onToggleOwnershipFilter('owner')}
                  aria-label="Filtrar por organizações que sou proprietário"
                  className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                />
                <Label htmlFor="owner" className="flex-1 cursor-pointer font-medium">
                  Proprietário
                </Label>
                <span className="text-sm font-semibold text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/50 px-2.5 py-1 rounded-full">
                  {ownerCount}
                </span>
              </div>

              {/* Filtro Participante */}
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-950/30 cursor-pointer transition-colors">
                <Checkbox
                  id="participant"
                  checked={activeFilters.ownership.includes('participant')}
                  onCheckedChange={() => onToggleOwnershipFilter('participant')}
                  className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                />
                <Label htmlFor="participant" className="flex-1 cursor-pointer font-medium">
                  Participante
                </Label>
                <span className="text-sm font-semibold text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/50 px-2.5 py-1 rounded-full">
                  {memberCount}
                </span>
              </div>
            </div>
          </div>

          {/* Divisor */}
          <div className="border-t border-gray-200 dark:border-slate-200" />

          {/* Filtro de Tipo de Organização */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-gray-50">
              <Building2 className="h-4 w-4 text-purple-500" />
              Tipo de Organização
            </h3>

            {/* Loading state */}
            {typesLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-purple-500" />
              </div>
            ) : (
              <div className="space-y-2">
                {organizationTypes.map((type) => {
                  const isActive = activeFilters.types.includes(type.value);

                  return (
                    <div
                      key={type.value}
                      className="flex items-center gap-3 p-3 rounded-lg transition-colors hover:bg-purple-50 dark:hover:bg-purple-950/30 cursor-pointer"
                    >
                      <Checkbox
                        id={type.value}
                        checked={isActive}
                        onCheckedChange={() => onToggleTypeFilter(type.value)}
                        className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                      />
                      <Label
                        htmlFor={type.value}
                        className="flex-1 font-medium cursor-pointer"
                      >
                        {type.label}
                      </Label>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer fixo com botão limpar */}
        <div className="p-4 border-t bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
          <Button
            variant="outline"
            className="w-full hover:bg-purple-50 dark:hover:bg-purple-950/30"
            onClick={onClearFilters}
            disabled={totalActiveFilters === 0}
          >
            Limpar Filtros
            {totalActiveFilters > 0 && ` (${totalActiveFilters})`}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}