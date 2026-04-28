import api from "./axiosConfig";

export const logWater = (data)=>
   api.post("/waterlog",data);

export const getWaterLogs = ()=>
   api.get("/waterlog/my");

export const getWaterLogsByDate = (date)=>
   api.get(`/waterlog/my/date/${date}`);

export const deleteWaterLog = (id)=>
   api.delete(`/waterlog/${id}`);