import api from "./axiosConfig";

export const addMeal = (data) => api.post("/meallog", data);

export const getMeals = () => api.get(`/meallog/my`);

export const deleteMeal = (mealId) => api.delete(`/meallog/${mealId}`);

export const getMealsByDate = (date)=> api.get(`/meallog/my/date/${date}`);