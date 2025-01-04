import { useState } from 'react';
import { Button } from '../../ui/Button';
import { StatusSelect } from '../StatusSelect';
import type { ComplaintStatus } from '../../../types';

interface Props {
  currentStatus: ComplaintStatus;
  onUpdate: (status: ComplaintStatus) => Promise<void>;
  disabled?: boolean;
}

export function StatusUpdateForm({ currentStatus, onUpdate, disabled }: Props) {
  const [selectedStatus, setSelectedStatus] = useState<ComplaintStatus>(currentStatus);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedStatus === currentStatus) return;
    await onUpdate(selectedStatus);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <StatusSelect
        value={selectedStatus}
        onChange={setSelectedStatus}
        disabled={disabled}
      />
      <Button 
        type="submit"
        size="sm"
        disabled={disabled || selectedStatus === currentStatus}
      >
        Update
      </Button>
    </form>
  );
}