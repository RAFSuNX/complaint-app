import { WarningItem } from './WarningItem';
import type { Warning } from '../../../../lib/db/warnings';

interface Props {
  warnings: Warning[];
  onToggleStatus: (warning: Warning) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function WarningList({ warnings, onToggleStatus, onDelete }: Props) {
  if (warnings.length === 0) {
    return (
      <div className="text-center text-gray-500 py-4">
        No warnings found
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {warnings.map((warning) => (
        <WarningItem
          key={warning.id}
          warning={warning}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}