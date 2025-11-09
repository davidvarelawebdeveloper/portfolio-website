"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", linkedin: "", description: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === "name") {
      if (!/^[A-Za-z ]{2,}$/.test(value)) {
        setError("Name must contain only letters and be at least 2 characters long.");
      } else {
        setError("");
      }
    }

    if (name === "description") {
      if (value.length < 15) {
        setError("Description must be at least 15 characters long.");
      } else {
        setError("");
      }
    }

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
  
    if (!form.email.trim()) {
      setError("Email is required.");
      setLoading(false);
      return;
    }
  
    if (!/^[A-Za-z ]{2,}$/.test(form.name)) {
      setError("Name must contain only letters and be at least 2 characters long.");
      setLoading(false);
      return;
    }
  
    if (form.description.length < 15) {
      setError("Description must be at least 15 characters long.");
      setLoading(false);
      return;
    }
  
    try {
      const response = await fetch("https://formspree.io/f/mdkeoard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          linkedin: form.linkedin,
          description: form.description,
        }),
      });
  
      if (response.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Error in handleSubmit", err);
      setError("Failed to send message. Please check your connection.");
    }
  
    setLoading(false);
  };  

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white pb-20 px-4 sm:px-6 md:px-8 lg:px-12">
      <section className="w-full max-w-4xl text-center pt-30 pb-10 px-6" aria-labelledby="contact-heading">
      <motion.h1
        id="contact-heading"
        className="text-4xl font-bold tracking-wide text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Contact Me 📩
      </motion.h1>
        <motion.p
          className="mt-4 text-lg text-gray-300"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Feel free to reach out via LinkedIn or drop me a message below!
        </motion.p>
      </section>

      <section className="w-full max-w-2xl bg-gray-800 p-6 rounded-lg shadow-lg">
        {submitted ? (
          <p className="text-green-400 text-center font-semibold" role="status" aria-live="polite">Thank you! I&apos;ll get back to you soon.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name (Required)"
              required
              className="w-full p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
              aria-label="Enter your full name, required"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email (Required)"
              required
              className="w-full p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
              aria-label="Enter your email address, required"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number (Optional)"
              className="w-full p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
              aria-label="Enter your phone number, optional"
            />
            <input
              type="url"
              name="linkedin"
              placeholder="LinkedIn Profile (Optional)"
              className="w-full p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
              aria-label="Enter your LinkedIn profile URL, optional"
            />
            <textarea
              name="description"
              placeholder="Tell me more about your inquiry... (Required, min 15 characters)"
              required
              rows={4}
              className="w-full p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
              aria-label="Describe your inquiry in at least 15 characters, required"
            ></textarea>

            {error && <p className="text-red-400 text-sm" role="alert">{error}</p>}

            <button
              type="submit"
              className="w-full p-2 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg shadow-md transition"
              disabled={loading}
              aria-label="Send your message"
              aria-busy={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
