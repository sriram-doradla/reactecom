// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import { Ecommerce } from "./App";
// import AuthContextProvider from "./services/context/AuthContext"
// import { Button } from "react-bootstrap";
// import Home from "./Home";

// createRoot(document.getElementById("root")).render(
//     <BrowserRouter>
//       <AuthContextProvider>
//         {/* <Button>BootStrap Button</Button> */}
//         {/* <Home></Home> */}
//         <Ecommerce />
//       </AuthContextProvider>
//       {/* <Ecommerce /> */}
//     </BrowserRouter>
// );

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Ecommerce } from "./App";
import AuthContextProvider from "./services/context/AuthContext";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthContextProvider>
      <Ecommerce />
    </AuthContextProvider>
  </BrowserRouter>
);
