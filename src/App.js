import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Navigation */}
        <nav className="p-4 bg-blue-100">
          <Link to="/" className="mr-4 font-bold">Home</Link>
          <Link to="/courses" className="mr-4 font-bold">Courses</Link>
          <Link to="/about" className="mr-4 font-bold">About</Link>
          <Link to="/contact" className="font-bold">Contact</Link>
        </nav>

        {/* Page content */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
