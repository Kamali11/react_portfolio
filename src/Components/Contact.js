import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
  

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ✅ Send Email using mailto:
  const handleFormSubmit = (e) => {
    e.preventDefault();

    const { name, email, message } = formData;
    const subject = `New message from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;

    // Opens email client with your email address prefilled
    window.location.href = `mailto:kamaligopi2997@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
     toast.success("Sended Successfully...");

    // Reset form after sending
    setFormData({ name: "", email: "", message: "" });
  };

  // ✅ Send WhatsApp message
  const sendWhatsApp = () => {
    const { name, email, message } = formData;
    const text = `Hello, I am ${name}.\n${message}`;
    const whatsappUrl = `https://wa.me/919087392781?text=${encodeURIComponent(
      text
    )}`;
    window.open(whatsappUrl, "_blank");
    
  };



  return (
    <section className="mt-5 bg-[#f5f5f5]">
      <div className="p-3">
        <h2 className="text-3xl font-bold text-center mb-2 p-5">
          Get In Touch
        </h2>
        <Toaster position="top-center" reverseOrder={false} />
        <form
          onSubmit={handleFormSubmit}
          className="max-w-lg mx-auto  p-6 space-y-4"
        >
          <div className="form-group">
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="form-group">
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="form-group">
            <textarea
              rows="5"
              id="message"
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              type="button"
              onClick={sendWhatsApp}
              className="bg-green-500 max-sm:p-1 max-sm:text-[10px] hover:bg-green-600 text-white font-medium px-5 py-2 rounded-xl shadow-md transition duration-300"
            >
              Send WhatsApp
            </button>

            <button
              type="submit"
              className="border border-blue-900 max-sm:p-1 max-sm:text-[10px] text-blue-900 hover:bg-blue-900 hover:text-white font-medium px-5 py-2 rounded-xl shadow-md transition duration-300"
            >
              Send Email
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
