import React from 'react'

// const Navbar = () => {
//   return (
//     <div>Navbar</div>
//   )
// }

// export default Navbar

import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={{ padding: "10px", background: "black", color: "white" }}>
      <Link to="/" style={{ marginRight: "15px", color: "white" }}>
        Home
      </Link>

      <Link to="/cart" style={{ marginRight: "15px", color: "white" }}>
        Cart
      </Link>

      <Link to="/login" style={{ color: "white" }}>
        Login
      </Link>
    </div>
  );
}
