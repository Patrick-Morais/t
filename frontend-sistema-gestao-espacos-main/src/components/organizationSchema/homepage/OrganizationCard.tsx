import { useState } from 'react';
import { MoreVertical, User, Crown, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardOrganization } from '@/types/organization';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface OrganizationCardProps {
  organization: CardOrganization;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onLeave?: (id: string) => void;
  onLeaveWithTransfer?: (id: string) => void;
  onLeaveAutoTransfer?: (id: string) => void;
  onClick?: (id: string) => void;
}

export function OrganizationCard({
  organization,
  onEdit,
  onDelete,
  onLeave,
  onLeaveWithTransfer,
  onLeaveAutoTransfer,
  onClick,
}: OrganizationCardProps) {
  const { id, name, organization_color, owner_name, is_owner, organization_type_name } = organization;
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  
  const getInitials = (name: string = '') => {
    const words = name.trim().split(/\s+/).filter(word => word.length > 0);
    if (words.length === 0) return 'OR';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  };
  
  const initials = getInitials(name);

  const handleEdit = () => {
    if (onEdit) onEdit(id);
  };

  const handleDelete = () => {
    if (confirm("Tem certeza que deseja excluir esta organização?\n\nEsta ação não pode ser desfeita.")) {
      if (onDelete) onDelete(id);
    }
  };

  const handleLeave = () => {
    if (confirm("Tem certeza que deseja sair desta organização?\n\nVocê perderá acesso a todos os recursos da organização.")) {
      if (onLeave) onLeave(id);
    }
  };

  const handleLeaveWithTransfer = () => {
    setTransferModalOpen(true);
  };

  const confirmManualTransfer = () => {
    setTransferModalOpen(false);
    if (onLeaveWithTransfer) onLeaveWithTransfer(id);
  };

  const handleLeaveAutoTransfer = () => {
    if (confirm(
      "Transferência Automática\n\n" +
      "O sistema irá transferir a propriedade seguindo esta ordem:\n" +
      "1. Moderador (se existir)\n" +
      "2. Técnico (se existir)\n" +
      "3. Membro mais antigo\n\n" +
      "Deseja continuar?"
    )) {
      if (onLeaveAutoTransfer) onLeaveAutoTransfer(id);
    }
  };

  const handleCardClick = () => {
    if (onClick) onClick(id);
  };

  return (
    <>
      <div 
        className="bg-white dark:bg-gray-800 border border-gray-400 dark:border-gray-700 rounded-xl overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer"
        onClick={handleCardClick}
      >
        <div 
          className="h-32 relative flex items-start justify-between p-6"
          style={{ backgroundColor: organization_color }}
        >
          {is_owner && (
            <div className="px-3 py-1.5 rounded-full text-xs font-semibold bg-black/60 text-white backdrop-blur-sm border border-white/30">
              Proprietário
            </div>
          )}
          <div className="flex-1" />
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-md bg-white/35 hover:bg-white/55 text-white backdrop-blur-sm"
              >
                <MoreVertical className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {is_owner ? (
                <>
                  <DropdownMenuItem onClick={handleEdit}>
                    Editar
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleDelete} className="text-red-600">
                    Excluir
                  </DropdownMenuItem>
                  
                  <DropdownMenuSeparator />
                  
                  <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400">
                    Sair da Organização
                  </div>
                  
                  <DropdownMenuItem onClick={handleLeaveWithTransfer}>
                    <Crown className="h-4 w-4 mr-2" />
                    Transferir e Sair
                  </DropdownMenuItem>
                  
                  <DropdownMenuItem onClick={handleLeaveAutoTransfer}>
                    <UserCog className="h-4 w-4 mr-2" />
                    Transferir Automaticamente e Sair
                  </DropdownMenuItem>
                </>
              ) : (
                <DropdownMenuItem onClick={handleLeave} className="text-red-600">
                  Sair da Organização
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div 
          className="w-24 h-24 rounded-2xl flex items-center justify-center text-4xl font-semibold text-white mx-auto -mt-12 shadow-lg border-4 border-white dark:border-gray-800 relative z-10"
          style={{ backgroundColor: organization_color }}
        >
          {initials}
        </div>

        <div className="px-6 pb-6">
          <h3 className="text-xl font-semibold text-center mt-4 mb-1 text-gray-900 dark:text-gray-50 truncate" title={name}>
            {name}
          </h3>
          
          <div className="flex items-center justify-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 mb-4">
            <span>{organization_type_name}</span>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-purple-500 flex-shrink-0" />
              <span className="text-gray-600 dark:text-gray-400 font-medium">Proprietário:</span>
              <span className="ml-auto text-right text-gray-900 dark:text-gray-50 max-w-[60%] truncate">
                {owner_name}
              </span>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={transferModalOpen} onOpenChange={setTransferModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transferir Propriedade</DialogTitle>
            <DialogDescription>
              Para sair desta organização, você precisa transferir a propriedade para outro membro.
            </DialogDescription>
          </DialogHeader>
          
          <div>
            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
              <div className="flex gap-3">
                <Crown className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-900 dark:text-amber-100 mb-1">
                    Atenção: Transferência de Propriedade
                  </p>
                  <p className="text-sm text-amber-800 dark:text-amber-200">
                    Esta ação irá abrir uma tela onde você poderá escolher o novo proprietário da organização. 
                    Após a transferência, você se tornará um moderador.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setTransferModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={confirmManualTransfer}>
              Continuar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}