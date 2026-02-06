import React from 'react'

// const Home = () => {
//   return (
//     <div>Home</div>
//   )
// }

// export default Home

import Navbar from "../components/Navbar";
import CourseCard from "../components/CourseCard";

export default function Home() {
  return (
    <div>
      <Navbar />

      <h1>Welcome to LMS Platform</h1>

      <div style={{ display: "flex", gap: "20px" }}>
        <CourseCard title="Physics Course" price="999" />
        <CourseCard title="Maths Course" price="799" />
      </div>
    </div>
  );
}
