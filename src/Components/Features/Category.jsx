import { Box, Rocket, User } from 'lucide-react';
import React from 'react';

const Category = () => {
    return (
    //    <div className='bg-zinc-100 py-30'>
    //      <div className='w-11/12  mx-auto  mb-12 py-12'>
    //         <div className=' text-center mb-9 space-y-4'>
    //         <h2 className='text-5xl font-bold'>Get Started in 3 Steps</h2>
    //         <p className='text-md font-medium text-zinc-600'>Start using premium digital tools in minutes, not hours.</p>
    //         </div>

    //         <div className='flex justify-center items-center gap-4 '>

    //             <div className='bg-white flex flex-col 
    //               p-4 space-y-3 shadow rounded-lg'>
    //                 <div className="flex justify-end">
    //                     <h3 className="px-3 py-2 rounded-full bg-[#4f39f6] text-white">
    //                     01
    //                     </h3>
    //                 </div>
    //                 <div className='flex flex-col items-center'>
    //                     <span className='text-[#4f39f6] bg-zinc-200 p-7 rounded-full'>  <User size={72}/></span>
    //                 <h3 className='text-xl font-semibold my-3'>Create Account</h3>
    //                  <p className='text-center text-zinc-600 '>Sign up for free in seconds.No credit card <br/>required  to get started.</p>
    //                 </div>
    //             </div>
    //             <div className='bg-white flex flex-col 
    //               p-4 space-y-2 shadow rounded-lg'>
    //                 <div className="flex justify-end">
    //                     <h3 className="px-3 py-2 rounded-full bg-[#4f39f6] text-white">
    //                     02
    //                     </h3>
    //                 </div>
    //                 <div className='flex flex-col items-center'>
    //                     <span className='text-[#4f39f6] bg-zinc-200 p-7 rounded-full'>  <Box size={72}/></span>
    //                 <h3 className='text-xl font-semibold my-3'>Choose Product</h3>
    //                  <p className='text-center text-zinc-600 '>Sign up for free in seconds.No credit card <br/>required  to get started.</p>
    //                 </div>
    //             </div>
    //             <div className='bg-white flex flex-col 
    //               p-4 space-y-2 shadow rounded-lg'>
    //                 <div className="flex justify-end">
    //                     <h3 className="px-3 py-2 rounded-full bg-[#4f39f6] text-white">
    //                     03
    //                     </h3>
    //                 </div>
    //                 <div className='flex flex-col items-center'>
    //                     <span className='text-[#4f39f6] bg-zinc-200 p-7 rounded-full'>  <Rocket size={72}/></span>
    //                 <h3 className='text-xl font-semibold my-3'>Start Creating</h3>
    //                  <p className='text-center text-zinc-600 '>Sign up for free in seconds.No credit card <br/>
    //                  required  to get started.</p>
    //                 </div>
    //             </div>

                 

    //         </div>
    //     </div>
    //    </div>
    <div className="bg-zinc-100 py-16 sm:py-20 lg:py-30">
  
  <div className="w-11/12 mx-auto mb-12 py-8 sm:py-10 lg:py-12">

    {/* Heading */}
    <div className="text-center mb-8 sm:mb-10 lg:mb-12 space-y-3 sm:space-y-4">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
        Get Started in 3 Steps
      </h2>
      <p className="text-sm sm:text-base font-medium text-zinc-600">
        Start using premium digital tools in minutes, not hours.
      </p>
    </div>

    {/* Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

      {/* Card 1 */}
      <div className="bg-white flex flex-col p-6 space-y-4 shadow rounded-xl">

        <div className="flex justify-end">
          <h3 className="px-3 py-1 rounded-full bg-[#4f39f6] text-white text-sm">
            01
          </h3>
        </div>

        <div className="flex flex-col items-center text-center">
          <span className="text-[#4f39f6] bg-zinc-200 p-6 sm:p-7 rounded-full">
            <User size={40} />
          </span>

          <h3 className="text-lg sm:text-xl font-semibold my-3">
            Create Account
          </h3>

          <p className="text-sm sm:text-base text-zinc-600">
            Sign up for free in seconds. No credit card required to get started.
          </p>
        </div>

      </div>

      {/* Card 2 */}
      <div className="bg-white flex flex-col p-6 space-y-4 shadow rounded-xl">

        <div className="flex justify-end">
          <h3 className="px-3 py-1 rounded-full bg-[#4f39f6] text-white text-sm">
            02
          </h3>
        </div>

        <div className="flex flex-col items-center text-center">
          <span className="text-[#4f39f6] bg-zinc-200 p-6 sm:p-7 rounded-full">
            <Box size={40} />
          </span>

          <h3 className="text-lg sm:text-xl font-semibold my-3">
            Choose Product
          </h3>

          <p className="text-sm sm:text-base text-zinc-600">
            Sign up for free in seconds. No credit card required to get started.
          </p>
        </div>

      </div>

      {/* Card 3 */}
      <div className="bg-white flex flex-col p-6 space-y-4 shadow rounded-xl">

        <div className="flex justify-end">
          <h3 className="px-3 py-1 rounded-full bg-[#4f39f6] text-white text-sm">
            03
          </h3>
        </div>

        <div className="flex flex-col items-center text-center">
          <span className="text-[#4f39f6] bg-zinc-200 p-6 sm:p-7 rounded-full">
            <Rocket size={40} />
          </span>

          <h3 className="text-lg sm:text-xl font-semibold my-3">
            Start Creating
          </h3>

          <p className="text-sm sm:text-base text-zinc-600">
            Sign up for free in seconds. No credit card required to get started.
          </p>
        </div>

      </div>

    </div>

  </div>
</div>
    );
};

export default Category;