import { useState } from 'react';
import { Search } from 'lucide-react';
import { departments, departmentCategories } from '../../../data/departments';

interface Props {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function DepartmentSelect({ value, onChange, error }: Props) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showOtherInput, setShowOtherInput] = useState(false);

  const filteredDepartments = departments.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDepartmentChange = (selectedValue: string) => {
    if (selectedValue === 'other') {
      setShowOtherInput(true);
      onChange('');
    } else {
      setShowOtherInput(false);
      onChange(selectedValue);
    }
  };

  return (
    <div className="space-y-2">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search departments..."
          className="pl-10 pr-4 py-2 w-full rounded-md border border-gray-300 focus:border-green-500 focus:ring-1 focus:ring-green-500"
        />
      </div>

      <select
        value={value}
        onChange={(e) => handleDepartmentChange(e.target.value)}
        className={`w-full rounded-md border ${error ? 'border-red-300' : 'border-gray-300'} shadow-sm py-2 pl-3 pr-10 focus:outline-none focus:ring-1 ${error ? 'focus:ring-red-500 focus:border-red-500' : 'focus:ring-green-500 focus:border-green-500'}`}
      >
        <option value="">Select a department</option>
        {departmentCategories.map(category => {
          const depts = filteredDepartments.filter(d => d.category === category);
          if (depts.length === 0) return null;
          
          return (
            <optgroup key={category} label={category}>
              {depts.map(dept => (
                <option key={dept.id} value={dept.name}>
                  {dept.name}
                </option>
              ))}
            </optgroup>
          );
        })}
        <option value="other">Other</option>
      </select>

      {showOtherInput && (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Specify department"
          className={`w-full rounded-md border ${error ? 'border-red-300' : 'border-gray-300'} shadow-sm py-2 px-3 focus:outline-none focus:ring-1 ${error ? 'focus:ring-red-500 focus:border-red-500' : 'focus:ring-green-500 focus:border-green-500'}`}
        />
      )}

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}