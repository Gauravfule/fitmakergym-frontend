// src/components/user/ContactUs.tsx
import { useState } from "react";
import axios from "axios";

const Contactus = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8081/api/contact", {
        name,
        email,
        subject,
        message,
      });

      alert("Message sent successfully!");

      // Clear form
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");

    } catch (error) {
      alert("Failed to send message");
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-black via-[#140909] to-black py-24">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(220,38,38,0.25),transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">
            Contact <span className="text-red-500">Us</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Have questions or need help? Reach out to our team and we’ll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

          <div className="space-y-8">
            {[
              { icon: "📍", title: "Our Location", text: "Near Bus Stop, shivaji nagar, Chandur Bazar, Amravati" },
              { icon: "📞", title: "Phone Number", text: "+91 9834501373" },
              { icon: "✉️", title: "Email Address", text: "fitmaker@gymfitness.com" },
              { icon: "⏰", title: "Working Hours", text: "Mon - Sat : 6:00 AM – 10:00 PM" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-5 bg-[#141414] p-6 rounded-xl shadow-lg hover:shadow-red-500/10 transition"
              >
                <div className="text-3xl text-white">{item.icon}</div>
                <div>
                  <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                  <p className="text-gray-400 mt-1">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FORM */}
          <div className="bg-gradient-to-br from-[#7a0202] to-[#4a0000] rounded-2xl p-10 shadow-2xl">

            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Send Us a Message
            </h3>

            <form className="space-y-6" onSubmit={handleSubmit}>

              <div>
                <label className="text-white text-sm">Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full bg-transparent border border-white/60 rounded-lg py-3 px-4 text-white placeholder-gray-300 focus:outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="text-white text-sm">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full bg-transparent border border-white/60 rounded-lg py-3 px-4 text-white placeholder-gray-300 focus:outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="text-white text-sm">Subject</label>
                <input
                  type="text"
                  placeholder="Subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-2 w-full bg-transparent border border-white/60 rounded-lg py-3 px-4 text-white placeholder-gray-300 focus:outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="text-white text-sm">Message</label>
                <textarea
                  rows={4}
                  placeholder="Write your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full bg-transparent border border-white/60 rounded-lg py-3 px-4 text-white placeholder-gray-300 focus:outline-none focus:border-red-500 resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition"
              >
                Send Message
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactus;