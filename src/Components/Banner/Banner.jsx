import React from 'react';
import ReactDot from "../../assets/white-dot.png"
import ReactBannerImg from "../../assets/banner.png"
import { Triangle } from 'lucide-react';

const Banner = () => {
    return (
        // <div className='w-11/12 mx-auto mt-22 h-160'> 
        //     <div className='flex justify-between items-center'>
        //         <div className='space-y-8'>
        //             <button className='px-2 py-1 bg-[#e1e7ffFF] rounded-2xl flex items-center justify-between'> 
        //                 <img src={ReactDot} alt="" className='mr-2'/>
        //                 New: AI-Powered Tools Available</button>
        //                 <h2 className='text-7xl font-bold text-[#101727] leading-22'><span className='bg-linear-to-b from-[#4f39f6] to-[#9514fa] bg-clip-text text-transparent'>SuperchargeYour </span>
        //                     <br />Digital Workflow</h2>
        //                 <p>Access premium AI tools, design assets, templates, and productivity <br />
        //                     software—all in one place. Start creating faster today. <br />

        //                     Explore Products</p>
        //                 <div className='space-x-4 flex'>
                            
        //                     <button className='bg-linear-to-r from-[#4f39f6] to-[#9514fa] px-3 py-2 rounded-4xl text-white 
        //                     text-[16px]'>Explore Product</button>

        //                    <button className="relative font-semibold px-.5 py-.9 pt-.4 rounded-full p-[.5px] bg-linear-to-r from-[#4f39f6] to-[#9514fa]">
                           
        //                     <span className="block rounded-full bg-white px-3 py-2">
        //                         <span className="bg-linear-to-r from-[#4f39f6] to-[#9514fa] bg-clip-text text-transparent flex justify-center items-center">
        //                              <span className='text-[#4f39f6] m-1 block rotate-90'><Triangle /></span>
        //                         Watch Demo
        //                         </span>
        //                     </span>
        //                     </button>
        //                  </div>
        //             </div>
        //         <div>
        //             <img src={ReactBannerImg} alt="" className="w-125 h-147.5"  />
        //         </div>
        //     </div>
        // </div>
        <div className="w-11/12 mx-auto mt-10 lg:mt-22 pb-12">
  <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-10">

    {/* Left Content */}
    <div className="space-y-6 lg:space-y-8 text-center lg:text-left">

      <button className="px-3 py-1 bg-[#e1e7ff] rounded-2xl flex items-center justify-center lg:justify-start mx-auto lg:mx-0">
        <img src={ReactDot} alt="" className="mr-2" />
        New: AI-Powered Tools Available
      </button>

      <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#101727]  lg:leading-20">
        <span className="bg-linear-to-b from-[#4f39f6] to-[#9514fa] bg-clip-text text-transparent">
          Supercharge Your
        </span>
        <br />
        Digital Workflow
      </h2>

      <p className="text-sm sm:text-base">
        Access premium AI tools, design assets, templates, and productivity
        software—all in one place. Start creating faster today.
        <br />
        Explore Products
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

        <button className="bg-linear-to-r from-[#4f39f6] to-[#9514fa] px-5 py-2 rounded-full text-white text-[16px]">
          Explore Product
        </button>

        <button className="relative font-semibold rounded-full p-[1px] bg-linear-to-r from-[#4f39f6] to-[#9514fa]">
          <span className="block rounded-full bg-white px-4 py-2">
            <span className="bg-linear-to-r from-[#4f39f6] to-[#9514fa] bg-clip-text text-transparent flex items-center justify-center">
              <span className="text-[#4f39f6] mr-2 rotate-90">
                <Triangle />
              </span>
              Watch Demo
            </span>
          </span>
        </button>

      </div>
    </div>

    {/* Right Image */}
    <div className="w-full flex justify-center lg:justify-end">
      <img
        src={ReactBannerImg}
        alt=""
        className="w-[280px] sm:w-[400px] lg:w-[500px] h-auto"
      />
    </div>

  </div>
</div>
       
    );
};

export default Banner;