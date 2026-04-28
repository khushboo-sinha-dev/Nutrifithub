import api from "./axiosConfig";

export const getWeeklyReport = async () => {
  const endpoints = ["/api/report/weekly"];
  let lastError;

  for (const endpoint of endpoints) {
    try {
      return await api.get(endpoint);
    } catch (err) {
      lastError = err;
      if (err?.response?.status !== 404) {
        throw err;
      }
    }
  }

  throw lastError;
};