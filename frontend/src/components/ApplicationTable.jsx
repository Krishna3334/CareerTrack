import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2 } from "lucide-react";

const ApplicationTable = ({
  applications,
  onDelete,
  loading,
}) => {
  const getStatusClass = (status) =>
    `status-badge status-${status?.toLowerCase()}`;

  if (loading) {
    return (
      <div className="table-message">
        Loading applications...
      </div>
    );
  }

  if (!applications || applications.length === 0) {
    return (
      <div className="table-empty">
        <h3>No applications found</h3>
        <p>Start tracking your job applications.</p>

        <Link to="/applications/add" className="btn-primary">
          Add Application
        </Link>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="application-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Job Role</th>
            <th>Job Type</th>
            <th>Location</th>
            <th>Applied Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((application) => (
            <tr key={application._id}>
              <td>
                <div className="company-cell">
                  <div className="company-avatar">
                    {application.companyName
                      ?.charAt(0)
                      .toUpperCase()}
                  </div>

                  <strong>{application.companyName}</strong>
                </div>
              </td>

              <td>{application.jobRole}</td>
              <td>{application.jobType}</td>
              <td>{application.location || "Not specified"}</td>

              <td>
                {application.applicationDate
                  ? new Date(
                      application.applicationDate
                    ).toLocaleDateString()
                  : "-"}
              </td>

              <td>
                <span className={getStatusClass(application.status)}>
                  {application.status}
                </span>
              </td>

              <td>
                <div className="table-actions">
                  <Link
                    to={`/applications/${application._id}`}
                    className="action-btn"
                    title="View details"
                  >
                    <Eye size={16} />
                  </Link>

                  <Link
                    to={`/applications/${application._id}/edit`}
                    className="action-btn edit-action"
                    title="Edit application"
                  >
                    <Pencil size={16} />
                  </Link>

                  <button
                    type="button"
                    className="action-btn delete-action"
                    title="Delete application"
                    onClick={() => onDelete(application._id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationTable;