import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { Plus } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { getAllWarnings, createWarning, updateWarning, deleteWarning } from '../../../lib/db/warnings';
import { WarningForm } from './warning/WarningForm';
import { WarningList } from './warning/WarningList';
import type { Warning } from '../../../lib/db/warnings';

export function WarningManagement() {
  const [warnings, setWarnings] = useState<Warning[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadWarnings();
  }, []);

  const loadWarnings = async () => {
    try {
      const warningList = await getAllWarnings();
      setWarnings(warningList);
    } catch (error) {
      toast.error('Failed to load warnings');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data: Omit<Warning, 'id' | 'createdAt'>) => {
    try {
      await createWarning(data);
      toast.success('Warning created successfully');
      setShowForm(false);
      loadWarnings();
    } catch (error) {
      toast.error('Failed to create warning');
    }
  };

  const handleToggleStatus = async (warning: Warning) => {
    try {
      await updateWarning(warning.id, { active: !warning.active });
      toast.success('Warning status updated');
      loadWarnings();
    } catch (error) {
      toast.error('Failed to update warning');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this warning?')) return;
    
    try {
      await deleteWarning(id);
      toast.success('Warning deleted');
      loadWarnings();
    } catch (error) {
      toast.error('Failed to delete warning');
    }
  };

  if (loading) {
    return <div>Loading warnings...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Warning Management</h2>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Warning
        </Button>
      </div>

      {showForm && (
        <WarningForm
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}

      <WarningList
        warnings={warnings}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDelete}
      />
    </div>
  );
}