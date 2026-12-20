import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000",
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

export const getData = (url) => api.get(url);

export const postData = (url, data) => api.post(url, data);

export const updateData = (url, data) => api.put(url, data);

export const deleteData = (url) => api.delete(url);

export default api;