import { CheckCircle, Clock, AlertCircle, HelpCircle } from 'lucide-react';
import type { ComplaintStatus } from '../../types';

const statusOptions = [
  { value: 'pending', label: 'Pending Review', icon: Clock, color: 'text-yellow-600' },
  { value: 'in-progress', label: 'In Progress', icon: AlertCircle, color: 'text-blue-600' },
  { value: 'inquiry', label: 'Additional Information Needed', icon: HelpCircle, color: 'text-purple-600' },
  { value: 'completed', label: 'Completed', icon: CheckCircle, color: 'text-green-600' },
] as const;

interface Props {
  value: ComplaintStatus;
  onChange: (status: ComplaintStatus) => void;
  disabled?: boolean;
}

export function StatusSelect({ value, onChange, disabled }: Props) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as ComplaintStatus)}
        disabled={disabled}
        className={`
          appearance-none w-full pl-10 pr-8 py-2
          bg-white border rounded-md shadow-sm
          text-sm font-medium
          focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500
          disabled:opacity-50 disabled:cursor-not-allowed
          ${
            value === 'completed' ? 'text-green-600 border-green-200' :
            value === 'in-progress' ? 'text-blue-600 border-blue-200' :
            value === 'inquiry' ? 'text-purple-600 border-purple-200' :
            'text-yellow-600 border-yellow-200'
          }
        `}
      >
        {statusOptions.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      {/* Status Icon */}
      {statusOptions.map(({ value: optionValue, icon: Icon, color }) => (
        optionValue === value && (
          <Icon
            key={optionValue}
            className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${color}`}
          />
        )
      ))}
      {/* Custom arrow */}
      <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
        <svg
          className="h-4 w-4 text-gray-400"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}