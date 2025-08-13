import React, { useState, useEffect } from 'react';
import "../assets/product.css";
import Navbar from './Navbar';
import { useDispatch } from 'react-redux';
import { cartto } from '../features/addCart';
import { useParams } from 'react-router-dom';
import cart from "../assets/img/cart1.gif";
import toast from 'react-hot-toast';
import Cate2 from './Cate2';

const FetchPage = () => {
  const [data, setData] = useState([]);
  const [hoverId, setHoverId] = useState(null);
  const[store,setStore]=useState("")
  const { id } = useParams();
  const dispatch = useDispatch();

  const fetchData = async () => {
    try {
      const response = await fetch(`https://fakestoreapi.in/api/products/${id}`);
      const result = await response.json();
      setData([result.product]);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddToCart = (item) => {
    dispatch(cartto({
      id: item.id,
      image: item.image,
      price: item.price,
    }));
    toast.success(
      `${item.title.length > 30 ? item.title.substring(0, 15) + "..." : item.title} added to cart!`
    );
  };

  return (
    <div className="bg-[#052a75] min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 pt-25">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center md:items-start gap-10 bg-white/60 rounded-3xl shadow-lg p-6"
          >
            {/* Product Image */}
            <div className="flex-shrink-0">
              <img
                className="rounded-2xl max-w-[300px] object-contain"
                src={item.image}
                alt="product"
              />
            </div>

            {/* Product Details */}
            <div className="flex flex-col justify-between gap-6 text-black w-full">
              <div>
                <h3 className="text-3xl font-bold">Title: {item.title}</h3>
                <h3 className="text-2xl font-semibold">Price: ${item.price}</h3>
              </div>

              <button
                key={item.id}
                id={`btn-${item.id}`}
                className="flex items-center justify-center gap-2 font-normal border-0 rounded-2xl bg-gray-600 px-4 py-2 text-white text-sm transition-all duration-300 hover:bg-gray-50 hover:text-black hover:border hover:border-black"
                style={{ width: "160px", height: "40px" }}
                onMouseEnter={() => setHoverId(item.id)}
                onMouseLeave={() => setHoverId(null)}
                onClick={() => handleAddToCart(item)}
              >
                {hoverId === item.id ? (
                  <>
                    <img src={cart} alt="cart" className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </>
                ) : (
                  "Buy Now"
                )}
              </button>

              <div>
                <h3 className="text-4xl font-medium">Description:</h3>
                <p className="mt-2 text-xl leading-relaxed">{item.description}</p>
              </div>
            </div>
          </div>
        ))}

      </div>
      {/* <Cate2/> */}
    </div>
  );
};

export default FetchPage;
