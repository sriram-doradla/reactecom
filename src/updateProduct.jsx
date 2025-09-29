import axios from "axios";

export const updateProduct = async (id, updatedData) => {
  try {
    const token = localStorage.getItem("token"); // get saved token

    const res = await axios.put(
      `https://fsd-py.onrender.com/api/update-product/${id}/`,
      updatedData,
      {
        headers: {
          Authorization: `Token ${token}`,  // attach token
          "Content-Type": "application/json",
        },
      }
    );

    return res.data;
  } catch (err) {
    console.error("Update failed:", err.response ? err.response.data : err);
    return null;
  }
};
