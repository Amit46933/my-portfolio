import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = ({ data }) => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Empty validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill all fields ❌");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Invalid email ❌");
      return;
    }
    console.log("Message sent:", formData);
    toast.success("Message sent successfully 🚀");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };
  return (
    <section className="contact-section" id="contact">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="contact-container">
        <div className="contact-info">
          <h2>Contact Me</h2>
          <p>Let’s build something amazing together 🚀</p>
          <div className="info-box">
            <p>📍 {data.address}</p>
            <p>📞 {data.phone}</p>
            <p>📧 {data.email}</p>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            name="email"
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            name="subject"
            type="text"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
          />
          <button type="submit">Send Message</button>
        </form>

      </div>
    </section>
  );
};
export default Contact;