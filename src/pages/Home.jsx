import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="text-center py-20 bg-gradient-to-b from-blue-100 to-white">
      <h2 className="text-4xl font-bold mb-4">Welcome to EduLearn</h2>
      <p className="text-gray-600 mb-8">Your online learning platform for success</p>
      <Link
        to="/courses"
        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
      >
        Browse Courses
      </Link>
    </div>
  );
};

export default Home;
