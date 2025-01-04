import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { StatusUpdateForm } from './status/StatusUpdateForm';
import { updateComplaintStatus } from '../../lib/db/complaints';
import type { ComplaintStatus } from '../../types';

interface Props {
  complaintId: string;
  currentStatus: ComplaintStatus;
  onStatusUpdated?: () => void;
}

export function StatusUpdate({ complaintId, currentStatus, onStatusUpdated }: Props) {
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (newStatus: ComplaintStatus) => {
    setLoading(true);
    try {
      await updateComplaintStatus(complaintId, newStatus);
      toast.success('Status updated successfully');
      onStatusUpdated?.();
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="print:hidden">
      <StatusUpdateForm
        currentStatus={currentStatus}
        onUpdate={handleUpdate}
        disabled={loading}
      />
    </div>
  );
}