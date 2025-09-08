import Footer from './components/common/Footer'
import Navbar from './components/common/Navbar'
import Branches from './components/home/Branches'
import Customers from './components/home/Customers'
import Hero from './components/Home/Hero'
import InfiniteMarquee from './components/home/InfiniteMarquee'
import Products from './components/home/Products'
import WhyUs from './components/home/WhyUs'

function Home() {
  return (
    <div className='overflow-hidden'>
      <Navbar />
      <Hero />
      <div className='max-w-[85rem] mx-auto px-5 md:px-8 xl:px-0'>
        <Products />
        <WhyUs />
      </div>
      <InfiniteMarquee />
      <div className='max-w-[85rem] mx-auto px-5 md:px-8 xl:px-0'>
        <Customers />
        <Branches/>
      </div>
      <Footer/>
    </div>
  )
}

export default Home