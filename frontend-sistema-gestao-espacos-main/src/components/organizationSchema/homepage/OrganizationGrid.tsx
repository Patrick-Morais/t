import { CardOrganization } from "@/types/organization";
import { OrganizationCard } from "./OrganizationCard";
import { EmptyState } from "./EmptyState";

interface OrganizationGridProps {
  organizations: CardOrganization[];
  loading?: boolean;
  hasFilters?: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onLeave?: (id: string) => void;
  onLeaveWithTransfer?: (id: string) => void;
  onLeaveAutoTransfer?: (id: string) => void;
  onClearFilters?: () => void;
  onCreateNew?: () => void;
  onCardClick?: (id: string) => void;
}

export function OrganizationGrid({
  organizations,
  loading = false,
  hasFilters = false,
  onEdit,
  onDelete,
  onLeave,
  onLeaveWithTransfer,
  onLeaveAutoTransfer,
  onClearFilters,
  onCreateNew,
  onCardClick,
}: OrganizationGridProps) {
  if (loading) {
    return (
      <div
        className="grid gap-6"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))" }}
      >
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden"
          >
            <div className="h-32 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 animate-pulse" />
            <div className="w-24 h-24 rounded-2xl bg-gray-200 dark:bg-gray-700 mx-auto -mt-12 animate-pulse" />
            <div className="px-6 pb-6 space-y-4">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mt-4 animate-pulse" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mx-auto animate-pulse" />
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-6">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (organizations.length === 0) {
    return (
      <EmptyState
        hasFilters={hasFilters}
        onClearFilters={onClearFilters}
        onCreateNew={onCreateNew}
      />
    );
  }

  return (
    <div
      className="grid gap-6"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))" }}
    >
      {organizations.map((organization) => (
        <OrganizationCard
          key={organization.id}
          organization={organization}
          onEdit={onEdit}
          onDelete={onDelete}
          onLeave={onLeave}
          onLeaveAutoTransfer={onLeaveAutoTransfer}
          onLeaveWithTransfer={onLeaveWithTransfer}
          onClick={onCardClick}
        />
      ))}
    </div>
  );
}