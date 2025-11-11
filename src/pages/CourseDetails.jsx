import React from "react";
import { useParams, Link } from "react-router-dom";

// نفس بيانات الكورسات من Courses.jsx
const coursesData = [
  {
    id: 1,
    title: "React for Beginners",
    description: "Learn the basics of React and build dynamic web apps.",
    image: "https://source.unsplash.com/400x200/?coding,react",
  },
  {
    id: 2,
    title: "JavaScript Essentials",
    description: "Master JavaScript fundamentals for frontend development.",
    image: "https://source.unsplash.com/400x200/?javascript",
  },
  {
    id: 3,
    title: "CSS Advanced Techniques",
    description: "Make beautiful websites with advanced CSS.",
    image: "https://source.unsplash.com/400x200/?css,design",
  },
];

const CourseDetails = () => {
  const { id } = useParams();
  const course = coursesData.find((c) => c.id === parseInt(id));

  if (!course) return <div className="text-center py-20">Course not found</div>;

  return (
    <div className="container mx-auto py-12">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-64 object-cover rounded mb-6"
      />
      <h2 className="text-3xl font-bold mb-4">{course.title}</h2>
      <p className="text-gray-700 mb-6">{course.description}</p>
      <Link
        to="/courses"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Back to Courses
      </Link>
    </div>
  );
};

export default CourseDetails;
