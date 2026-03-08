import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      {/* Page Title */}
      <h1 className="text-4xl font-bold text-burgundy mb-6">Contact Me</h1>

      {/* Contact Information */}
      <div className="text-center mb-8">
        <p className="text-lg text-gray-700 mb-2">
          <span className="font-semibold">Email:</span> sfalabba@purdue.edu
        </p>
        <p className="text-lg text-gray-700 mb-2">
          <span className="font-semibold">Phone:</span> (317) 000-7890
        </p>
        <p className="text-lg text-gray-700">
          <span className="font-semibold">Location:</span> Indianapolis, IN
        </p>
      </div>

      {/* Contact Form */}
      <form className="w-full max-w-md bg-white shadow-md rounded-lg p-6">
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="name">
            Name
          </label>
          <input
            type="text"
            id="name"
            className="w-full border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Your Name"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="w-full border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Your Email"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            className="w-full border rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows="4"
            placeholder="Your Message"
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default Contact;
