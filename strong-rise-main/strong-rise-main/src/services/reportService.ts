import axios from "axios";

const API = "http://localhost:8081/api";

export const getSalesReport = async () => {
  return axios.get(`${API}/revenue/report`);
};