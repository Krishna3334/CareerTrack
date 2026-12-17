
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { useApplications } from "../context/ApplicationContext";

const AddApplication = () => {
  const navigate = useNavigate();
  const { addApplication } = useApplications();

  const [formData, setFormData] = useState({
    companyName: "",
    jobRole: "",
    jobType: "Full-time",
    location: "",
    applicationDate: new Date().toISOString().split("T")[0],
    jobDescription: "",
    applicationLink: "",
    status: "Applied",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      await addApplication(formData);
      navigate("/applications");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add application");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="page-heading">
        <div>
          <Link to="/applications" className="back-link">
            <ArrowLeft size={17} /> Back to Applications
          </Link>
          <h1>Add Application</h1>
          <p>Enter the details of your new job application.</p>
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
                placeholder="Enter company name"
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
                placeholder="e.g. Software Developer"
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
                placeholder="e.g. Hyderabad / Remote"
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
                placeholder="https://example.com/job"
              />
            </div>

            <div className="form-group form-full">
              <label>Job Description</label>
              <textarea
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleChange}
                placeholder="Enter job description..."
                rows="5"
              />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <Link to="/applications" className="btn-secondary">
            Cancel
          </Link>

          <button type="submit" className="btn-primary" disabled={loading}>
            <Save size={18} />
            {loading ? "Saving..." : "Save Application"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddApplication;
