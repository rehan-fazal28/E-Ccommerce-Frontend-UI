// src/components/CartItem.js
import React from 'react';
import { ImCross } from "react-icons/im";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart
} from '../Futures/cartslice/Cartslice'; // import actions

const CartItem = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { cartItems, totalPrice } = useSelector((state) => state.cart);

  return (
    <div className='fixed inset-0 z-50 bg bg-opacity-40 flex justify-center items-center'>
      <div className='bg-white w-full rounded-xl shadow-lg max-w-xl mx-auto p-6 overflow-y-auto max-h-[90vh] relative mx-4'>
        
        {/* Close Button */}
        <button
          onClick={() => navigate("/")}
          className="hover:text-red-500 absolute top-3 right-5"
        >
          <ImCross />
        </button>

        {/* Cart Items */}
        <ul className='divide-y divide-gray-300'>
          {cartItems.length === 0 ? (
            <p className='text-center text-gray-500 py-6'>Cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <li key={item.id} className='flex items-center gap-5 py-4'>
                <img
                  src={item.image}
                  alt={item.title}
                  className='w-16 h-16 object-contain rounded border'
                />
                <div className='flex-1'>
                  <h3 className='font-semibold text-gray-700'>{item.title.slice(0, 40)}...</h3>
                  <p className='text-sm text-gray-500'>${item.price}</p>
                  
                  <div className='flex items-center mt-2 gap-2'>
                    <button
                      onClick={() => dispatch(decrementQuantity(item.id))}
                      className='bg-green-200 rounded hover:bg-green-500 py-1 px-2'
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => dispatch(incrementQuantity(item.id))}
                      className='bg-green-200 rounded hover:bg-green-500 py-1 px-2'
                    >
                      +
                    </button>
                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className='ml-2 text-sm text-red-500'
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <p className='font-bold text-green-500'>
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </li>
            ))
          )}
        </ul>

        {/* Total Section */}
        {cartItems.length > 0 && (
          <div className='mt-6 text-right'>
            <p className='text-lg font-semibold text-gray-800'>
              Total <span className='text-green-500'>: ${totalPrice.toFixed(2)}</span>
            </p>
            <button className='mt-4 bg-green-500 text-white px-6 py-2 rounded hover:bg-green-700 transition'>
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartItem;
