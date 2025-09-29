// import { useState } from "react";
// import { useNavigate } from "react-router-dom"; 
// import "./AddProduct.css";

// export default function AddProduct() {
//   const [productname, setProductname] = useState("");
//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const navigate = useNavigate();
//   const handleAddProduct = async () => {
//     try {
//       const response = await fetch("http://127.0.0.1:8000/add-product/", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           productname,   // ✅ must match Django model field
//           description,
//           price,
//         }),
//       });

//       const data = await response.json();
//       if (response.ok) {
//         alert("✅ Product added successfully!");
//         setProductname("");
//         setDescription("");
//         setPrice("");
//         navigate("/home"); 
//       } else {
//         const errorMsg =
//           typeof data === "object"
//             ? Object.values(data).flat().join(", ")
//             : "Unknown error";
//         alert("❌ Error: " + errorMsg);
//       }
//     } catch (error) {
//       alert("⚠️ Network error: " + error.message);
//     }
//   };

//   return (
//     <div className="add-product-container">
//       <input
//         type="text"
//         placeholder="Product Name"
//         value={productname}
//         onChange={(e) => setProductname(e.target.value)}
//       />
//       <input
//         type="text"
//         placeholder="Description"
//         value={description}
//         onChange={(e) => setDescription(e.target.value)}
//       />
//       <input
//         type="number"
//         placeholder="Price"
//         value={price}
//         onChange={(e) => setPrice(e.target.value)}
//       />
//       <button onClick={handleAddProduct}>Add Product</button>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import "./AddProduct.css";

export default function AddProduct() {
  const [productname, setProductname] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const navigate = useNavigate();

  const handleAddProduct = async () => {
    try {
      const token = localStorage.getItem("token"); // ✅ get token

      const response = await fetch("https://fsd-py.onrender.com/api/add-product/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`, // ✅ attach token
        },
        body: JSON.stringify({
          productname,   // ✅ must match Django model field
          description,
          price,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        alert("✅ Product added successfully!");
        setProductname("");
        setDescription("");
        setPrice("");
        navigate("/home"); 
      } else {
        const errorMsg =
          typeof data === "object"
            ? Object.values(data).flat().join(", ")
            : "Unknown error";
        alert("❌ Error: " + errorMsg);
      }
    } catch (error) {
      alert("⚠️ Network error: " + error.message);
    }
  };

  return (
    <div className="add-product-container">
      <input
        type="text"
        placeholder="Product Name"
        value={productname}
        onChange={(e) => setProductname(e.target.value)}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button onClick={handleAddProduct}>Add Product</button>
    </div>
  );
}
