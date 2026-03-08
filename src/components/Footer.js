import React from "react";

const Footer = () => {
  return (
    <footer className="bg-burgundy text-white text-center py-4">
      <p className="text-sm">
        © 2024 Stefany's Cooking Blog. All Rights Reserved.
      </p>
      <p className="text-sm">
        <a
          href="/contact"
          className="text-blue-400 hover:underline"
        >
          Contact Us
        </a>
      </p>
    </footer>
  );
};

export default Footer;
