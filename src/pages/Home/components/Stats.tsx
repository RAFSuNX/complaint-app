import { FileText, Users, CheckCircle } from 'lucide-react';
import { useStats } from '../../../hooks/useStats';

export function Stats() {
  const { stats, loading, error } = useStats();

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 px-4 sm:px-0">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse bg-white rounded-lg p-6">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/4 mt-2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-gray-500 py-4">
        Unable to load statistics
      </div>
    );
  }

  const statItems = [
    { 
      name: 'Total Complaints', 
      value: stats.totalComplaints.toLocaleString(), 
      icon: FileText 
    },
    { 
      name: 'Active Users', 
      value: stats.activeUsers.toLocaleString(), 
      icon: Users 
    },
    { 
      name: 'Resolved Cases', 
      value: stats.resolvedCases.toLocaleString(), 
      icon: CheckCircle 
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 px-4 sm:px-0">
      {statItems.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.name}
            className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6"
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Icon className="h-6 w-6 text-bd-green" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {stat.name}
                  </dt>
                  <dd className="text-lg font-semibold text-gray-900">
                    {stat.value}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}