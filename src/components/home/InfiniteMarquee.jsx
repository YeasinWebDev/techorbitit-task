import customerBorder from "../../assets/images/customer-border.png";
import { motion } from 'framer-motion';
function InfiniteMarquee() {
    return (
        <div>
            <motion.div
             initial={{ opacity: 0, scale: 0 }}
             whileInView={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8, ease: "easeInOut" }}
             viewport={{ once: true }}
             className="overflow-hidden bg-[#d9ecff] h-[4.5rem] -rotate-[2deg] my-10 border-y flex items-center">
                <div className="flex animate-marquee gap-10">
                    {marque.map((product, i) => (
                        <div key={i} className="flex items-center gap-5">
                            <img src={customerBorder} alt="" className="w-16 h-10 object-contain ml-10" />
                            <h2 className="text-[#002b55] font-medium text-[1.3rem] md:text-[1.5rem] lg:text-[2rem] whitespace-nowrap">
                                {product.title}
                            </h2>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    )
}


const marque = [
    {
        "title": "quality product ",
    },
    {
        "title": "shipping across India",
    },
    {
        "title": "quality product ",
    },
    {
        "title": "shipping across India",
    },
    {
        "title": "quality product ",
    },
    {
        "title": "shipping across India",
    },
    {
        "title": "quality product ",
    },
    {
        "title": "shipping across India",
    },
    {
        "title": "quality product ",
    },
    {
        "title": "shipping across India",
    },
    {
        "title": "quality product ",
    },
    {
        "title": "shipping across India",
    },
]
export default InfiniteMarquee