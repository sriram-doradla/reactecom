import axios from "axios";

export const updateProduct = async (id, updatedData) => {
  try {
    const res = await axios.put(
      `http://127.0.0.1:8000/api/update-product/${id}/`,
      updatedData
    );
    return res.data;
  } catch (err) {
    console.error("Update failed:", err);
    return null;
  }
};
