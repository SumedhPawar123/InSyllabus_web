import React from 'react'

// const CourseCard = () => {
//   return (
//     <div>CourseCard</div>
//   )
// }

// export default CourseCard

import { Link } from "react-router-dom";

export default function CourseCard({ title, price }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        width: "200px",
      }}
    >
      <h3>{title}</h3>
      <p>Price: ₹{price}</p>

      <Link to="/cart">
        <button>Add to Cart</button>
      </Link>
    </div>
  );
}
