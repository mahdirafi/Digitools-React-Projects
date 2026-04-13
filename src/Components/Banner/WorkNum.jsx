import React from 'react';

const WorkNum = () => {
    return (
        // <div className='bg-linear-to-r from-[#4f39f6] to-[#9514fa] 
        // px-12 py-20  mb-10'> 
        // <div className='w-8/12 mx-auto flex justify-between'>

        //     <div>
        //         <h2 className='text-6xl font-bold text-white mb-3'>50K+</h2>
        //         <p className='text-white text-lg '>Active User</p>
        //     </div>
        //     <div>
        //         <h2 className='text-6xl font-bold text-white mb-3'>200K+</h2>
        //         <p className='text-white text-lg '>Premium Tools</p>
        //     </div>
        //     <div>
        //         <h2 className='text-6xl font-bold text-white mb-3'>4.9</h2>
        //         <p className='text-white text-lg '>Rating</p>
        //     </div>
        // </div>
        // </div>
        <div className="bg-linear-to-r from-[#4f39f6] to-[#9514fa] px-6 sm:px-10 lg:px-12 py-12 sm:py-16 lg:py-20 mb-10">
  
  <div className="w-full lg:w-8/12 mx-auto flex flex-col sm:flex-row justify-between items-center gap-10 text-center">

    <div>
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-3">
        50K+
      </h2>
      <p className="text-white text-base sm:text-lg">
        Active User
      </p>
    </div>

    <div>
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-3">
        200K+
      </h2>
      <p className="text-white text-base sm:text-lg">
        Premium Tools
      </p>
    </div>

    <div>
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-3">
        4.9
      </h2>
      <p className="text-white text-base sm:text-lg">
        Rating
      </p>
    </div>

  </div>
</div>
    );
};

export default WorkNum;