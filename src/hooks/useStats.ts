import { useState, useEffect } from 'react';
import { getComplaintStats } from '../lib/db/stats';

export function useStats() {
  const [stats, setStats] = useState({
    totalComplaints: 0,
    resolvedCases: 0,
    activeUsers: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getComplaintStats();
        setStats(data);
      } catch (err) {
        setError('Failed to load statistics');
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  return { stats, loading, error };
}