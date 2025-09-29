// import { createContext, useState } from "react";
// export const AuthContext = createContext(null);

// export default function AuthContextProvider({ children }) {
//     const [user, setUser] = useState(null);
//     const [loggedIn, setLoggedIn] = useState(false);
//     const [token, setToken] = useState(null);

//     function handleLogin(user,token){
//         setUser(user);
//         setToken(token);
//         setLoggedIn(true);
//         localStorage.setItem("token",token);
//         localStorage.setItem("user", JSON.stringify(user));
//     }

//     const logout = () =>{
//         setUser(null);
//         setToken(null);
//         setLoggedIn(false);
//         localStorage.removeItem("user");
//         localStorage.removeItem("token");
//     };

//     function getLoggedInuser(){
//         const storedUser = localStorage.getItem("user");
//         const storedToken = localStorage.getItem("token");
//         return{
//             token: token,
//             user: storedUser ? JSON.parse(storedUser) : null
//         }
//     }

//   return <AuthContext.Provider value={{user,loggedIn,setUser,setLoggedIn}}>
//         {children}
//     </AuthContext.Provider>;
// }

// // import { createContext, useState } from "react";

// // export const AuthContext = createContext(null);

// // export default function AuthContextProvider({ children }) {
// //     const [user, setUser] = useState(null);
// //     const [loggedIn, setLoggedIn] = useState(false);
// //     const [token, setToken] = useState(null);

// //     // merged handleLogin (friend’s) + keep your setUser/setLoggedIn compatibility
// //     function handleLogin(user, token) {
// //         setUser(user);
// //         setToken(token);
// //         setLoggedIn(true);
// //         localStorage.setItem("token", token);
// //         localStorage.setItem("user", JSON.stringify(user));
// //     }

// //     // logout clears everything
// //     const logout = () => {
// //         setUser(null);
// //         setToken(null);
// //         setLoggedIn(false);
// //         localStorage.removeItem("token");
// //         localStorage.removeItem("user");
// //     };

// //     // retrieve logged-in user & token
// //     function getLoggedInUser() {
// //         const storedToken = localStorage.getItem("token");
// //         const storedUser = localStorage.getItem("user");
// //         return {
// //             token: storedToken,
// //             user: storedUser ? JSON.parse(storedUser) : null,
// //         };
// //     }

// //     return (
// //         <AuthContext.Provider
// //             value={{ user, loggedIn, setUser, setLoggedIn, handleLogin, token, logout, getLoggedInUser }}
// //         >
// //             {children}
// //         </AuthContext.Provider>
// //     );
// // }


import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export default function AuthContextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [token, setToken] = useState(null);

  function handleLogin(user, token) {
    setUser(user);
    setToken(token);
    setLoggedIn(true);
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  }

  function logout() {
    setUser(null);
    setToken(null);
    setLoggedIn(false);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }

  function getLoggedInUser() {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    return {
      token: storedToken,
      user: storedUser ? JSON.parse(storedUser) : null,
    };
  }

  return (
    <AuthContext.Provider
      value={{ user, loggedIn, token, handleLogin, logout, getLoggedInUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
