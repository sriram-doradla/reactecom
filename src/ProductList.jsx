import { useEffect, useState } from "react";
import { getProducts } from "./Gett.jsx";
import { deleteProduct } from "./deleteProduct.jsx";
import { updateProduct } from "./updateProduct.jsx";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({ productname: "", description: "", price: "" });

  // fetch products
  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // delete product
  const handleDelete = async (id) => {
    const success = await deleteProduct(id);
    if (success) fetchProducts(); // refresh
  };

  // edit button clicked
  const handleEdit = (product) => {
    setEditingProduct(product.id);
    setFormData({
      productname: product.productname,
      description: product.description,
      price: product.price,
    });
  };

  // save update
  const handleUpdate = async (id) => {
    const updated = await updateProduct(id, formData);
    if (updated) {
      setEditingProduct(null);
      fetchProducts(); // refresh
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1 style={{ marginBottom: "20px" }}>Product List</h1>

      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        style={{ margin: "0 auto", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) =>
            editingProduct === product.id ? (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>
                  <input
                    type="text"
                    value={formData.productname}
                    onChange={(e) => setFormData({ ...formData, productname: e.target.value })}
                  />
                </td>
                <td>
                  <input
                    type="text"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                </td>
                <td>
                  <button onClick={() => handleUpdate(product.id)}>Save</button>
                  <button onClick={() => setEditingProduct(null)}>Cancel</button>
                </td>
              </tr>
            ) : (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.productname}</td>
                <td>{product.description}</td>
                <td>{product.price}</td>
                <td>
                  <button onClick={() => handleEdit(product)}>Edit</button>
                  <button onClick={() => handleDelete(product.id)}>Delete</button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}


// import { useEffect, useState, useContext } from "react";
// import { getProducts } from "./Gett.jsx";
// import { deleteProduct } from "./deleteProduct.jsx";
// import { updateProduct } from "./updateProduct.jsx";
// import { CartContext } from "./CartContext.jsx";

// export default function ProductList() {
//   const [products, setProducts] = useState([]);
//   const [editingProduct, setEditingProduct] = useState(null);
//   const [formData, setFormData] = useState({ productname: "", description: "", price: "" });
//   const [quantities, setQuantities] = useState({}); // product-wise qty

//   const { cart, addToCart } = useContext(CartContext);

//   // fetch products
//   const fetchProducts = async () => {
//     const data = await getProducts();
//     setProducts(data);
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // delete product
//   const handleDelete = async (id) => {
//     const success = await deleteProduct(id);
//     if (success) fetchProducts();
//   };

//   // edit product
//   const handleEdit = (product) => {
//     setEditingProduct(product.id);
//     setFormData({
//       productname: product.productname,
//       description: product.description,
//       price: product.price,
//     });
//   };

//   const handleUpdate = async (id) => {
//     const updated = await updateProduct(id, formData);
//     if (updated) {
//       setEditingProduct(null);
//       fetchProducts();
//     }
//   };

//   // add to cart
//   const handleAddToCart = (product) => {
//     const qty = quantities[product.id] || 1;
//     addToCart(product, qty);
//     setQuantities({ ...quantities, [product.id]: 1 }); // reset qty
//   };

//   return (
//     <div style={{ padding: "20px", textAlign: "center" }}>
//       <h1 style={{ marginBottom: "20px" }}>Product List</h1>

//       {/* CART PREVIEW */}
//       <div style={{ marginBottom: "20px" }}>
//         <h2>🛒 Cart ({cart.length} items)</h2>
//       </div>

//       <table border="1" cellPadding="10" cellSpacing="0" style={{ margin: "0 auto" }}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Description</th>
//             <th>Price</th>
//             <th>Quantity</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {products.map((product) =>
//             editingProduct === product.id ? (
//               <tr key={product.id}>
//                 <td>{product.id}</td>
//                 <td>
//                   <input
//                     type="text"
//                     value={formData.productname}
//                     onChange={(e) => setFormData({ ...formData, productname: e.target.value })}
//                   />
//                 </td>
//                 <td>
//                   <input
//                     type="text"
//                     value={formData.description}
//                     onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                   />
//                 </td>
//                 <td>
//                   <input
//                     type="number"
//                     value={formData.price}
//                     onChange={(e) => setFormData({ ...formData, price: e.target.value })}
//                   />
//                 </td>
//                 <td>—</td>
//                 <td>
//                   <button onClick={() => handleUpdate(product.id)}>Save</button>
//                   <button onClick={() => setEditingProduct(null)}>Cancel</button>
//                 </td>
//               </tr>
//             ) : (
//               <tr key={product.id}>
//                 <td>{product.id}</td>
//                 <td>{product.productname}</td>
//                 <td>{product.description}</td>
//                 <td>${product.price}</td>
//                 <td>
//                   <input
//                     type="number"
//                     min="1"
//                     value={quantities[product.id] || 1}
//                     onChange={(e) =>
//                       setQuantities({ ...quantities, [product.id]: parseInt(e.target.value) })
//                     }
//                     style={{ width: "60px" }}
//                   />
//                 </td>
//                 <td>
//                   <button onClick={() => handleEdit(product)}>Edit</button>
//                   <button onClick={() => handleDelete(product.id)}>Delete</button>
//                   <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
//                 </td>
//               </tr>
//             )
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }
