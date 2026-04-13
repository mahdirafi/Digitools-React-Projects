import './App.css'
import Banner from './Components/Banner/Banner'
import WorkNum from './Components/Banner/WorkNum'
import Features from './Components/Features/Features'
import NavBar from './Components/NavBar/NavBar'
import Tools from './Components/Tools/Tools'
import Category from './Components/Features/Category'
import PricingBanner from './Components/Pricing/PricingBanner'
import Footer from './Components/Footer/Footer'
import Cart from './Components/Features/Cart'
import { useState } from 'react'
import PricingTable from './Components/PricingTable/PricingTable'
 
const getFeatures = async () => {
  const res = await fetch("/Feature.json")
  return res.json()
}
const featurePromise = getFeatures()
 

function App() {
 
const [activeTab, setActiveTab] = useState("Products")
console.log(activeTab);
const [carts,setCarts] = useState([])
console.log(carts);

  return (
    <>
       <NavBar carts={carts}/>
       <Banner/>
       <WorkNum/>
       <Tools/>

      <div className='text-center py-10 space-y-4'>
                <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold '>Premium Digital Tools</h1>
                <p className='font-medium text-zinc-600'>Choose from our curated collection of premium digital products designed <br/>
                to boost your productivity and creativity.</p>
      </div>
      {/* <div className="tabs tabs-box justify-center gap-6 my-8">
        <input type="radio" name="my_tabs_1" className="tab rounded-full w-40 text-lg font-medium text-white bg-linear-to-r from-[#4f39f6] to-[#9514fa] " 
        aria-label="Products" defaultChecked  onClick={ () => setActiveTab("Products")}/>
        <input type="radio" name="my_tabs_1" className="tab rounded-full w-40 text-lg font-medium text-white bg-linear-to-r from-[#4f39f6] to-[#9514fa]" aria-label={`Cart (${carts.length})`}
        onClick={ () => setActiveTab("Cart")}/>
        
      </div> */}
      <div className="tabs tabs-box justify-center gap-6 my-8">

  {/* Products Tab */}
  <input
    type="radio"
    name="my_tabs_1"
    className={`tab rounded-full w-40 text-lg font-medium cursor-pointer ${
      activeTab === "Products"
        ? "bg-linear-to-r from-[#4f39f6] to-[#9514fa] text-white"
        : "bg-gray-200 text-black"
    }`}
    aria-label="Products"
    defaultChecked
    onClick={() => setActiveTab("Products")}
  />

  {/* Cart Tab */}
  <input
    type="radio"
    name="my_tabs_1"
    className={`tab rounded-full w-40 text-lg font-medium cursor-pointer ${
      activeTab === "Cart"
        ? "bg-linear-to-r from-[#4f39f6] to-[#9514fa] text-white"
        : "bg-gray-200 text-black"
    }`}
    aria-label={`Cart (${carts.length})`}
    onClick={() => setActiveTab("Cart")}
  />

</div>


       { activeTab === "Products" &&  <Features featurePromise={featurePromise} carts={carts} setCarts={setCarts}/>}
       { activeTab === "Cart" && <Cart carts={carts} setCarts={setCarts}/>}

       <Category/>
       <PricingTable/>
       <PricingBanner/>
       <Footer/>

    </>
  )
}

export default App
