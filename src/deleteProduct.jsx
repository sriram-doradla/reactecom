import axios from "axios";

export const deleteProduct = async (id) => {
  try {
    await axios.delete(`http://127.0.0.1:8000/api/delete-product/${id}/`);
    return true;
  } catch (err) {
    console.error("Delete failed:", err);
    return false;
  }
};
