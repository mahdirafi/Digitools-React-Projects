import {ShoppingCart } from 'lucide-react';
import React from 'react';
import { toast } from 'react-toastify';

const Cart = ({carts,setCarts}) => {

const totalPrice = carts.reduce((sum, item) => sum + item.price , 0)

console.log(totalPrice);
const handlePayment = () => {
    setCarts([])
    toast.info("All item Proceed to Checkout!")
}
const handleDelete = (item) => {
     const filteredArray = carts.filter(c => c.id !== item.id)
     console.log(filteredArray);
     setCarts(filteredArray)
     toast.error("Cart item Remove")
}
    return (
        <div className='w-11/12 mx-auto'>
         <h2 className='text-center font-bold text-4xl mt-15 text-zinc-800'>Your Cart</h2>
         {
            carts.length === 0 ? <p className='text-center text-semibold text-xl mt-15'> Cart is Empty <span className='flex justify-center mt-8 text-zinc-300'>  <ShoppingCart size={110}/></span></p> : 
                <>
                  <div className='space-y-5 mt-4'>

                
                {
                    carts.map(item => 
                        <div key={item.id} className='flex justify-between items-center border border-zinc-300 rounded my-6 p-4' >
                        <div className='flex justify-between items-center gap-9'>
                            <div className=' '>
                                <img 
                                src={item.image}
                                alt={item.name} 
                                className="w-10 h-10 object-cover rounded" />
                            </div>
                            <div className=' '>
                                <h2 className='text-xl font-medium text-zinc-800'>  {item.name}</h2>
                                <h2 className='text-xl font-medium text-zinc-800'>  ${item.price}/Mo</h2>
                                
                            </div>
                        </div>
                        <div>
                            <h2 onClick={() => handleDelete(item)} 
                            className='text-red-600 cursor-pointer'>Remove</h2>
                        </div>
                        </div>
                    )

                }
                    <div className='flex justify-between items-center p-4 rounded border border-zinc-200 '>
                        <h2 className='text-lg font-medium text-zinc-900'>Total</h2>
                        <h2 className='text-xl font-medium text-zinc-900'>${totalPrice}</h2>
                    </div>

                    <div className='text-center py-4'>
                        <h2 onClick={handlePayment} 
                        className='text-lg font-medium text-white bg-linear-to-r from-[#4f39f6] to-[#9514fa] py-3 rounded cursor-pointer'>
                            Proceed To Checkout
                            </h2>
                    </div>
                </div>
                </>
           
         }
              
        </div>
    );
};

export default Cart;