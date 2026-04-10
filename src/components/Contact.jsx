import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "Ashutosh",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
    alert("⚠️ Please fill out all fields before submitting.");}
    
    console.log("Form submitted:", formData);
    alert("Thank you for reaching out! ");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-10">
      {/* Heading */}
      <h1 className="text-5xl md:text-7xl font-extrabold text-cyan-500 mb-10 tracking-wide drop-shadow-lg">
        CONTACT ME
      </h1>

      {/* Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-md border border-cyan-500/40"
      >
        {/* Name Field */}
        <label className="block mb-2 font-semibold text-black">Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-3 mb-5 border border-cyan-500/40 rounded-lg bg-amber-50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
          required
        />

        {/* Email Field */}
        <label className="block mb-2 font-semibold text-black">Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 mb-5 border border-cyan-500/40 rounded-lg bg-amber-50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
          required
        />

        {/* Subject Field */}
        <label className="block mb-2 font-semibold text-black">Subject</label>
        <input
          type="subject"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full p-3 mb-5 border border-cyan-500/40 rounded-lg bg-amber-50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
          required
        />

        {/* Message Field */}
        <label className="block mb-2 font-semibold text-black">Message</label>
        <textarea
          name="message"
          placeholder="Type your message..."
          value={formData.message}
          onChange={handleChange}
          className="w-full p-3 mb-6 border border-cyan-500/40 rounded-lg bg-amber-50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
          rows="4"
          required
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-cyan-500 text-gray-900 font-semibold py-3 rounded-lg shadow-lg hover:bg-cyan-400 hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
        >
          Send Message ✉️
        </button>
      </form>

      {/* Small footer text */}
      <p className="text-gray-400 text-sm mt-6">
        I’ll get back to you as soon as possible 
      </p>
    </div>
    
  )
}

export default Contact
