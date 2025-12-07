import { BarChart3, Crown, Users } from "lucide-react";
import { statsOrganization } from "@/types/organization";

interface OrganizationStatsProps {
  stats: statsOrganization | null;
  loading?: boolean;
}

export function OrganizationStats({ stats, loading }: OrganizationStatsProps) {
  if (loading) {
    return (
      <div className="inline-flex flex-wrap gap-3 sm:gap-6 px-4 sm:px-5 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl">
        <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
        <div className="w-px bg-gray-200 dark:bg-gray-700" />
        <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
        <div className="w-px bg-gray-200 dark:bg-gray-700" />
        <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="inline-flex flex-wrap gap-3 sm:gap-6 px-4 sm:px-5 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-xs sm:text-sm">
      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
        <BarChart3 className="h-4 w-4 text-purple-500" />
        <span className="font-semibold text-gray-900 dark:text-gray-50">
          {stats.total_organizations}
        </span>
        <span>Total</span>
      </div>
      
      <div className="w-px bg-gray-200 dark:bg-gray-700" />
      
      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
        <Crown className="h-4 w-4 text-purple-500" />
        <span className="font-semibold text-gray-900 dark:text-gray-50">
          {stats.organizations_as_owner}
        </span>
        <span className="hidden sm:inline">Proprietário</span>
        <span className="sm:hidden">Dono</span>
      </div>
      
      <div className="w-px bg-gray-200 dark:bg-gray-700" />
      
      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
        <Users className="h-4 w-4 text-purple-500" />
        <span className="font-semibold text-gray-900 dark:text-gray-50">
          {stats.organizations_as_member}
        </span>
        <span className="hidden sm:inline">Participante</span>
        <span className="sm:hidden">Membro</span>
      </div>
    </div>
  );
}