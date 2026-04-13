import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { toast } from 'react-toastify';

const FeaturesCard = ({feature ,carts,setCarts}) => {
    const [isBuyNow, setIsBuyNow] = useState(false)


    const handleBuyNow = () => {
        setIsBuyNow(true)

        const isFound = carts.find(item => item.id === feature.id)
        console.log(isFound);
        if(isFound){
            toast.error("item already Added!")
            return
        }

        setCarts([...carts , feature])
        toast.success("item Added in Carts")
    }

    return (
       <div className=' w-11/12 bg-zinc-100-300 px-8 py-5 my-2 space-y-5 border border-zinc-200 rounded shadow'> 
                <div className="flex justify-end">
                        <h3 className="px-3 py-2 rounded-full bg-[#39caf61a] text-green-900 font-medium">
                           {feature.badge}
                        </h3>
                    </div>
                <div>
                    <img 
                    src={feature.image}
                    alt={feature.name} 
                    className="w-10 h-10 object-cover rounded" />
                </div>
                <div>
                    <h2 className='font-semibold text-xl'>{feature.name}</h2>
                    <p className='line-clamp-2 text-zinc-600 font-medium mt-4'>{feature.description}</p>
                </div>
                <div>
                    <h2 className='font-bold text-lg'>${feature.price}/Mo</h2>
                </div>
                <div>
                    <p className='flex gap-2 text-zinc-600 font-medium'> <span className='text-green-700 text-sm'><Check /> </span>{feature.feature1}</p>
                    <p className='flex gap-2 text-zinc-600 font-medium'> <span className='text-green-700 text-sm'><Check /> </span>{feature.feature2}</p>
                    <p className='flex gap-2 text-zinc-600 font-medium'> <span className='text-green-700 text-sm'><Check /> </span>{feature.feature3}</p>
                     
                </div>
                <button onClick={handleBuyNow}
                className='text-white bg-linear-to-r from-[#4f39f6] to-[#9514fa] px-3 py-1 
                rounded-4xl w-full font-semibold cursor-pointer'>
                    {isBuyNow ? "Add to Cart" : "BuyNow"} </button>

            </div> 
    );
};

export default FeaturesCard;