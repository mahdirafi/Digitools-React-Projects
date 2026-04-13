 
import { ShoppingCart } from 'lucide-react';

import React from 'react';

const NavBar = ({carts}) => {

    return (
        // <div className='sticky top-0 bg-white'>

        // <div className='flex justify-between items-center w-11/12 mx-auto py-8 '>
        //     <div>
        //         <h1 className="text-4xl font-bold bg-linear-to-b from-[#4f39f6] to-[#9514fa] bg-clip-text text-transparent">
        //             DigiTools
        //         </h1>
        //     </div>
        //     <div className='flex space-x-6 font-medium text-[17px] text-zinc-800'>
        //         <a className="cursor-pointer">Products</a>
        //         <a className="cursor-pointer">Features</a>
        //         <a className="cursor-pointer">Pricing</a>
        //         <a className="cursor-pointer">Testimonials</a>
        //         <a className="cursor-pointer">FAQ</a>
        //     </div>
        //     <div className='flex items-center cursor-pointer space-x-4'>
                 
        //             <span className="relative cursor-pointer flex items-center">
                     
        //             <ShoppingCart size={200} className="w-8 h-8 text-gray-700" />

        //             {carts.length > 0 && (
        //                 <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
        //                 {carts.length}
        //                 </span>
        //             )}
        //             </span>

        //         <h2 className='mx-3 cursor-pointer'>Login</h2>
        //         <button className='bg-linear-to-r from-[#4f39f6] to-[#9514fa] px-3 py-2 rounded-4xl text-white font-semibold cursor-pointer'>Get Started</button>
        //     </div>
        // </div>
        // </div>
        <div className="sticky top-0 bg-white z-50 shadow-sm">
  <div className="w-11/12 mx-auto flex items-center justify-between py-4 md:py-6">

    {/* Logo */}
    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-linear-to-b from-[#4f39f6] to-[#9514fa] bg-clip-text text-transparent">
      DigiTools
    </h1>

    {/* Desktop Menu */}
    <div className="hidden md:flex space-x-6 lg:space-x-10 font-medium text-[15px] lg:text-[17px] text-zinc-800">
      <a className="cursor-pointer hover:text-purple-600">Products</a>
      <a className="cursor-pointer hover:text-purple-600">Features</a>
      <a className="cursor-pointer hover:text-purple-600">Pricing</a>
      <a className="cursor-pointer hover:text-purple-600">Testimonials</a>
      <a className="cursor-pointer hover:text-purple-600">FAQ</a>
    </div>

    {/* Right Section */}
    <div className="flex items-center space-x-3 md:space-x-4">

      {/* Cart */}
      <div className="relative cursor-pointer">
        <ShoppingCart className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-gray-700" />

        {carts.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] md:text-xs font-bold rounded-full w-4 h-4 md:w-5 md:h-5 flex items-center justify-center">
            {carts.length}
          </span>
        )}
      </div>

      {/* Login */}
      <h2 className="hidden sm:block cursor-pointer text-sm md:text-base">
        Login
      </h2>

      {/* Button */}
      <button className="bg-linear-to-r from-[#4f39f6] to-[#9514fa] px-3 py-2 md:px-4 md:py-2 rounded-full text-white text-sm md:text-base font-semibold cursor-pointer">
        Get Started
      </button>
    </div>
  </div>

  {/* Mobile Menu (optional simple version) */}
  <div className="md:hidden w-11/12 mx-auto pb-4 flex flex-wrap gap-4 text-sm text-zinc-800">
    <a>Products</a>
    <a>Features</a>
    <a>Pricing</a>
    <a>Testimonials</a>
    <a>FAQ</a>
  </div>
</div>
    );
};

export default NavBar;
