// import { Routes, Route } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import LoginPage from "./Login.jsx";
// import RegisterPage from "./RegisterPage.jsx";
// import Navigation from "./nav.jsx";
// import AddProduct from "./AddProdu.jsx";   // ✅ check filename
// import ProductList from "./ProductList.jsx";
// import Sidebar from "./Sidebar.jsx";       // ✅ new Sidebar
// import Footer from "./Footer.jsx";
// import AddUser from "./AddUser.jsx";
// import { Container, Row, Col } from "react-bootstrap";

// function HomePage() {
//   return (
//     <Container fluid className="d-flex flex-column min-vh-100">
//       <Row className="flex-grow-1">
//         {/* Sidebar */}
//         <Col md={2} className="p-0">
//           <Sidebar />
//         </Col>

//         {/* Main content */}
//         <Col md={10} className="p-3 d-flex flex-column">
//           {/* Top Navigation */}
//           <Navigation />

//           {/* Centered welcome message */}
//           <div className="flex-grow-1 d-flex justify-content-center align-items-center">
//             <h1 style={{ fontWeight: "bold", color: "#333" }}>
//               👋 Welcome to Admin Home Page
//             </h1>
//           </div>
//         </Col>
//       </Row>

//       {/* Footer (sticks to bottom) */}
//       <Row>
//         <Col className="p-0">
//           <Footer />
//         </Col>
//       </Row>
//     </Container>
//   );
// }

// function Navigator() {
//   return (
//     <Routes>
//       <Route path="/" element={<LoginPage />} />
//       <Route path="/register" element={<RegisterPage />} />
//       <Route path="/home" element={<HomePage />} />
//       <Route path="/prodlis" element={<ProductList />} />
//       <Route path="/addprod" element={<AddProduct />} />
//       <Route path="/add-user" element={<AddUser />} />
//     </Routes>
//   );
// }

// export function Ecommerce() {
//   return <Navigator />;
// }


// // import { Routes, Route } from "react-router-dom";
// // import "bootstrap/dist/css/bootstrap.min.css";
// // import LoginPage from "./Login.jsx";
// // import RegisterPage from "./RegisterPage.jsx";
// // import Navigation from "./nav.jsx";
// // import AddProduct from "./AddProdu.jsx";   // ✅ check filename spelling
// // import ProductList from "./ProductList.jsx";
// // import Sidebar from "./Sidebar.jsx";
// // import Footer from "./Footer.jsx";
// // import AddUser from "./AddUser.jsx";
// // import { Container, Row, Col } from "react-bootstrap";

// // // ✅ Import CartProvider (context wrapper)
// // import { CartProvider } from "./CartContext.jsx";
// // import Cart from "./Cart.jsx"; // ✅ make sure this file exists

// // function HomePage() {
// //   return (
// //     <Container fluid className="d-flex flex-column min-vh-100">
// //       <Row className="flex-grow-1">
// //         {/* Sidebar */}
// //         <Col md={2} className="p-0">
// //           <Sidebar />
// //         </Col>

// //         {/* Main content */}
// //         <Col md={10} className="p-3 d-flex flex-column">
// //           {/* Top Navigation */}
// //           <Navigation />

// //           {/* Centered welcome message */}
// //           <div className="flex-grow-1 d-flex justify-content-center align-items-center">
// //             <h1 style={{ fontWeight: "bold", color: "#333" }}>
// //               👋 Welcome to Admin Home Page
// //             </h1>
// //           </div>
// //         </Col>
// //       </Row>

// //       {/* Footer (sticks to bottom) */}
// //       <Row>
// //         <Col className="p-0">
// //           <Footer />
// //         </Col>
// //       </Row>
// //     </Container>
// //   );
// // }

// // function Navigator() {
// //   return (
// //     <Routes>
// //       <Route path="/" element={<LoginPage />} />
// //       <Route path="/register" element={<RegisterPage />} />
// //       <Route path="/home" element={<HomePage />} />
// //       <Route path="/prodlis" element={<ProductList />} />
// //       <Route path="/addprod" element={<AddProduct />} />
// //       <Route path="/add-user" element={<AddUser />} />
// //       <Route path="/cart" element={<Cart />} />  {/* ✅ Added cart route */}
// //     </Routes>
// //   );
// // }

// // export function Ecommerce() {
// //   return (
// //     // ✅ Wrap everything with CartProvider
// //     <CartProvider>
// //       <Navigator />
// //     </CartProvider>
// //   );
// // }


import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import LoginPage from "./Login.jsx";
import RegisterPage from "./RegisterPage.jsx";
import Navigation from "./nav.jsx";
import AddProduct from "./AddProdu.jsx";   
import ProductList from "./ProductList.jsx";
import Sidebar from "./Sidebar.jsx";       
import Footer from "./Footer.jsx";
import AddUser from "./AddUser.jsx";
import { Container, Row, Col } from "react-bootstrap";

function HomePage() {
  return (
    <Container fluid className="d-flex flex-column min-vh-100">
      <Row className="flex-grow-1">
        <Col md={2} className="p-0">
          <Sidebar />
        </Col>
        <Col md={10} className="p-3 d-flex flex-column">
          <Navigation />
          <div className="flex-grow-1 d-flex justify-content-center align-items-center">
            <h1 style={{ fontWeight: "bold", color: "#333" }}>
              👋 Welcome to Admin Home Page
            </h1>
          </div>
        </Col>
      </Row>
      <Row>
        <Col className="p-0">
          <Footer />
        </Col>
      </Row>
    </Container>
  );
}

function Navigator() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/prodlis" element={<ProductList />} />
      <Route path="/addprod" element={<AddProduct />} />
      <Route path="/add-user" element={<AddUser />} />
    </Routes>
  );
}

export function Ecommerce() {
  return <Navigator />;
}
