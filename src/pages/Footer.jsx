import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="container mx-auto text-center">
        <p>© 2025 EduLearn. All rights reserved.</p>
        <p className="mt-2">
          Follow us on 
          <a href="#" className="text-blue-400 mx-2 hover:underline">Twitter</a> | 
          <a href="#" className="text-blue-400 mx-2 hover:underline">LinkedIn</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
