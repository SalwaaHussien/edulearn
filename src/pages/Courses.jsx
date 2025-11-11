import React from "react";
import CourseCard from "../components/CourseCard";

// بيانات تجريبية للكورسات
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

const Courses = () => {
  return (
    <div className="container mx-auto py-12">
      <h2 className="text-3xl font-bold mb-8 text-center">Our Courses</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {coursesData.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default Courses;
