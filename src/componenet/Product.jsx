// src/Product.js
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux'; //  correct import
import { addToCart } from '../Futures/cartslice/Cartslice'; // correct path

const Product = () => {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch(); // get dispatch function

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((result) => {
        setProducts(result);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item)); //  dispatch action
  };

  return (
    <div className='max-w-7xl mx-auto py-10 px-6 mt-8'>
      <h2 className='text-2xl text-green-600 font-semibold mb-4'>Product Cart</h2>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-7'>
        {products.map((item) => (
          <div
            key={item.id}
            className='bg-white shadow rounded-lg p-4 hover:shadow-lg h-[320px] transition'
          >
            <img
              src={item.image}
              className='h-40 rounded object-contain w-full'
              alt={item.title}
            />
            <h3 className='mt-2 font-medium text-gray-700'>
              {item.title.slice(0, 30)}...
            </h3>
            <p className='text-green-600 font-bold'>${item.price}</p>
            <button
              className='mt-2 w-full bg-purple-500 text-white py-1 rounded hover:bg-purple-600'
              onClick={() => handleAddToCart(item)} //  correct usage
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
