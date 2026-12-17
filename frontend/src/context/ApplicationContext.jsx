import {
  createContext,
  useContext,
  useState,
  useCallback,
} from "react";

import API from "../services/api";

const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalApplications: 0,
  });

  const fetchApplications = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      setError(null);

      const response = await API.get("/applications", { params });

      setApplications(response.data.data || []);

      setPagination({
        currentPage: response.data.currentPage || 1,
        totalPages: response.data.totalPages || 1,
        totalApplications: response.data.totalApplications || 0,
      });

      return response.data;
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to fetch applications";

      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchDashboardStats = useCallback(async () => {
    try {
      const response = await API.get("/dashboard/stats");
      setDashboardStats(response.data.data);
      return response.data.data;
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to fetch dashboard"
      );
      throw err;
    }
  }, []);

  const fetchApplicationById = useCallback(async (id) => {
    const response = await API.get(`/applications/${id}`);
    return response.data.data;
  }, []);

  const addApplication = async (applicationData) => {
    const response = await API.post("/applications", applicationData);

    await Promise.all([
      fetchApplications(),
      fetchDashboardStats(),
    ]);

    return response.data;
  };

  const updateApplication = async (id, applicationData) => {
    const response = await API.put(
      `/applications/${id}`,
      applicationData
    );

    await Promise.all([
      fetchApplications(),
      fetchDashboardStats(),
    ]);

    return response.data;
  };

  const deleteApplication = async (id) => {
    const response = await API.delete(`/applications/${id}`);

    await Promise.all([
      fetchApplications(),
      fetchDashboardStats(),
    ]);

    return response.data;
  };

  const addInterview = async (id, interviewData) => {
    const response = await API.post(
      `/applications/${id}/interviews`,
      interviewData
    );

    return response.data.data;
  };

  const updateInterview = async (
    id,
    interviewId,
    interviewData
  ) => {
    const response = await API.put(
      `/applications/${id}/interviews/${interviewId}`,
      interviewData
    );

    return response.data.data;
  };

  const deleteInterview = async (id, interviewId) => {
    const response = await API.delete(
      `/applications/${id}/interviews/${interviewId}`
    );

    return response.data.data;
  };

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        dashboardStats,
        loading,
        error,
        pagination,
        fetchApplications,
        fetchDashboardStats,
        fetchApplicationById,
        addApplication,
        updateApplication,
        deleteApplication,
        addInterview,
        updateInterview,
        deleteInterview,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplications = () => useContext(ApplicationContext);