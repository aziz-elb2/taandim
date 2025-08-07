


import api from "./api";

// Basic functions
export const getReports = async (userID) => {
  try {
    const response = await api.get(`/reports?userID=${userID}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching reports:", error);
    throw error;
  }
};

export const addReport = async (report) => {
  try {
    const response = await api.post("/reports", report);
    return response.data;
  } catch (error) {
    console.error("Error adding report:", error);
    throw error;
  }
};

export const updateReport = async (reportID, report) => {
  try {
    const response = await api.put(`/reports/${reportID}`, report);
    return response.data;
  } catch (error) {
    console.error("Error updating report:", error);
    throw error;
  }
};

export const deleteReport = async (reportID) => {
  try {
    const response = await api.delete(`/reports/${reportID}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting report:", error);
    throw error;
  }
};

// Advanced functions
export const getReportByActivity = async (userID, activityID) => {
  try {
    const response = await api.get(`/reports?userID=${userID}&activityID=${activityID}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching reports by activity:", error);
    throw error;
  }
};

export const getReportsByDate = async (userID, date) => {
  try {
    const response = await api.get(`/reports?userID=${userID}&date=${date}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching reports by date:", error);
    throw error;
  }
};

export const getReportsByDateRange = async (userID, startDate, endDate) => {
  try {
    const response = await api.get(`/reports?userID=${userID}&date_gte=${startDate}&date_lte=${endDate}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching reports by date range:", error);
    throw error;
  }
};








