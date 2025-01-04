import { Button } from '../../../../components/ui/Button';
import { TextAreaField, InputField } from '../../../../components/ui/FormField';
import type { Warning } from '../../../../lib/db/warnings';

interface Props {
  onSubmit: (data: Omit<Warning, 'id' | 'createdAt'>) => Promise<void>;
  onCancel: () => void;
}

export function WarningForm({ onSubmit, onCancel }: Props) {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    await onSubmit({
      type: formData.get('type') as Warning['type'],
      message: formData.get('message') as string,
      active: true,
      expiresAt: new Date(formData.get('expiresAt') as string),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded-lg space-y-4">
      <select
        name="type"
        className="w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
        required
      >
        <option value="info">Info</option>
        <option value="warning">Warning</option>
        <option value="error">Error</option>
      </select>

      <TextAreaField
        name="message"
        label="Message"
        required
        placeholder="Warning message"
      />

      <InputField
        type="datetime-local"
        name="expiresAt"
        label="Expires At"
        required
      />

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          Create Warning
        </Button>
      </div>
    </form>
  );
}