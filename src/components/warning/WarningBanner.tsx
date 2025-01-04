import { AlertCircle, Info, XCircle, AlertTriangle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getActiveWarnings } from '../../lib/db/warnings';
import type { Warning } from '../../lib/db/warnings';

const iconMap = {
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

const bgColorMap = {
  error: 'bg-red-50',
  warning: 'bg-yellow-50',
  info: 'bg-blue-50',
};

const textColorMap = {
  error: 'text-red-800',
  warning: 'text-yellow-800',
  info: 'text-blue-800',
};

const borderColorMap = {
  error: 'border-red-100',
  warning: 'border-yellow-100',
  info: 'border-blue-100',
};

export function WarningBanner() {
  const [warnings, setWarnings] = useState<Warning[]>([]);
  const [dismissedWarnings, setDismissedWarnings] = useState<string[]>([]);
  
  useEffect(() => {
    const loadWarnings = async () => {
      const activeWarnings = await getActiveWarnings();
      setWarnings(activeWarnings);
    };

    loadWarnings();
    // Refresh warnings every 5 minutes
    const interval = setInterval(loadWarnings, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const activeWarnings = warnings.filter(
    warning => !dismissedWarnings.includes(warning.id)
  );

  if (activeWarnings.length === 0) return null;

  const handleDismiss = (warningId: string) => {
    setDismissedWarnings([...dismissedWarnings, warningId]);
  };

  return (
    <div className="space-y-2">
      {activeWarnings.map((warning) => {
        const Icon = iconMap[warning.type] || AlertCircle;
        const bgColor = bgColorMap[warning.type] || bgColorMap.info;
        const textColor = textColorMap[warning.type] || textColorMap.info;
        const borderColor = borderColorMap[warning.type] || borderColorMap.info;

        return (
          <div
            key={warning.id}
            className={`${bgColor} ${borderColor} border-l-4 p-4`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start">
                <Icon className={`${textColor} h-5 w-5 mt-0.5`} />
                <div className="ml-3">
                  <p className={`${textColor} text-sm`}>
                    {warning.message}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleDismiss(warning.id)}
                className={`${textColor} hover:opacity-75 ml-4`}
              >
                <span className="sr-only">Dismiss</span>
                <XCircle className="h-5 w-5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}