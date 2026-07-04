const BASE_URL = "http://localhost:8081/api/equipment";

export const addEquipment = async (formData: FormData) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || "Failed to add equipment");
  }

  return response.json();
};
// ✅ GET ALL
export const getAllEquipment = async () => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch equipment");
  }

  return response.json();
};

// ✅ DELETE
export const deleteEquipment = async (id: number) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete");
  }
};