// DashboardPlaceholderPage.jsx
// Temporary dashboard home. Part 3B replaces this with real overview cards and charts.

import { useAuth } from '../../context/AuthContext';
import PlaceholderPage from '../../components/common/PlaceholderPage';

function DashboardPlaceholderPage() {
  const { user } = useAuth();

  return (
    <PlaceholderPage
      title={`Welcome, ${user?.fullName}`}
      description="The overview cards and charts are built in Part 3B."
      phase="Part 3B"
    />
  );
}

export default DashboardPlaceholderPage;