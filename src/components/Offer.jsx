import React, { useState, useEffect } from 'react';
import "../assets/product.css";
import Navbar from './Navbar';
import { useDispatch } from 'react-redux';
import { cartto } from '../features/addCart';
import { toast } from 'react-hot-toast';
import { Link, useLocation } from 'react-router-dom';
import Footer from './Footer';
import cart from "../assets/img/cart1.gif";

const OfferPage = () => {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [hoverId, setHoverId] = useState(null);
  const { state } = useLocation();

  const fetchData = async () => {
    try {
      const response = await fetch('https://fakestoreapi.in/api/products');
      const result = await response.json();
      setData(result.products);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handle = (item) => {
    dispatch(cartto({
      id: item.id,
      image: item.image,
      price: item.price,
    }));
    toast.success(`${item.title.length > 30 ? item.title.substring(0, 15) + "..." : item.title} added to cart!`);
  };

  return (
    <div className='overflow-hidden fetch'>
      <style>
        {`.fetch{
            background: linear-gradient(to right, #ffecd2, #fcb69f);
          }
          .offer-badge {
            position: absolute;
            top: 10px;
            left: 10px;
            background: red;
            color: white;
            padding: 5px 10px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: bold;
          }
        `}
      </style>

      <Navbar />
      
      {/* Offer banner */}
      <div className="bg-yellow-400 text-center py-3 font-bold text-lg tracking-wide shadow-md">
        🎉 Big Sale! Up to 70% Off – Limited Time Only 🎉
      </div>

      <div className='grid grid-cols-1 mt-10 lg:grid-cols-3 xl:grid-cols-3 w-full gap-8 px-6 py-6'>
        {data.map((item) => {
          const oldPrice = (item.price + (item.price * item.discount / 100)).toFixed(2);
          return (
            <div className='flex justify-center' key={item.id}>
              <div className='relative bg-white shadow-lg rounded-3xl overflow-hidden border hover:shadow-2xl transition'>
                {/* Discount Badge */}
                {item.discount > 0 && (
                  <div className="offer-badge">
                    {item.discount}% OFF
                  </div>
                )}

                {/* Product Image */}
                <div className='flex justify-center p-4'>
                  <img
                    className="w-[250px] h-[250px] object-cover transition-transform duration-300 hover:scale-90 cursor-pointer"
                    src={item.image}
                    alt={item.title}
                  />
                </div>

                {/* Product Details */}
                <div className='p-4 text-center'>
                  <Link to={`/products/${item.id}`}>
                    <h2 className='font-semibold text-lg text-gray-800 hover:text-black'>
                      {item.title.length > 50 ? item.title.substring(0, 40) + "..." : item.title}
                    </h2>
                  </Link>
                  <p className='text-gray-500 mt-1'>Category: {item.category}</p>
                  
                  <div className='mt-3'>
                    <p className='text-gray-400 line-through text-sm'>${oldPrice}</p>
                    <p className='text-red-600 font-bold text-2xl'>${item.price}</p>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => handle(item)}
                    onMouseEnter={() => setHoverId(item.id)}
                    onMouseLeave={() => setHoverId(null)}
                    className='mt-4 bg-[#052a75] mx-auto hover:text-black border-2 rounded-xl w-[200px] h-[48px] flex items-center justify-center gap-2 text-lg font-medium hover:bg-gray-50 hover:border-black transition'
                  >
                    {hoverId === item.id ? (
                      <div className='flex justify-center items-center'>
                        <img src={cart} alt="cart" className="w-8 h-8" />
                        <span>Add to Cart</span>
                      </div>
                    ) : (
                      "Add to Cart"
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Footer />
    </div>
  );
};

export default OfferPage;
