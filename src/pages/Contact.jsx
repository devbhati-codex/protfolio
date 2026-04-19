import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent!");
  };

  return (
    <div className="contact-page">

      <div className="contact-box">

        <h1>Contact Me</h1>

        <form onSubmit={handleSubmit}>

          <input name="name" placeholder="Your Name" onChange={handleChange} />
          <input name="email" placeholder="Your Email" onChange={handleChange} />
          <input name="phone" placeholder="Phone Number" onChange={handleChange} />

          <textarea name="message" placeholder="Your Message" onChange={handleChange}></textarea>

          <button type="submit">Send</button>

        </form>

        <a
          href="https://instagram.com/your_username"
          target="_blank"
          rel="noreferrer"
          className="insta-btn"
        >
           Follow me on Instagram
        </a>

      </div>

    </div>
  );
}

export default Contact; 