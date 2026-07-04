import axios from "axios";

const API_BASE = "http://localhost:8081/api/auth/admin";

// ============================
// GET ADMIN PROFILE
// ============================
// export const getProfile = async (email: string) => {
//   const response = await axios.get(
//     `${API_BASE}/profile?email=${email}`
//   );
//   return response.data;
// };

// ============================
// UPDATE PROFILE
// ============================
export const updateProfile = async (form: any) => {
  const response = await axios.put(
    `${API_BASE}/profile?email=admin@fitmaker.com`,
    form
  );
  return response.data;
};

// ============================
// CHANGE PASSWORD
// ============================
export const changePassword = async (passwordForm: any) => {
  const response = await axios.put(
    `${API_BASE}/change-password?email=admin@fitmaker.com`,
    passwordForm
  );
  return response.data;
};