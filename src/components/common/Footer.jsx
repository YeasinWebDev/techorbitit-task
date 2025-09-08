import logo from '../../assets/images/logo.png'
import Button from './Button';
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
    return (
        <motion.footer
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
            className='mt-20'
        >
            {/* Top Section */}
            <div className="bg-[#002b55] text-white m-4 rounded-3xl  py-10 px-6 md:py-16">
                <div className="max-w-7xl mx-auto">
                    {/* Newsletter + Links */}
                    <div className="flex flex-col md:flex-row items-start justify-between gap-10">
                        {/* Newsletter */}
                        <div className="flex-1 flex flex-col">
                            <h2 className="font-medium text-xl md:text-2xl lg:text-[30px] mb-3">Join Our JF Products</h2>
                            <p className="text-base md:text-[1.1rem]">
                                We’ll tell you about store updates and discounts
                            </p>

                            <div className="mt-5">
                                <input
                                    type="text"
                                    placeholder="Email"
                                    className="text-base px-4 py-3 rounded-3xl bg-[#1a4166] outline-none placeholder:text-white mb-4 w-full lg:w-[28rem]"
                                />

                                <div className="flex items-center gap-2 mb-6">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="peer w-5 h-5 appearance-none border border-gray-400 rounded 
                                            checked:bg-[#b0dd1d] checked:border-[#b0dd1d] transition"
                                        />
                                        <span className="absolute left-[4px] top-[-2px] text-white text-sm hidden peer-checked:block">
                                            ✓
                                        </span>
                                    </label>
                                    <span className="text-sm md:text-base text-[#8095aa]">
                                        Yes, subscribe me to your newsletter.
                                    </span>
                                </div>

                                <button className="bg-white w-full lg:w-[28rem] text-black py-2 rounded-full font-medium">
                                    Join Now
                                </button>
                            </div>
                        </div>

                        {/* Links */}
                        <div className=" flex flex-row gap-10 lg:gap-20">
                            <div>
                                <h2 className="font-medium text-xl md:text-2xl lg:text-[30px] mb-3">Information</h2>
                                <div className="flex flex-col gap-3 mt-6">
                                    <span>Home</span>
                                    <span>Shop</span>
                                    <span>Our Story</span>
                                    <span>Blogs</span>
                                    <span>Contact</span>
                                </div>
                            </div>
                            <div>
                                <h2 className="font-medium text-xl md:text-2xl lg:text-[30px] mb-3">Helpful</h2>
                                <div className="flex flex-col gap-3 mt-6">
                                    <span>FAQs</span>
                                    <span>Terms & Conditions</span>
                                    <span>Privacy Policy</span>
                                    <span>Shipping Policy</span>
                                    <span>My Account</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Branches + Contact Button */}
                    <div className="flex flex-col md:flex-row items-center justify-between mt-16 gap-8">
                        <div className="flex items-center gap-6 md:gap-10">
                            <img
                                src={logo}
                                alt="logo"
                                className="w-20 h-20 lg:w-30 lg:h-30 object-contain bg-white p-2 rounded-full"
                            />
                            <div className="flex flex-col text-center md:text-left">
                                <span className="font-medium text-lg md:text-xl">Our Branches</span>
                                <span className="text-base md:text-lg">
                                    Coimbatore, Chennai, Hyderabad, Goa, Kochi
                                </span>
                            </div>
                        </div>
                        <Button button="Contact Us" />
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="max-w-7xl mx-auto my-5 flex flex-col md:flex-row items-center justify-between gap-4 px-6">
                <span className="text-sm md:text-base text-[#151515] text-center md:text-left">
                    Copyright © 2025 JF Products. All rights reserved
                </span>

                {/* Social Icons */}
                <div className="flex items-center gap-3">
                    <div className="bg-[#f2f4f6] rounded-full w-10 h-10 flex items-center justify-center text-black">
                        <FaFacebookF />
                    </div>
                    <div className="bg-[#f2f4f6] rounded-full w-10 h-10 flex items-center justify-center text-black">
                        <FaInstagram />
                    </div>
                    <div className="bg-[#f2f4f6] rounded-full w-10 h-10 flex items-center justify-center text-black">
                        <FaYoutube />
                    </div>
                </div>
            </div>
        </motion.footer>
    );
};

export default Footer;
