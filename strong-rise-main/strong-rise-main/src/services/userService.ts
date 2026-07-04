import axios from "axios";

const API = "http://localhost:8081/api";

export const getUserProfile = async (email: string) => {
  return axios.get(`${API}/auth/profile`, {
    params: { email },
  });
};
export const getMembershipByEmail = async (
  email: string
) => {
  return axios.get(
    `${API}/members/email`,
    {
      params: { email }
    }
  );
};
export const updateUserProfile = async (
  email: string,
  data: any
) => {
  return axios.put(
    `${API}/auth/profile?email=${email}`,
    data
  );
};