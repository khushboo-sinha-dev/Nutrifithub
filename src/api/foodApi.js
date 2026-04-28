import api from "./axiosConfig";

export const getFoods = () => api.get("/food");