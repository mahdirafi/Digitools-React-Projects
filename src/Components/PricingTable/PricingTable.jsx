import { Check } from 'lucide-react';
import React from 'react';

const PricingTable = () => {
    return (
        // <div className='w-10/12 mx-auto'>
        //     <div className='text-center flex flex-col space-y-4 my-8'>
        //     <h2 className='text-5xl font-bold '>Simple, Transparent Pricing</h2>
        //     <p className='text-zinc-500'>Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
        //     </div>
            
           
        //     <div className="grid grid-flow-col gap-6 items-stretch py-22">

        //         {/* card 01 */}
        //         <div className="flex-1 border border-zinc-100 shadow px-9 py-5 rounded flex flex-col justify-between">
                    
        //             <div className="space-y-8">
        //             <div>
        //                 <h2 className="text-xl text-zinc-900 font-medium">Starter</h2>
        //                 <p className="text-zinc-700 text-md font-medium">Perfect getting started</p>
        //             </div>

        //             <div>
        //                 <span className="text-xl font-semibold">$0</span>/Month
        //             </div>

        //             <div className="space-y-2">
        //                 <p className="flex text-md font-medium text-zinc-700"><Check className="text-green-500" /> Access to 10 free tools</p>
        //                 <p className="flex text-md font-medium text-zinc-700"><Check className="text-green-500" /> Basic templates</p>
        //                 <p className="flex text-md font-medium text-zinc-700"><Check className="text-green-500" /> Community support</p>
        //                 <p className="flex text-md font-medium text-zinc-700"><Check className="text-green-500" /> 1 project per month</p>
        //             </div>
        //             </div>

        //             <button className="text-lg font-medium text-white bg-linear-to-r from-[#4f39f6] to-[#9514fa] py-2 px-3 w-full cursor-pointer rounded-full">
        //             Get Started Free
        //             </button>
        //         </div>


        //         {/* card 02  */}
        //         <div className="flex-1 border border-zinc-100 shadow bg-linear-to-r from-[#4f39f6] to-[#9514fa] px-9 py-8 text-white rounded flex flex-col justify-between">
        //                <div className='text-center -mt-12 '>
        //                  <button className='text-[#BB4D00] bg-[#FEF3C6] w-[40%]  rounded-4xl py-1 font-semibold'>Most Popular</button>
        //                </div>
                    
        //             <div className="space-y-8">
        //             <div>
                         
        //                 <h2 className="text-xl font-medium">Pro</h2>
        //                 <p className="text-md font-medium">Basic To Professional</p>
        //             </div>

        //             <div>
        //                 <span className="text-xl font-semibold">$29</span>/Month
        //             </div>

        //             <div className="space-y-2">
        //                 <p className="flex text-md font-medium "><Check className="text-green-500" /> Access to all premium tools</p>
        //                 <p className="flex text-md font-medium "><Check className="text-green-500" />  Unlimited templates</p>
        //                 <p className="flex text-md font-medium "><Check className="text-green-500" />  Priority support</p>
        //                 <p className="flex text-md font-medium "><Check className="text-green-500" />  Unlimited projects</p>
        //                 <p className="flex text-md font-medium "><Check className="text-green-500" />  Cloud sync</p>
        //                 <p className="flex text-md font-medium "><Check className="text-green-500" />  Advanced analytics</p>
        //             </div>
        //             </div>

        //             <div className='mt-5'>
        //                 <button className="text-lg font-medium py-2 px-3 w-full cursor-pointer rounded-full bg-white">
        //             <span className="bg-linear-to-r from-[#4f39f6] to-[#9514fa] bg-clip-text text-transparent">
        //                 Start Pro Trial
        //             </span>
        //             </button>
        //             </div>
        //         </div>


        //         {/* card 03 */}
        //         <div className="flex-1 border border-zinc-100 shadow px-9 py-5 rounded flex flex-col justify-between">
                    
        //             <div className="space-y-8">
        //             <div>
        //                 <h2 className="text-xl text-zinc-900 font-medium">Enterprise</h2>
        //                 <p className="text-zinc-700 text-md font-medium">For teams and businesses</p>
        //             </div>

        //             <div>
        //                 <span className="text-xl font-semibold">$99</span>/Month
        //             </div>

        //             <div className="space-y-2">
        //                 <p className="flex text-md font-medium text-zinc-700"><Check className="text-green-500" /> Everything in Pro</p>
        //                 <p className="flex text-md font-medium text-zinc-700"><Check className="text-green-500" /> Team collaboration</p>
        //                 <p className="flex text-md font-medium text-zinc-700"><Check className="text-green-500" /> Custom integrations</p>
        //                 <p className="flex text-md font-medium text-zinc-700"><Check className="text-green-500" /> Dedicated support</p>
        //                 <p className="flex text-md font-medium text-zinc-700"><Check className="text-green-500" /> SLA guarantee</p>
        //                 <p className="flex text-md font-medium text-zinc-700"><Check className="text-green-500" /> Custom branding</p>
        //             </div>
        //             </div>

        //             <button className="text-lg font-medium text-white bg-linear-to-r from-[#4f39f6] to-[#9514fa] py-2 px-3 w-full cursor-pointer rounded-full">
        //             Contact Sales
        //             </button>
        //         </div>

        //     </div>

        // </div>
        <div className="w-11/12 mx-auto">

  {/* Heading */}
  <div className="text-center flex flex-col space-y-3 sm:space-y-4 my-10 sm:my-12">
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
      Simple, Transparent Pricing
    </h2>
    <p className="text-sm sm:text-base text-zinc-500">
      Choose the plan that fits your needs. Upgrade or downgrade anytime.
    </p>
  </div>

  {/* Cards */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 py-10 lg:py-16 items-stretch">

    {/* CARD 01 */}
    <div className="border border-zinc-100 shadow rounded-xl p-6 sm:p-8 flex flex-col justify-between">

      <div className="space-y-6 sm:space-y-8">

        <div>
          <h2 className="text-xl font-medium text-zinc-900">Starter</h2>
          <p className="text-sm sm:text-base text-zinc-600 font-medium">
            Perfect for getting started
          </p>
        </div>

        <div className="text-xl font-semibold">$0 / Month</div>

        <div className="space-y-2">
          {[
            "Access to 10 free tools",
            "Basic templates",
            "Community support",
            "1 project per month"
          ].map((item, i) => (
            <p key={i} className="flex items-start gap-2 text-sm sm:text-base text-zinc-700">
              <Check className="text-green-500 mt-1" />
              {item}
            </p>
          ))}
        </div>

      </div>

      <button className="mt-8 w-full py-2 rounded-full text-white font-medium bg-linear-to-r from-[#4f39f6] to-[#9514fa]">
        Get Started Free
      </button>

    </div>

    {/* CARD 02 (POPULAR) */}
    <div className="relative rounded-xl shadow-lg p-6 sm:p-8 flex flex-col justify-between text-white bg-linear-to-r from-[#4f39f6] to-[#9514fa]">

      {/* badge */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
        <span className="bg-yellow-100 text-orange-600 text-sm font-semibold px-4 py-1 rounded-full">
          Most Popular
        </span>
      </div>

      <div className="space-y-6 sm:space-y-8 pt-6">

        <div>
          <h2 className="text-xl font-medium">Pro</h2>
          <p className="text-sm sm:text-base opacity-90">
            Basic to Professional
          </p>
        </div>

        <div className="text-xl font-semibold">$29 / Month</div>

        <div className="space-y-2">
          {[
            "Access to all premium tools",
            "Unlimited templates",
            "Priority support",
            "Unlimited projects",
            "Cloud sync",
            "Advanced analytics"
          ].map((item, i) => (
            <p key={i} className="flex items-start gap-2 text-sm sm:text-base">
              <Check className="text-green-300 mt-1" />
              {item}
            </p>
          ))}
        </div>

      </div>

      <button className="mt-8 w-full py-2 rounded-full bg-white font-medium">
        <span className="bg-linear-to-r from-[#4f39f6] to-[#9514fa] bg-clip-text text-transparent">
          Start Pro Trial
        </span>
      </button>

    </div>

    {/* CARD 03 */}
    <div className="border border-zinc-100 shadow rounded-xl p-6 sm:p-8 flex flex-col justify-between">

      <div className="space-y-6 sm:space-y-8">

        <div>
          <h2 className="text-xl font-medium text-zinc-900">Enterprise</h2>
          <p className="text-sm sm:text-base text-zinc-600 font-medium">
            For teams and businesses
          </p>
        </div>

        <div className="text-xl font-semibold">$99 / Month</div>

        <div className="space-y-2">
          {[
            "Everything in Pro",
            "Team collaboration",
            "Custom integrations",
            "Dedicated support",
            "SLA guarantee",
            "Custom branding"
          ].map((item, i) => (
            <p key={i} className="flex items-start gap-2 text-sm sm:text-base text-zinc-700">
              <Check className="text-green-500 mt-1" />
              {item}
            </p>
          ))}
        </div>

      </div>

      <button className="mt-8 w-full py-2 rounded-full text-white font-medium bg-linear-to-r from-[#4f39f6] to-[#9514fa]">
        Contact Sales
      </button>

    </div>

  </div>
</div>
    );
};

export default PricingTable;