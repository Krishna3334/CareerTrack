
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { useApplications } from "../context/ApplicationContext";

const EditApplication = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { fetchApplicationById, updateApplication } = useApplications();

  const [formData, setFormData] = useState({
    companyName: "",
    jobRole: "",
    jobType: "Full-time",
    location: "",
    applicationDate: "",
    jobDescription: "",
    applicationLink: "",
    status: "Applied",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadApplication = async () => {
      try {
        const application = await fetchApplicationById(id);

        setFormData({
          companyName: application.companyName || "",
          jobRole: application.jobRole || "",
          jobType: application.jobType || "Full-time",
          location: application.location || "",
          applicationDate: application.applicationDate
            ? new Date(application.applicationDate).toISOString().split("T")[0]
            : "",
          jobDescription: application.jobDescription || "",
          applicationLink: application.applicationLink || "",
          status: application.status || "Applied",
        });
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load application");
      } finally {
        setLoading(false);
      }
    };

    loadApplication();
  }, [id, fetchApplicationById]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await updateApplication(id, formData);
      navigate("/applications");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update application");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="table-message">Loading application...</div>;
  }

  if (error && !formData.companyName) {
    return (
      <div className="form-page">
        <div className="form-error">{error}</div>
        <Link to="/applications" className="btn-secondary">
          Back to Applications
        </Link>
      </div>
    );
  }

  return (
    <div className="form-page">
      <div className="page-heading">
        <div>
          <Link to="/applications" className="back-link">
            <ArrowLeft size={17} /> Back to Applications
          </Link>
          <h1>Edit Application</h1>
          <p>Update your job application details.</p>
        </div>
      </div>

      <form className="application-form" onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}

        <div className="form-section">
          <h2>Job Information</h2>

          <div className="form-grid">
            <div className="form-group">
              <label>Company Name *</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Job Role *</label>
              <input
                type="text"
                name="jobRole"
                value={formData.jobRole}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Job Type *</label>
              <select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                required
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Application Date *</label>
              <input
                type="date"
                name="applicationDate"
                value={formData.applicationDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Application Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="form-group form-full">
              <label>Job Posting URL</label>
              <input
                type="url"
                name="applicationLink"
                value={formData.applicationLink}
                onChange={handleChange}
              />
            </div>

            <div className="form-group form-full">
              <label>Job Description</label>
              <textarea
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleChange}
                rows="5"
              />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <Link to="/applications" className="btn-secondary">
            Cancel
          </Link>

          <button type="submit" className="btn-primary" disabled={saving}>
            <Save size={18} />
            {saving ? "Updating..." : "Update Application"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditApplication;
