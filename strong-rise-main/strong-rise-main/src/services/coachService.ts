const BASE_URL = "http://localhost:8081/api/coaches";

export const addCoach = async (formData: FormData) => {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || "Failed to add coach");
    }

    return await response.json();
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
export const getAllCoaches = async () => {
  const response = await fetch("http://localhost:8081/api/coaches");

  if (!response.ok) {
    throw new Error("Failed to fetch coaches");
  }

  return response.json();
};
// ✅ DELETE COACH
export const deleteCoach = async (id: number) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete coach");
  }
};