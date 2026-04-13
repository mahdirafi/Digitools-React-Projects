import React from 'react';

const PricingBanner = () => {
    return (
         <div className='bg-linear-to-r from-[#4f39f6] to-[#9514fa] px-12 py-50  mt-10'> 
         <div className='text-center space-y-4'>
            <h2 className='text-white text-3xl md:text-4xl lg:text-5xl font-bold'>Ready to Transform Your Workflow?</h2>
            <p className='text-white'>Join thousands of professionals who are already using Digitools to work smarter.<br/>
                Start your free trial today.
            </p>
         </div>
         <div className='text-center space-y-4 mt-4'>
            <div className='space-x-7'>
                <button className='text-[#7f20f9] bg-white px-3 py-2 rounded-3xl font-semibold'>Explore Products</button>
                <button className='border border-white rounded-3xl text-white font-semibold px-3 py-2 '>View Pricing</button>
            </div>
            <p className='text-white font-medium'>14-day free trial • No credit card required • Cancel anytime</p>
         </div>
        </div>
    );
};

export default PricingBanner;