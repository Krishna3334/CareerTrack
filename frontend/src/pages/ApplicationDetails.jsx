import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Pencil,
  CalendarDays,
  MapPin,
  BriefcaseBusiness,
  Plus,
  Trash2,
  X,
  Save,
  ExternalLink,
} from "lucide-react";

import { useApplications } from "../context/ApplicationContext";

const initialInterview = {
  interviewDate: "",
  round: "",
  notes: "",
};

const ApplicationDetails = () => {
  const { id } = useParams();

  const {
    fetchApplicationById,
    addInterview,
    updateInterview,
    deleteInterview,
  } = useApplications();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const [showInterviewForm, setShowInterviewForm] = useState(false);
  const [editingInterviewId, setEditingInterviewId] = useState(null);

  const [interviewForm, setInterviewForm] =
    useState(initialInterview);

  const loadApplication = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchApplicationById(id);
      setApplication(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load application details."
      );
    } finally {
      setLoading(false);
    }
  }, [id, fetchApplicationById]);

  useEffect(() => {
    loadApplication();
  }, [loadApplication]);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getStatusClass = (status) =>
    `status-badge status-${status?.toLowerCase()}`;

  const handleInterviewChange = (e) => {
    setInterviewForm({
      ...interviewForm,
      [e.target.name]: e.target.value,
    });
  };

  const openAddInterview = () => {
    setEditingInterviewId(null);
    setInterviewForm(initialInterview);
    setFormError("");
    setShowInterviewForm(true);
  };

  const openEditInterview = (interview) => {
    setEditingInterviewId(interview._id);

    setInterviewForm({
      interviewDate: interview.interviewDate
        ? new Date(interview.interviewDate)
            .toISOString()
            .split("T")[0]
        : "",
      round: interview.round || "",
      notes: interview.notes || "",
    });

    setFormError("");
    setShowInterviewForm(true);
  };

  const handleInterviewSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setFormError("");

      if (editingInterviewId) {
        await updateInterview(
          id,
          editingInterviewId,
          interviewForm
        );
      } else {
        await addInterview(id, interviewForm);
      }

      setInterviewForm(initialInterview);
      setEditingInterviewId(null);
      setShowInterviewForm(false);

      await loadApplication();
    } catch (err) {
      setFormError(
        err.response?.data?.message ||
          "Unable to save interview."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteInterview = async (interviewId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this interview?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteInterview(id, interviewId);
      await loadApplication();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete interview."
      );
    }
  };

  if (loading) {
    return <div className="table-message">Loading application...</div>;
  }

  if (error && !application) {
    return (
      <div className="details-page">
        <div className="form-error">{error}</div>

        <Link to="/applications" className="btn-secondary">
          <ArrowLeft size={17} />
          Back to Applications
        </Link>
      </div>
    );
  }

  if (!application) return null;

  return (
    <div className="details-page">
      <div className="page-heading">
        <div>
          <Link to="/applications" className="back-link">
            <ArrowLeft size={17} />
            Back to Applications
          </Link>

          <h1>Application Details</h1>
          <p>View and manage your application information.</p>
        </div>

        <Link
          to={`/applications/${id}/edit`}
          className="btn-primary"
        >
          <Pencil size={17} />
          Edit Application
        </Link>
      </div>

      {error && <div className="form-error">{error}</div>}

      <section className="details-card">
        <div className="details-company-header">
          <div className="details-company-avatar">
            {application.companyName?.charAt(0).toUpperCase()}
          </div>

          <div className="details-company-info">
            <h2>{application.companyName}</h2>
            <p>{application.jobRole}</p>
          </div>

          <span className={getStatusClass(application.status)}>
            {application.status}
          </span>
        </div>

        <div className="details-info-grid">
          <div className="details-info-item">
            <BriefcaseBusiness size={19} />
            <div>
              <span>Job Type</span>
              <strong>{application.jobType}</strong>
            </div>
          </div>

          <div className="details-info-item">
            <MapPin size={19} />
            <div>
              <span>Location</span>
              <strong>
                {application.location || "Not specified"}
              </strong>
            </div>
          </div>

          <div className="details-info-item">
            <CalendarDays size={19} />
            <div>
              <span>Application Date</span>
              <strong>
                {formatDate(application.applicationDate)}
              </strong>
            </div>
          </div>

          <div className="details-info-item">
            <CalendarDays size={19} />
            <div>
              <span>Last Updated</span>
              <strong>{formatDate(application.updatedAt)}</strong>
            </div>
          </div>
        </div>

        {application.applicationLink && (
          <a
            href={application.applicationLink}
            target="_blank"
            rel="noreferrer"
            className="details-external-link"
          >
            View Job Posting
            <ExternalLink size={16} />
          </a>
        )}

        <div className="details-description">
          <h3>Job Description</h3>

          <p>
            {application.jobDescription ||
              "No job description added."}
          </p>
        </div>
      </section>

      <section className="details-card interviews-section">
        <div className="section-heading">
          <div>
            <h2>Interview Management</h2>
            <p>
              {application.interviews?.length || 0} interview
              {(application.interviews?.length || 0) !== 1
                ? "s"
                : ""}{" "}
              recorded
            </p>
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={openAddInterview}
          >
            <Plus size={17} />
            Add Interview
          </button>
        </div>

        {showInterviewForm && (
          <form
            className="interview-form"
            onSubmit={handleInterviewSubmit}
          >
            <div className="section-heading">
              <h3>
                {editingInterviewId
                  ? "Edit Interview"
                  : "Add New Interview"}
              </h3>

              <button
                type="button"
                className="action-btn"
                onClick={() => setShowInterviewForm(false)}
                aria-label="Close interview form"
              >
                <X size={17} />
              </button>
            </div>

            {formError && (
              <div className="form-error">{formError}</div>
            )}

            <div className="form-grid">
              <div className="form-group">
                <label>Interview Date *</label>
                <input
                  type="date"
                  name="interviewDate"
                  value={interviewForm.interviewDate}
                  onChange={handleInterviewChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Interview Round *</label>
                <input
                  type="text"
                  name="round"
                  value={interviewForm.round}
                  onChange={handleInterviewChange}
                  placeholder="e.g. Technical Round"
                  required
                />
              </div>

              <div className="form-group form-full">
                <label>Notes</label>
                <textarea
                  name="notes"
                  value={interviewForm.notes}
                  onChange={handleInterviewChange}
                  placeholder="Enter interview notes..."
                  rows="4"
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowInterviewForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn-primary"
                disabled={saving}
              >
                <Save size={17} />
                {saving
                  ? "Saving..."
                  : editingInterviewId
                    ? "Update Interview"
                    : "Save Interview"}
              </button>
            </div>
          </form>
        )}

        {!application.interviews?.length ? (
          <div className="table-empty">
            <CalendarDays size={35} />
            <h3>No interviews added yet</h3>
            <p>Add interview dates, rounds and notes here.</p>
          </div>
        ) : (
          <div className="interview-list">
            {application.interviews.map((interview) => (
              <div
                className="interview-item"
                key={interview._id}
              >
                <div className="interview-item-main">
                  <div className="interview-icon">
                    <CalendarDays size={20} />
                  </div>

                  <div className="interview-item-content">
                    <h3>{interview.round}</h3>

                    <span>
                      {formatDate(interview.interviewDate)}
                    </span>

                    <p>
                      {interview.notes || "No notes added."}
                    </p>
                  </div>
                </div>

                <div className="table-actions">
                  <button
                    type="button"
                    className="action-btn edit-action"
                    onClick={() => openEditInterview(interview)}
                    aria-label="Edit interview"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    className="action-btn delete-action"
                    onClick={() =>
                      handleDeleteInterview(interview._id)
                    }
                    aria-label="Delete interview"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ApplicationDetails;