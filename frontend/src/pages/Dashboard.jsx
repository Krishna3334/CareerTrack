
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, ArrowRight } from "lucide-react";
import { useApplications } from "../context/ApplicationContext";
import StatCard from "../components/StatCard";
import ApplicationTable from "../components/ApplicationTable";

const Dashboard = () => {
  const {
    dashboardStats,
    applications,
    loading,
    fetchApplications,
    fetchDashboardStats,
    deleteApplication,
  } = useApplications();

  useEffect(() => {
    fetchApplications({ limit: 5 });
    fetchDashboardStats();
  }, [fetchApplications, fetchDashboardStats]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      await deleteApplication(id);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Track and manage your job applications.</p>
        </div>

        <Link to="/applications/add" className="btn-primary">
          <Plus size={18} />
          Add Application
        </Link>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Applications"
          value={dashboardStats?.totalApplications}
          type="total"
          subtitle="All applications"
        />

        <StatCard
          title="Applied"
          value={dashboardStats?.applied}
          type="applied"
          subtitle="Applications submitted"
        />

        <StatCard
          title="Interviews"
          value={dashboardStats?.interviews}
          type="interviews"
          subtitle="Interview opportunities"
        />

        <StatCard
          title="Selected"
          value={dashboardStats?.selected}
          type="selected"
          subtitle="Successful applications"
        />

        <StatCard
          title="Rejected"
          value={dashboardStats?.rejected}
          type="rejected"
          subtitle="Unsuccessful applications"
        />
      </div>

      <div className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Recent Applications</h2>
            <p>Your latest job application activities</p>
          </div>

          <Link to="/applications" className="view-all-link">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <ApplicationTable
          applications={applications}
          loading={loading}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default Dashboard;
