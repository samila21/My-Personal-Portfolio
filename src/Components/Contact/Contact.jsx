import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [result, setResult] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    setIsSuccess(false);

    const formData = new FormData(event.target);
    formData.append("access_key", "6a9383f4-3a6c-488c-8aef-e3c2ce138662");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully!");
        setIsSuccess(true);
        event.target.reset();
      } else {
        setResult(data.message || "An error occurred. Please try again.");
        setIsSuccess(false);
      }
    } catch (error) {
      setResult("Network error. Please try again later.");
      setIsSuccess(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container contact__container">
        <h2 className="section-title">Contact Me</h2>

        <form className="contact__form" onSubmit={onSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit" className="btn">Send Message</button>

          {result && (
            <p className={isSuccess ? "success-msg" : "error-msg"}>
              {result}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
