import React, { useState } from "react";
import Coimbatore from "../../assets/images/Coimbatore.png";
import Chennai from "../../assets/images/Chennai.png";
import Kochi from "../../assets/images/Kochi.png";
import Mumbai from "../../assets/images/Mumbai.png";
import Hyderabad from "../../assets/images/Hyderabad.png";
import Goa from "../../assets/images/Goa.png";
import Button from "../common/Button";
import { motion } from "framer-motion";


const locations = {
  Coimbatore: {
    icon: Coimbatore,
    address: "JRR Towers, Coimbatore, Tamil Nadu",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.385468611378!2d76.95583371533485!3d11.01684429215016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859bb6a5f7c9f%3A0x9d6b68f2a5cb1b!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1699999999999"
  },
  Chennai: {
    icon: Chennai,
    address: "JRR Towers, Chennai, Tamil Nadu",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.815022379662!2d80.27071721533585!3d13.082680990779269!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265d3a6f7c1ad%3A0x5f0a63e9ffb8a2d!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1699999999999"
  },
  Hyderabad: {
    icon: Hyderabad,
    address: "JRR Towers, Hyderabad, Telangana",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.441102127346!2d78.48667171534088!3d17.385044042096226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb970b8b7b65a3%3A0x9c5f64a56e23a1!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1699999999999"
  },
  Goa: {
    icon: Goa,
    address: "JRR Towers, Goa",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3813.90769312127!2d73.82782761533792!3d15.29932689205092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfb0f6a490b7f7%3A0x2dd9d1f7e9c7!2sGoa!5e0!3m2!1sen!2sin!4v1699999999999"
  },
  Kochi: {
    icon: Kochi,
    address: "JRR Towers, Kochi, Kerala",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.879020730128!2d76.27108381533327!3d9.931232992902452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b08c2a3e7a26baf%3A0x8e33cb8efb1c!2sKochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1699999999999"
  },
  Mumbai: {
    icon: Mumbai,
    address: "JRR Towers, Mumbai, Maharashtra",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3897.663743691384!2d72.87765541533476!3d19.075983992098774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c630f1e2b8c1%3A0x42fbb33a9f7b2!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1699999999999"
  }
};

export default function Branches() {
  const [active, setActive] = useState("Coimbatore");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
      className="relative w-full max-w-6xl mx-auto p-3 md:p-4 lg:p-6 flex flex-col items-center border border-[#002b5533] rounded-2xl"
    >
      <h2 className="text-[1rem] font-medium uppercase bg-[#b0dd1d] p-2 rounded-full absolute -top-5">Our Branches</h2>

      {/* Tabs */}
      <div className="flex space-x-4 mt-4 mb-6 overflow-x-scroll w-[100%] md:overflow-x-hidden md:items-center md:justify-center">
        {Object.keys(locations).map((loc, index) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2, ease: "easeInOut" }}
            key={loc}
            onClick={() => setActive(loc)}
            className={`px-4 py-2 text-sm font-medium flex flex-col rounded-2xl items-center gap-2 cursor-pointer ${active === loc
              ? "border-2 border-[#b0dd1d]  bg-[#f7fbe8]"
              : "text-gray-600 "
              }`}
          >
            <img src={locations[loc].icon} alt="" className="w-10 h-12 object-cover" />
            <span className="uppercase font-medium">{loc}</span>
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="flex items-center flex-col md:flex-row gap-6 w-full">
        {/* Left: Info */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.3, ease: "easeInOut" }}
          className="px-8 py-4 bg-[#002b55] rounded-3xl shadow text-white md:w-[35rem]"
        >
          <h2 className='font-medium text-[20px] md:text-[30px] mb-5'>Contact Us</h2>
          <input type="text" placeholder="Your Name" className="text-[1rem] px-5 py-3 rounded-3xl w-full bg-[#1a4166] outline-none placeholder:text-white mb-4" />
          <input type="text" placeholder="Email" className="text-[1rem] px-5 py-3 rounded-3xl w-full bg-[#1a4166] outline-none placeholder:text-white mb-4" />
          <input type="number" placeholder="Phone" className="text-[1rem] px-5 py-3 rounded-3xl w-full bg-[#1a4166] outline-none placeholder:text-white mb-4" />
          <textarea placeholder="Write message" rows={3} className="text-[1rem] px-5 py-3 rounded-2xl w-full bg-[#1a4166] outline-none placeholder:text-white mb-4 resize-none"></textarea>

          <Button button="Submit" />
        </motion.div>

        {/* Right: Map */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.5, ease: "easeInOut" }}
          className="w-full h-[450px] rounded-3xl overflow-hidden">
          <iframe
            src={locations[active].map}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </motion.div>
      </div>
    </motion.div>
  );
}
