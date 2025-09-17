import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-6 mt-10">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-lg font-semibold">Your Full Name</p>
        <p className="text-sm">Role: Full Stack Developer</p>
        <p className="text-xs mt-2">
          &copy; {new Date(18.09.25).getFullYear(2025)} All Rights Reserved - Name Regina,
          Full Stack Developer
        </p>
      </div>
    </footer>
  );
};

export default Footer;