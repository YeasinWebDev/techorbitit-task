import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaArrowRightLong } from "react-icons/fa6";
import Background from "../../assets/images/background.png";
import grass1 from "../../assets/images/grass-1.png";
import grass2 from "../../assets/images/grass-2.png";
import grass3 from "../../assets/images/grass-3.jpg";
import Button from "../common/Button";
import { motion } from "framer-motion";


export default function ProductSlider() {
    const products = [
        {
            id: 1,
            img: grass1,
            title: "JF Privezy Grass Wall",
            desc: "The Perfect Blend Of Greenery",
            btn: "Shop Now",
        },
        {
            id: 2,
            img: grass2,
            title: "JF Premium Fence",
            desc: "Strong & Stylish Fencing",
            btn: "Shop Now",
        },
        {
            id: 3,
            img: grass3,
            title: "Artificial Grass",
            desc: "Durability Meets Nature",
            btn: "Shop Now",
        },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeInOut" }}
            className="w-full relative mb-10"
        >
            <Swiper
                modules={[Navigation, Autoplay]}
                navigation={{
                    nextEl: ".custom-next",
                    prevEl: ".custom-prev",
                }}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                spaceBetween={30}
                centeredSlides={true}
                loop={true}
                loopedSlides={products.length * 3}
                slidesPerView={'auto'}
                className="relative"
            >
                {products.map((product) => (
                    <SwiperSlide
                        key={product.id}
                        className="!w-[85%] md:!w-[70%] lg:!w-[60%] xl:!w-[65%]"
                    >
                        <div className="flex flex-col xl:flex-row items-center justify-between gap-10 p-4 md:p-6 bg-[#f2f4f6] rounded-xl ">
                            <div className="flex-1 flex justify-center relative">
                                <img
                                    src={Background}
                                    alt="background"
                                    className=" md:w-[550px] md:h-[300px] lg:h-[400px] xl:h-[560px] object-cover rounded-lg relative"
                                />
                                <div className="absolute top-5 px-5 rounded-lg overflow-hidden">
                                    <img
                                        src={product.img}
                                        alt={product.title}
                                        className="md:w-[490px] h-[280px] md:h-[260px] lg:h-[360px] xl:h-[520px] object-cover"
                                        style={{ clipPath: "inset(0 round 12px)" }}
                                    />
                                </div>

                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h2 className="text-[20px] md:text-[35px] lg:text-[45px] xl:text-[64px] font-medium text-gray-800 mb-3">
                                    {product.title}
                                </h2>
                                <p className="text-[#151515] text-[16px] lg:text-[20px] xl:text-[24px] mb-5 xl:mb-10">{product.desc}</p>
                                <Button button={product.btn} />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}


                <button className="custom-prev absolute left-5 lg:left-48 top-1/2 -translate-y-1/2 z-10 p-2 lg:p-4 bg-[#b0dd1d]  rounded-full shadow cursor-pointer">
                    <FaArrowLeftLong size={20} color='black' />
                </button>
                <button className="custom-next absolute right-5 lg:right-48 top-1/2 -translate-y-1/2 z-10 p-2 lg:p-4 bg-[#b0dd1d]  rounded-full shadow cursor-pointer">
                    <FaArrowRightLong size={20} color='black' />
                </button>

            </Swiper>
        </motion.div>
    );
}
