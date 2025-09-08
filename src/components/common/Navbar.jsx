import { useState } from "react";
import BagIcon from "../../assets/icons/BagIcon.jsx";
import PeopleIcon from "../../assets/icons/PeopleIcon.jsx";
import { IoSearchOutline } from "react-icons/io5";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import logo from "../../assets/images/logo.png";
import { motion } from "framer-motion";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const routes = [
        { title: "Home", path: "/" },
        { title: "Shop", path: "/" },
        { title: "Blogs", path: "/" },
        { title: "Contact", path: "/" },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 , y: -50 }}
            animate={{ opacity: 1 , y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="max-w-[85rem] mx-auto pt-3 pb-3 flex items-center justify-between relative px-4"
        >
            <div className="hidden md:flex justify-between items-center gap-8">
                {routes.map((route) => (
                    <span
                        key={route.title}
                        className="hover:scale-105 hover:bg-[#f2f2f2] p-2 rounded-md transition-all duration-300 ease-in-out"
                    >
                        <a href={route.path} className="text-[1.125rem]">
                            {route.title}
                        </a>
                    </span>
                ))}
            </div>

            <div className="md:absolute md:left-1/2 md:-translate-x-1/2 md:mt-5 md:ml-24 lg:ml-0 bg-white p-2 rounded-full z-30">
                <img src={logo} alt="logo" className="w-18 h-18 object-contain" />
            </div>

            <div className="hidden md:flex items-center justify-between gap-6">
                <div className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-all duration-300">
                    <span className="text-[1.125rem]">Login</span>
                    <PeopleIcon />
                </div>
                <IoSearchOutline size={24} className="cursor-pointer hover:scale-105 transition-all duration-300" />
                <div className="relative cursor-pointer hover:scale-105 transition-all duration-300">
                    <BagIcon />
                    <div className="bg-black text-white flex items-center justify-center p-1 text-[12px] w-[16px] h-[16px] rounded-full absolute -top-1 -right-1">
                        10
                    </div>
                </div>
            </div>

            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <HiOutlineX size={28} /> : <HiOutlineMenu size={28} />}
            </button>

            <div
                className={`absolute top-full left-0 w-full bg-white shadow-md z-50 md:hidden 
        transition-all duration-300 ease-in-out overflow-hidden
        ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
            >
                <ul className="flex flex-col p-4 space-y-2">
                    {routes.map((route) => (
                        <li key={route.title}>
                            <a
                                href={route.path}
                                className="block text-sm hover:bg-gray-100 px-3 py-2 rounded-md"
                                onClick={() => setIsOpen(false)}
                            >
                                {route.title}
                            </a>
                        </li>
                    ))}
                    <li className="flex items-center gap-2 px-3 py-2 mt-2">
                        <PeopleIcon width="20" height="20" />
                        <span className="text-sm">Login</span>
                    </li>
                    <li className="flex items-center gap-2 px-3 py-2">
                        <IoSearchOutline size={20} />
                        <span className="text-sm">Search</span>
                    </li>
                    <li className="flex items-center gap-2 px-3 py-2">
                        <BagIcon width="20" height="20" />
                        <span className="text-sm">Cart (10)</span>
                    </li>
                </ul>
            </div>
        </motion.div>
    );
}

export default Navbar;
