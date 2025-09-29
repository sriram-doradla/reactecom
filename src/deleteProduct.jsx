// import axios from "axios";

// export const deleteProduct = async (id) => {
//   try {
//     await axios.delete(`http://127.0.0.1:8000/api/delete-product/${id}/`);
//     return true;
//   } catch (err) {
//     console.error("Delete failed:", err);
//     return false;
//   }
// };


import axios from "axios";

export const deleteProduct = async (id) => {
  try {
    const token = localStorage.getItem("token"); // get saved token

    await axios.delete(`https://fsd-py.onrender.com/api/delete-product/${id}/`, {
      headers: {
        Authorization: `Token ${token}`, // attach token
        "Content-Type": "application/json",
      },
    });

    return true;
  } catch (err) {
    console.error("Delete failed:", err.response ? err.response.data : err);
    return false;
  }
};
