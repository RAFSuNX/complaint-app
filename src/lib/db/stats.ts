import { collection, query, where, getDocs, getCountFromServer } from 'firebase/firestore';
import { db } from '../firebase';

export async function getComplaintStats() {
  try {
    // Get total complaints
    const totalQuery = collection(db, 'complaints');
    const totalSnapshot = await getCountFromServer(totalQuery);
    const totalComplaints = totalSnapshot.data().count;

    // Get resolved cases
    const resolvedQuery = query(
      collection(db, 'complaints'),
      where('status', '==', 'completed')
    );
    const resolvedSnapshot = await getCountFromServer(resolvedQuery);
    const resolvedCases = resolvedSnapshot.data().count;

    // Get active users (users who have submitted at least one complaint)
    const usersQuery = query(
      collection(db, 'users'),
      where('role', '==', 'user')
    );
    const usersSnapshot = await getCountFromServer(usersQuery);
    const activeUsers = usersSnapshot.data().count;

    return {
      totalComplaints,
      resolvedCases,
      activeUsers
    };
  } catch (error) {
    console.error('Error fetching stats:', error);
    throw error;
  }
}