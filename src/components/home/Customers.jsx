import person1 from '../../assets/images/person1.jpg'
import person2 from '../../assets/images/person2.jpg'
import person3 from '../../assets/images/person3.jpg'
import quote from '../../assets/images/quote.png'
import shade from '../../assets/images/shade.png'
import logo from "../../assets/images/logo.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6';
import { motion } from 'framer-motion';

function Customers() {
    return (
        <div className='mt-20 flex flex-col items-center mb-20'>
            <motion.h2
                initial={{ opacity: 0, y: -50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
                className='font-medium text-[20px] md:text-[30px] lg:text-[42px] mb-5'
            >
                Why Customers Love ❤️ Us?
            </motion.h2>

            <div>
                <Swiper
                    modules={[Navigation, Autoplay]}
                    navigation={{
                        nextEl: ".custom-next-cus",
                        prevEl: ".custom-prev-cus",
                    }}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    spaceBetween={50}
                    className="relative"
                    slidesPerView={1}
                >
                    {customers.map((product) => (
                        <SwiperSlide
                            key={product.id}
                            className="!w-[100%]"
                        >
                            <div className='flex items-center justify-center md:gap-2 lg:gap-10 w-full'>
                                <motion.div
                                    initial={{ opacity: 0, y: -50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    // viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
                                    className='bg-[#f2f4f6] p-4 rounded-2xl w-[60%] md:w-[60%] xl:w-[60%] h-[18rem] md:h-[24rem] relative'>
                                    {/* left top */}
                                    <div className='p-4'>
                                        <img src={quote} alt="quote" className='w-10 h-10 md:w-14 md:h-14 object-contain' />
                                        <p className='text-[0.8rem] md:text-[1.2rem] font-normal text-start mt-5'>{product.feedback}</p>
                                    </div>

                                    {/* left bottom */}
                                    <div className='absolute bottom-2 md:bottom-2 lg:bottom-0'>
                                        <img src={shade} alt="shade" className='w-[98%] lg:h-40 object-contain' />
                                        <div className='absolute -top-1 md:top-3 lg:top-12 left-0 p-4 flex items-center gap-2'>
                                            <img src={product.image} alt="quote" className='w-8 h-8 rounded-full object-cover md:hidden' />
                                            <h2 className='font-semibold text-[15px] md:text-[20px] lg:text-[32px]'>- {product.name}</h2>
                                        </div>

                                        {/* arrows */}
                                        <button className="custom-prev-cus absolute right-18 md:right-20 lg:right-22 top-1/2 -translate-y-1/2 z-10 p-2 lg:p-3 bg-transparent border rounded-full shadow cursor-pointer">
                                            <FaArrowLeftLong className='w-3 h-3 md:w-5 md:h-5' color='black' />
                                        </button>
                                        <button className="custom-next-cus absolute right-6  top-1/2 -translate-y-1/2 z-10 p-2 lg:p-3 bg-transparent border rounded-full shadow cursor-pointer">
                                            <FaArrowRightLong className='w-3 h-3 md:w-5 md:h-5' color='black' />
                                        </button>
                                    </div>
                                </motion.div>

                                {/* right side */}
                                <motion.div
                                    initial={{ opacity: 0, y: -50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    // viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.4, ease: "easeInOut" }}
                                    className='bg-[#f2f4f6] p-4 rounded-2xl w-[30%] xl:w-[20%] h-[24rem] hidden md:flex'>
                                    <div className='relative rounded-2xl overflow-hidden w-full h-full'>
                                        <img src={logo} alt="logo" className="absolute w-14 h-14 bg-white p-1 rounded-full right-1 top-1 object-contain" />
                                        <img src={product.image} alt="" className='w-full h-full object-cover' />
                                    </div>
                                </motion.div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

        </div>
    )
}

const customers = [
    {
        "id": 1,
        "name": "Samuel Varughese",
        "designation": "Customer",
        "feedback": "I had initial issue with stock availability and delivery. Once the product arrived on site the work has completed very fast (400ft.) Value for money and easy to install. Happy with the product",
        "image": person1,
        "rating": 5
    },
    {
        "id": 2,
        "name": "Emily Johnson",
        "designation": "Project Manager",
        "feedback": "The service was excellent and the installation process was seamless. Would definitely recommend to others.",
        "image": person2,
        "rating": 4
    },
    {
        "id": 3,
        "name": "David Lee",
        "designation": "Engineer",
        "feedback": "Great customer support and timely delivery. The quality exceeded my expectations.",
        "image": person3,
        "rating": 5
    }
]


export default Customers