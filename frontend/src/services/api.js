import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;


const API = axios.create({
  baseURL: `${BASE_URL}/api/photobooth`,
});

// export const processImage = (data) => API.post("/process", data);

export const processImage = (formData) => 
  API.post("/process", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const getCount = () => API.get("/count");
