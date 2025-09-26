import axios from "axios";

export const getProducts = async () => {
  try {
    const res = await axios.get("http://127.0.0.1:8000/api/products/");
    return res.data;
  } catch (err) {
    console.error(err);
    return [];
  }
};
