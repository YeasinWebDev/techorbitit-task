import StartIcon from '../../assets/icons/StartIcon'
import HappyIcon from '../../assets/icons/HappyIcon'
import CarIcon from '../../assets/icons/CarIcon'
import trusted_glow from "../../assets/images/trusted_glow.png"
import ShieldCheckIcon from '../../assets/icons/ShieldCheckIcon'
import UserSettingsIcon from '../../assets/icons/UserSettingsIcon'
import TrustedIcon from '../../assets/icons/TrustedIcon'
import Button from '../common/Button'
import { motion } from 'framer-motion'
function WhyUs() {
    return (
        <div>
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                viewport={{ once: true }}
                className="bg-[#002b55] w-full lg:h-[20rem] rounded-2xl flex flex-col justify-center items-center relative mb-10 p-4 overflow-hidden"
            >
                <h2 className='font-medium text-[20px] md:text-[30px] lg:text-[42px] mb-8 text-white text-center'>Trusted by over 6K+ customers</h2>
                <img src={trusted_glow} alt="trusted_glow" className='absolute bottom-0 md:-bottom-2' />
                <div className='flex gap-10 lg:gap-20 flex-col md:flex-row flex-wrap items-start lg:items-center justify-center'>
                    {
                        data1.map((item, i) => {
                            return (
                                <div key={i} className='flex items-center gap-2 z-20'>
                                    <div className='bg-white p-2 rounded-full w-[3rem] h-[3rem] flex items-center justify-center'>{item.icon}</div>
                                    <div className='text-white'>
                                        <h3 className='text-[1rem] md:text-[1.75rem] font-medium'>{item.title}</h3>
                                        <p className='text-[0.75rem] md:text-[1.375rem]'>{item.des}</p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </motion.div>

            <div className='flex flex-col items-center py-14'>
                <motion.h2
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
                    className='font-medium text-[20px] md:text-[30px] lg:text-[42px] mb-5'
                >
                    Why Us
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeInOut" }}
                    className='text-[0.8rem] md:text-[1.2rem] font-medium text-center lg:w-[60%]'
                >
                    We specialize in delivering durable and innovative fencing solutions built to last. With a focus on quality and trust, we help secure spaces across industries and communities.
                </motion.p>
                <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 my-5 md:my-20'>
                    {
                        data2.map((item, i) => (
                            <motion.div
                                initial={{ opacity: 0, y: -50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: i * 0.4, ease: "easeInOut" }}
                                key={i}
                                className='group bg-[#f2f4f6] p-4 lg:p-6 xl:p-10 rounded-2xl cursor-pointer md:w-[350px] lg:w-[400px] w-full md:h-[460px] lg:h-[460px] xl:h-[510px] hover:bg-[#002b55] hover:scale-105 transition-all duration-300 ease-in-out hover:text-white relative overflow-hidden'
                            >
                                <img src={trusted_glow} alt="trusted_glow" className='absolute -top-20 -right-20 -rotate-[120deg] md:-bottom-2 w-[400px] h-[400px] ' />
                                <div className=" w-10 h-10 md:w-12 md:h-12 transition-colors duration-300 group-hover:text-[#b0dd1d]">
                                    {item.icon}
                                </div>
                                <h2 className='text-[20px] md:text-[26px] font-medium pb-4 mt-6'>{item.title}</h2>
                                <p className='text-[14px] md:text-[17px]'>{item.des}</p>
                            </motion.div>
                        ))
                    }
                </div>
                <Button button="Contact Us" />
            </div>
        </div>
    )
}


const data1 = [
    {
        icon: <StartIcon />,
        title: "Premium",
        des: "Products"
    },
    {
        icon: <HappyIcon />,
        title: "4000+",
        des: "Google Reviews"
    },
    {
        icon: <CarIcon />,
        title: "Delivery",
        des: "Across India"
    }
]

const data2 = [
    {
        icon: <ShieldCheckIcon />,
        title: "Unmatched Durability with Corrosion-Free Technology",
        des: "Our JF-270 barbed wire features a robust 270 GSM zinc coating, ensuring superior resistance against rust and corrosion. Paired with stainless steel binding wire, our fencing solutions are designed to withstand harsh environmental conditions, offering longevity and reliability."
    },
    {
        icon: <UserSettingsIcon />,
        title: 'Customer-Centric Approach',
        des: "At JF Products, customer satisfaction is paramount. We pride ourselves on delivering timely services, maintaining transparent communication, and ensuring a seamless purchasing experience. Our commitment to excellence is reflected in the positive feedback from our valued clients."
    },
    {
        icon: <TrustedIcon />,
        title: 'Innovative and Diverse Product Range',
        des: "We offer a wide array of fencing solutions, including Polyhex Mesh, Australian Trellis, and GI Poultry Mesh, catering to various needs from agricultural to residential applications. Our products combine functionality with aesthetic appeal, ensuring both security and style."
    }
]

export default WhyUs