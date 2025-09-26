import { useContext, useState, useEffect } from "react";
import { AuthContext } from "./services/context/AuthContext";
import axios from "axios";

export default function Home() {
    const { user, loggedIn, setUser, setLoggedIn, handleLogin, logout, token } = useContext(AuthContext);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    // ✅ Login handler
    const handleLoginClick = async () => {
        try {
            let response = await axios.post(
                "http://localhost:8000/api/token/",
                { username, password },
                { headers: { "Content-Type": "application/json" } }
            );

            if (response.status === 200) {
                const token = response.data.token;
                console.log("Token:", token); // 👈 print token in console
                handleLogin(username, token); // 👈 context login
                setUser(username);            // keep your old code
                setLoggedIn(true);            // keep your old code
                alert("Login successful");
            } else {
                alert("Login failed");
            }
        } catch (err) {
            console.error("Login failed:", err.response?.data || err.message);
            alert("Login failed");
        }
    };

    // ✅ Logout handler
    const handleLogoutClick = () => {
        logout();           // context logout clears storage
        setUser(null);      // keep your old code
        setLoggedIn(false); // keep your old code
        alert("Logged out");
    };

    return (
        <>
            <h1>Home Page</h1>
            <h1>{user}</h1>
            <h1>{loggedIn.toString()}</h1>

            <input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <input
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleLoginClick}>Login</button>
            <button onClick={handleLogoutClick}>Logout</button>

            {loggedIn && (
                <>
                    <h2>Welcome, {user}</h2>
                    <Products token={token} />
                </>
            )}
        </>
    );
}

// ✅ Products component (protected API call)
function Products({ token }) {
    const [products, setProducts] = useState([]);

    const getProducts = async () => {
        try {
            let response = await axios.get("http://localhost:8000/api/products/", {
                headers: { Authorization: `Token ${token}` },
            });

            if (response.status === 200) {
                setProducts(response.data);
            } else {
                alert("Failed to fetch products");
                console.log(response);
            }
        } catch (err) {
            console.error("Error fetching products:", err.response?.data || err.message);
        }
    };

    useEffect(() => {
        if (token) {
            getProducts();
        }
    }, [token]);

    return (
        <>
            <h2>Products</h2>
            <ul>
                {products.length > 0 ? (
                    products.map((product) => (
                        <li key={product.id}>
                            <strong>{product.productname}</strong> - ${product.price}
                            <br />
                            {product.description}
                        </li>
                    ))
                ) : (
                    <p>No products found</p>
                )}
            </ul>
        </>
    );
}
