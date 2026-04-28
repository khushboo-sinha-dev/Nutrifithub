import api from "./axiosConfig";

export const logWorkout = (data)=> api.post("/workoutlog/log", data);

export const getWorkoutLogs = () => api.get(`/workoutlog/my`);

export const getWorkoutLogsByDate = (date) => api.get(`/workoutlog/my/date/${date}`);

export const getAllWorkouts = ()=> api.get("/workout/all");

export const deleteWorkoutLog = (id)=> api.delete(`/workoutlog/${id}`);