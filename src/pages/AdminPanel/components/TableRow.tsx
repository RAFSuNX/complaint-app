import { ComplaintStatus } from '../../../components/complaint/ComplaintStatus';
import { StatusSelect } from '../../../components/complaint/StatusSelect';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Button } from '../../../components/ui/Button';
import { Eye } from 'lucide-react';
import type { Column } from '../types';
import type { Complaint } from '../../../types';

interface Props {
  complaint: Complaint;
  columns: Column[];
  onStatusChange: (id: string, status: Complaint['status']) => void;
}

export function TableRow({ complaint, columns, onStatusChange }: Props) {
  const handleStatusChange = async (newStatus: Complaint['status']) => {
    try {
      await onStatusChange(complaint.id, newStatus);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  return (
    <tr>
      {columns.map((column) => (
        <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          {column.key === 'status' ? (
            <ComplaintStatus status={complaint.status} />
          ) : column.key === 'actions' ? (
            <div className="flex items-center gap-2">
              <StatusSelect
                value={complaint.status}
                onChange={handleStatusChange}
              />
              <Link to={`/complaint/${complaint.trackingNumber}`}>
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  Details
                </Button>
              </Link>
            </div>
          ) : (
            complaint[column.key as keyof Complaint]
          )}
        </td>
      ))}
    </tr>
  );
}