import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Plus,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useApplications } from "../context/ApplicationContext";
import ApplicationTable from "../components/ApplicationTable";

const Applications = () => {
  const {
    applications,
    loading,
    error,
    pagination,
    fetchApplications,
    deleteApplication,
  } = useApplications();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [jobType, setJobType] = useState("");
  const [page, setPage] = useState(1);

  const limit = 10;

  useEffect(() => {
    const handleGlobalSearch = (event) => {
      setSearch(event.detail || "");
      setPage(1);
    };

    window.addEventListener(
      "careertrack-search",
      handleGlobalSearch
    );

    return () => {
      window.removeEventListener(
        "careertrack-search",
        handleGlobalSearch
      );
    };
  }, []);

  useEffect(() => {
    const delay = setTimeout(async () => {
      try {
        const result = await fetchApplications({
          search,
          status,
          jobType,
          page,
          limit,
        });

        if (
          result.data.length === 0 &&
          page > 1 &&
          result.totalPages < page
        ) {
          setPage(Math.max(1, result.totalPages));
        }
      } catch {
        // The context stores the request error.
      }
    }, 300);

    return () => clearTimeout(delay);
  }, [
    search,
    status,
    jobType,
    page,
    fetchApplications,
  ]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      await deleteApplication(id);

      await fetchApplications({
        search,
        status,
        jobType,
        page,
        limit,
      });
    } catch (err) {
      window.alert(
        err.response?.data?.message ||
          "Unable to delete this application."
      );
    }
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setPage(1);
  };

  const handleJobTypeChange = (value) => {
    setJobType(value);
    setPage(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const totalPages = pagination.totalPages || 1;
  const totalApplications =
    pagination.totalApplications || 0;

  return (
    <div className="applications-page">
      <div className="page-heading">
        <div>
          <h1>Applications</h1>
          <p>Manage and track all your job applications.</p>
        </div>

        <Link to="/applications/add" className="btn-primary">
          <Plus size={18} />
          Add Application
        </Link>
      </div>

      <div className="filter-section">
        <div className="filter-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search company, role or location..."
            value={search}
            onChange={(e) =>
              handleSearchChange(e.target.value)
            }
          />
        </div>

        <div className="filter-select">
          <Filter size={18} />

          <select
            value={status}
            onChange={(e) =>
              handleStatusChange(e.target.value)
            }
          >
            <option value="">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="filter-select">
          <select
            value={jobType}
            onChange={(e) =>
              handleJobTypeChange(e.target.value)
            }
          >
            <option value="">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="form-error">
          {error}
        </div>
      )}

      <div className="applications-list-section">
        <div className="applications-count">
          Showing {applications.length} of{" "}
          {totalApplications} applications
        </div>

        <ApplicationTable
          applications={applications}
          loading={loading}
          onDelete={handleDelete}
        />

        {!loading && totalApplications > 0 && (
          <div className="pagination">
            <span>
              Page {pagination.currentPage || page} of{" "}
              {totalPages}
            </span>

            <div className="pagination-actions">
              <button
                type="button"
                className="pagination-button"
                disabled={page <= 1}
                onClick={() =>
                  setPage((current) => current - 1)
                }
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <button
                type="button"
                className="pagination-button"
                disabled={page >= totalPages}
                onClick={() =>
                  setPage((current) => current + 1)
                }
              >
                Next
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Applications;