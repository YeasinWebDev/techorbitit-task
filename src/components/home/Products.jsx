import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import arg1 from '../../assets/images/arg-1.png';
import arg2 from '../../assets/images/arg-2.png';
import arg3 from '../../assets/images/arg-3.png';
import arg4 from '../../assets/images/arg-4.png';
import land1 from '../../assets/images/land-1.png';
import land2 from '../../assets/images/land-2.png';
import land3 from '../../assets/images/land-3.png';
import land4 from '../../assets/images/land-4.png';
import Button from "../common/Button";
import { motion } from "framer-motion";

function Products() {
    return (
        <div className='my-20'>
            <div>
                <motion.h2
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8, ease: "easeInOut" }}
                    viewport={{ once: true }}
                    className='font-medium text-[20px] md:text-[30px] lg:text-[42px] mb-5'
                >
                    Agricultural Products
                </motion.h2>
                <motion.div
                    className="relative w-full"
                >
                    <button className="custom-prev-arg absolute left-0 lg:-left-5 xl:-left-9 top-1/2 -translate-y-1/2 z-40 p-2 lg:p-4 bg-white border rounded-full cursor-pointer">
                        <FaArrowLeftLong size={20} color='black' />
                    </button>
                    <button className="custom-next-arg absolute right-0 lg:-right-5 xl:-right-9 top-1/2 -translate-y-1/2 z-40 p-2 lg:p-4 bg-white border rounded-full cursor-pointer">
                        <FaArrowRightLong size={20} color='black' />
                    </button>
                    <Swiper
                        freeMode={true}
                        modules={[Navigation, FreeMode]}
                        navigation={{
                            nextEl: ".custom-next-arg",
                            prevEl: ".custom-prev-arg",
                        }}
                        spaceBetween={30}
                        slidesPerView={4}
                        watchOverflow={false}
                        breakpoints={
                            {
                                320: {
                                    slidesPerView: 1,
                                    spaceBetween: 10,
                                },
                                640: {
                                    slidesPerView: 2,
                                    spaceBetween: 15,
                                },
                                1024: {
                                    slidesPerView: 3,
                                    spaceBetween: 30,
                                },
                                1280: {
                                    slidesPerView: 4,
                                    spaceBetween: 40,
                                },
                            }
                        }
                    >
                        {agrProduct.map((product, index) => (
                            <SwiperSlide
                                key={product.id}
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: -50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.6, delay: (index % 4) * 0.4, ease: "easeInOut" }}
                                    className="w-full xl:min-w-[19rem] h-[24rem] bg-[#f2f4f6] p-3 rounded-xl"
                                >
                                    <img src={product.image} alt={product.name} className="w-full h-[13.75rem] object-cover" />
                                    <h2 className="pl-3 text-[1.125rem] font-semibold pt-4">{product.name}</h2>
                                    <p className="pl-3 text-[0.88rem] font-semibold pt-2 text-[#575858] mb-5">{product.price}</p>
                                    <Button button="Shop Now" />
                                </motion.div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </motion.div>
            </div>
            <div className="mt-24 mb-10">
                <motion.h2
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    viewport={{ once: true }}
                    className='font-medium text-[20px] md:text-[30px] lg:text-[42px] mb-5'
                >
                    Landscape Products
                </motion.h2>
                <div className="relative w-full">
                    <button className="custom-prev-land bg-white absolute left-0 lg:-left-5 xl:-left-9 top-1/2 -translate-y-1/2 z-40 p-2 lg:p-4 border rounded-full cursor-pointer">
                        <FaArrowLeftLong size={20} color='black' />
                    </button>
                    <button className="custom-next-land bg-white absolute right-0 lg:-right-5 xl:-right-9 top-1/2 -translate-y-1/2 z-40 p-2 lg:p-4 border rounded-full cursor-pointer">
                        <FaArrowRightLong size={20} color='black' />
                    </button>
                    <Swiper
                        freeMode={true}
                        modules={[Navigation, FreeMode]}
                        navigation={{
                            nextEl: ".custom-next-land",
                            prevEl: ".custom-prev-land",
                        }}
                        spaceBetween={30}
                        slidesPerView={4}
                        watchOverflow={false}
                        breakpoints={
                            {
                                320: {
                                    slidesPerView: 1,
                                    spaceBetween: 10,
                                },
                                640: {
                                    slidesPerView: 2,
                                    spaceBetween: 15,
                                },
                                1024: {
                                    slidesPerView: 3,
                                    spaceBetween: 30,
                                },
                                1280: {
                                    slidesPerView: 4,
                                    spaceBetween: 40,
                                },
                            }
                        }
                    >
                        {landProduct.map((product, landindex) => (
                            <SwiperSlide
                                key={product.id}
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: -50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.6, delay: (landindex % 4) * 0.4, ease: "easeInOut" }}
                                    className="w-full xl:min-w-[19rem] h-[24rem] bg-[#f2f4f6] p-3 rounded-xl"
                                >
                                    <img src={product.image} alt={product.name} className="w-full h-[13.75rem] object-cover" />
                                    <h2 className="pl-3 text-[1.125rem] font-semibold pt-4">{product.title}</h2>
                                    <p className="pl-3 text-[0.88rem] font-semibold pt-2 text-[#575858] mb-5">{product.price}</p>
                                    <Button button="Shop Now" />
                                </motion.div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </div>
    )
}

const agrProduct = [
    {
        "image": arg1,
        "name": "JF Barbed Wire- 270 GSM",
        "price": "₹4,995.00",
    },
    {
        "image": arg2,
        "name": "FGC RustFree Fencing Poles",
        "price": "₹493.00 – ₹1,589.00",
    },
    {
        "image": arg3,
        "name": "GI Poultry Mesh",
        "price": "₹1,260.00 – ₹10,750.00",
    },
    {
        "image": arg4,
        "name": "JF Bluelink Mesh",
        "price": "₹3,067.50 – ₹6,362.50",
    },
    {
        "image": arg1,
        "name": "JF Barbed Wire- 270 GSM",
        "price": "₹4,995.00",
    },
    {
        "image": arg2,
        "name": "FGC RustFree Fencing Poles",
        "price": "₹493.00 – ₹1,589.00",
    },
    {
        "image": arg3,
        "name": "GI Poultry Mesh",
        "price": "₹1,260.00 – ₹10,750.00",
    },
    {
        "image": arg4,
        "name": "JF Bluelink Mesh",
        "price": "₹3,067.50 – ₹6,362.50",
    },
]

const landProduct = [
    {
        "image": land1,
        "title": "Antiqo Fence",
        "price": "₹10,024.00 – ₹14,964.82",
    },
    {
        "image": land2,
        "title": "JF Australian Trellis",
        "price": "₹6,952.00",
    },
    {
        "image": land3,
        "title": "JF Polyhex Mesh",
        "price": "₹4,050.00 – ₹10,770.00",
    },
    {
        "image": land4,
        "title": "JF Privezy Grass Wall",
        "price": "₹1,646.10 – ₹18,284.10",
    },
    {
        "image": land1,
        "title": "Antiqo Fence",
        "price": "₹10,024.00 – ₹14,964.82",
    },
    {
        "image": land2,
        "title": "JF Australian Trellis",
        "price": "₹6,952.00",
    },
    {
        "image": land3,
        "title": "JF Polyhex Mesh",
        "price": "₹4,050.00 – ₹10,770.00",
    },
    {
        "image": land4,
        "title": "JF Privezy Grass Wall",
        "price": "₹1,646.10 – ₹18,284.10",
    }
]



export default Products