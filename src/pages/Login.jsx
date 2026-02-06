// import React, { useState } from 'react'
// import { useNavigation } from 'react-router-dom';
// import signinWithEmailAndPassword from "firebase/auth"

// const Login = () => {

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigation();

//   const loginUser = async (e) => {
//     e.preventDefault();

//     try {
//       await signinWithEmailAndPassword(auth, email, password);

//       // Demo Role Assignment
//       const userData = {
//         email,
//         role: "student" // Change role manually for testing
//       };

//       localStorage.setItem("user", JSON.stringify(userData));

//       navigate("/student");

//     } catch (error) {
//         alert("login failed")
//     }
//   }
//   return (
//     <div>Login</div>
//   )
// }

// export default Login

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);

      // Demo Role Assignment
      const userData = {
        email,
        role: "student", // change role manually for testing
      };

      localStorage.setItem("user", JSON.stringify(userData));

      navigate("/student");
    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <div>
      <h2>Login Page</h2>

      <form onSubmit={loginUser}>
        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
