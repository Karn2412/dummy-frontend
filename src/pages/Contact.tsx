import Navbar from "../components/Navbar";
import { useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await api.post("/contact", form);
      toast.success("Message sent successfully");
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch {
      toast.error("Failed to send message");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 py-20 px-4">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
          <p className="text-gray-500">
            Any question or remarks? Just write us a message!
          </p>
        </div>

        {/* Main Card */}
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2">
          
          {/* LEFT */}
          <div
            className="relative bg-cover bg-center text-white p-10 flex flex-col justify-between"
            style={{ backgroundImage: "url('https://gracegoldstudio.com.au/wp-content/uploads/2021/05/Depositphotos_14839545_s-2019.jpg')" }}
          >
            <div className="absolute inset-0 bg-black/70" />

            <div className="relative z-10">
              <h2 className="text-2xl font-semibold mb-2">
                Contact Information
              </h2>
              <p className="text-sm text-gray-300 mb-8">
                Say something to start a live chat!
              </p>

              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">📞 +1012 3456 789</div>
                <div className="flex items-center gap-3">✉️ demo@gmail.com</div>
                <div className="flex items-start gap-3">
                  📍 132 Lorem Street Lorem,
                  <br />
                  Lorem 02156 Qatar
                </div>
              </div>
            </div>

            <div className="relative z-10 flex gap-4">
              <img src="https://static.vecteezy.com/system/resources/previews/018/930/698/non_2x/facebook-logo-facebook-icon-transparent-free-png.png" className="h-5" />
              <img src="https://images.freeimages.com/image/large-previews/f35/x-twitter-logo-on-black-circle-5694247.png?h=350" className="h-5" />
              <img src="https://img.freepik.com/premium-vector/instagram-vector-logo-icon-social-media-logotype_901408-392.jpg?semt=ais_hybrid&w=740&q=80" className="h-5" />
              <img src="https://img.freepik.com/premium-vector/whatsapp-vector-logo-icon-logotype-vector-social-media_901408-406.jpg?semt=ais_hybrid&w=740&q=80" className="h-5" />
            </div>
          </div>

          {/* RIGHT */}
          <div className="p-10">
            <h2 className="text-xl font-semibold mb-2">Lorem Ipsum</h2>
            <p className="text-sm text-gray-500 mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              sed do eiusmod tempor incididunt.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <input name="firstName" className="auth-input" placeholder="First Name" onChange={handleChange} />
                <input name="lastName" className="auth-input" placeholder="Last Name" onChange={handleChange} />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <input name="email" className="auth-input" placeholder="Email" onChange={handleChange} />
                <input name="phone" className="auth-input" placeholder="Phone Number" onChange={handleChange} />
              </div>

              <textarea
                name="message"
                className="auth-input h-32 resize-none"
                placeholder="Message"
                onChange={handleChange}
              />

              <div className="text-center">
                <button onClick={() => navigate("/")} className="bg-yellow-400 px-10 py-3 rounded-full font-medium hover:bg-yellow-500">
                  Send Message
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </>
  );
};

export default Contact;
