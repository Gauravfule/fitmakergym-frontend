import axios from "axios";

const API_URL = "http://localhost:8081/api/auth";

export const registerUser = async (data: any) => {
  return axios.post(`${API_URL}/register`, data);
};

export const loginUser = async (data: any) => {
  return axios.post(`${API_URL}/login`, data);
};