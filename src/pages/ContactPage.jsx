import React, { useState } from "react";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });

    setTimeout(() => setSubmitted(false), 5000);  
  };

  return (
    <div
      className={`${
        darkMode
          ? "bg-gradient-to-b from-slate-900 to-slate-950 text-white"
          : "bg-gray-100 text-gray-900"
      } min-h-screen transition-colors duration-500`}
    >
       
      <div className="max-w-7xl mx-auto px-4 py-6 flex justify-end">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-4 py-2 rounded-full font-semibold transition shadow ${
            darkMode
              ? "bg-white/10 hover:bg-white/20"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

       
      <section
        className={`${
          darkMode ? "bg-indigo-600/20" : "bg-indigo-100/20"
        } backdrop-blur-xl py-20`}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-cyan-400">
            Contact Us
          </h1>
          <p
            className={`${
              darkMode ? "text-slate-300" : "text-gray-700"
            } text-lg md:text-xl max-w-2xl mx-auto`}
          >
            Have questions or need assistance? Reach out to the Shopverse team
            and we'll get back to you as soon as possible.
          </p>
        </div>
      </section>

       
      <section className="max-w-7xl mx-auto px-4 py-16 grid sm:grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Email", value: "support@shopverse.com", icon: "📧" },
          { title: "Phone", value: "+91 98765 43210", icon: "📞" },
          {
            title: "Address",
            value: "123 Shopverse Street, Bengaluru, India",
            icon: "📍",
          },
        ].map((info, idx) => (
          <div
            key={idx}
            className={`${
              darkMode
                ? "bg-white/10 hover:bg-indigo-600/20"
                : "bg-white/50 hover:bg-indigo-200"
            } rounded-2xl p-6 text-center transition shadow-lg`}
          >
            <h3 className="text-xl font-semibold mb-2">{info.title}</h3>
            <p className={`${darkMode ? "text-slate-300" : "text-gray-800"}`}>
              {info.icon} {info.value}
            </p>
          </div>
        ))}
      </section>

       
      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
        
        <div
          className={`${
            darkMode ? "bg-white/5 backdrop-blur-xl" : "bg-white/90"
          } p-8 rounded-2xl shadow-2xl transition`}
        >
          <h2 className="text-3xl font-bold mb-6 text-cyan-400">
            Send us a Message
          </h2>

          {submitted && (
            <div className="mb-4 p-3 bg-green-600/30 text-green-200 rounded shadow-lg transition">
              Your message has been sent successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {["name", "email", "subject"].map((field) => (
              <div className="flex flex-col" key={field}>
                <label className="mb-1 font-medium capitalize">{field}</label>
                <input
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder={`Your ${field}`}
                  required
                  className={`${
                    darkMode
                      ? "bg-white/5 border border-white/10 text-white"
                      : "bg-gray-200 border-gray-300 text-gray-900"
                  } px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition`}
                />
              </div>
            ))}

            <div className="flex flex-col">
              <label className="mb-1 font-medium">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Your message..."
                required
                className={`${
                  darkMode
                    ? "bg-white/5 border border-white/10 text-white"
                    : "bg-gray-200 border-gray-300 text-gray-900"
                } px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none transition`}
              />
            </div>

            <button
              type="submit"
              className="bg-cyan-400 hover:bg-cyan-500 text-white px-8 py-3 rounded-full font-semibold transition w-full shadow-lg hover:shadow-cyan-500/50"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Map Section */}
        <div className="h-96 rounded-2xl overflow-hidden shadow-2xl transition">
          <iframe
            title="Shopverse Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.2583274288166!2d77.59456241530697!3d12.97159859085978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670e0c6d9c1%3A0xd1f63607d86aa0!2sBengaluru!5e0!3m2!1sen!2sin!4v1692459123456!5m2!1sen!2sin"
            className="w-full h-full border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

      
      <section
        className={`${
          darkMode ? "bg-indigo-600/20" : "bg-indigo-100/30"
        } backdrop-blur-xl py-16 px-4 text-center transition`}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-cyan-400">
            Need Immediate Assistance?
          </h2>
          <p
            className={`${
              darkMode ? "text-slate-200" : "text-gray-700"
            } mb-8 max-w-2xl mx-auto`}
          >
            Call us directly at{" "}
            <span className="font-semibold text-white">
              {darkMode ? "+91 98765 43210" : "+91 98765 43210"}
            </span>{" "}
            for urgent inquiries.
          </p>
          <a
            href="tel:+919876543210"
            className={`px-8 py-3 rounded-full font-semibold transition shadow-lg ${
              darkMode
                ? "bg-cyan-400 hover:bg-cyan-500 text-white hover:shadow-cyan-500/50"
                : "bg-indigo-500 hover:bg-indigo-600 text-white hover:shadow-indigo-400/50"
            }`}
          >
            Call Now
          </a>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
