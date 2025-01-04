import { AlertTriangle, X } from 'lucide-react';
import { Button } from '../../../../components/ui/Button';
import type { Warning } from '../../../../lib/db/warnings';

interface Props {
  warning: Warning;
  onToggleStatus: (warning: Warning) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function WarningItem({ warning, onToggleStatus, onDelete }: Props) {
  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
      <div className="flex items-start gap-3">
        <AlertTriangle className={`w-5 h-5 ${
          warning.type === 'error' ? 'text-red-500' :
          warning.type === 'warning' ? 'text-yellow-500' :
          'text-blue-500'
        }`} />
        <div>
          <p className="font-medium">{warning.message}</p>
          <p className="text-sm text-gray-500">
            Expires: {warning.expiresAt?.toLocaleDateString()}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onToggleStatus(warning)}
        >
          {warning.active ? 'Deactivate' : 'Activate'}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(warning.id)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}