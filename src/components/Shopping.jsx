import React, { useState } from 'react'
import "../assets/product.css"
import { useEffect } from 'react';
import Navbar from './Navbar';
import { useDispatch } from 'react-redux';
import { cartto } from '../features/addCart';
import { toast } from 'react-hot-toast';
import { Link, useLocation } from 'react-router-dom';
import Footer from './Footer';
import cart from "../assets/img/cart1.gif"
 import { motion, useScroll } from "framer-motion";
 

const FetchPage = () => {
const { state } = useLocation();

  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [hoverId1, setHoverId1] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const[title,setTitle]=useState("")
   const[image,setimage]=useState("")
    const[price,setprice]=useState(0)
     const[description,setdescription]=useState("")
   const { scrollYProgress } = useScroll();

  const fetchData = async () => {
    try {
      const response = await fetch('https://fakestoreapi.in/api/products');
      const result = await response.json();
      setData(result.products);
      console.log(result);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  const addData = async(e)=>{
 e.preventDefault();
      fetch("https://fakestoreapi.in/api/products", {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    id:id+1,
    title: title,
    image: image,
   description:description,
    Price:price
  })
})  
  }


  useEffect(() => {
    fetchData();
    addData();
  }, [])


  const handle = (item) => {
    dispatch(cartto({
      id: item.id,
      image: item.image,
      price: item.price,
    }));
    toast.success(`${item.title.length > 30 ? item.title.substring(0, 15) + "..." : item.title} added to cart!`);
  };

const save=()=>{
  setTitle(title)
  setdescription(description)
  setimage(image)
  setprice(price)
  console.log(title,description,price)
}

  return (
    <div className='overflow-hidden fetch'>
      <style>
        {`.fetch{
            background: #b0d952;
            height: full;
            }
          
        `}
      </style>
           <Navbar  />
                 <motion.div
        className="progress-bar"
        style={{ scaleX: scrollYProgress }}
      />

        <div className=' flex flex-wrap gap-10 mt-17 px-5 py-5  justify-center items-center'>
          {/* <button 
                               
                              className='font-normal bg-[#052a75] border-2 rounded-2xl mt-2 px-3 py-1 text-[15px] transition-all duration-300 ease-in-out hover:bg-gray-50 hover:border-black hover:text-black'
                              style={{transform: "scale(1.10)", width: "160px",height: "40px",display: "flex",justifyContent: "center",alignItems: "center",gap: "6px"}}
                              onMouseEnter={() => setHoverId1()}
                              onMouseLeave={() => setHoverId1(null)}
                             >
                              { (<><img src={cart} alt="cart" className="w-5 h-5" /><span>Add Product</span></>) && ("Add Product")}
                          </button> */}

                          
  <div className="p-5">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="block text-white bg-blue-700 hover:bg-blue-800 
                   focus:ring-4 focus:outline-none focus:ring-blue-300 
                   font-medium rounded-lg text-sm px-5 py-2.5 text-center"
      >
        Add Product
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed top-0 left-0 right-0 z-50 w-full h-full flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700 w-full max-w-md">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 md:p-5 border-b border-gray-200 dark:border-gray-600">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Create New Product
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 
                           rounded-lg text-sm w-8 h-8 flex items-center justify-center 
                           dark:hover:bg-gray-600 dark:hover:text-white"
              >
                ✖
              </button>
            </div>

            {/* Modal Body */}
            <form className="p-4 md:p-5">
              <div className="grid gap-4 mb-4 grid-cols-2">
                <div className="col-span-2">
                  <label
                    htmlFor="name"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={title}
                    placeholder="Type product name"
                    required onChange={(e)=>setTitle(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                               focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
                               dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label
                    htmlFor="price"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Price
                  </label>
                  <input
                    type="number"
                    id="price"
                    placeholder="$2999"
                     value={price}
                    required onChange={(e)=>setprice(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                               focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
                               dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                  />
                </div>
              
                <div className="col-span-2">
                  <label
                    htmlFor="description"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Product Description
                  </label>
                  <textarea
                    id="description"
                     value={description}
                    rows="4"  onChange={(e)=>setdescription(e.target.value)}
                    placeholder="Write product description here"
                    className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg 
                               border border-gray-300 focus:ring-blue-500 focus:border-blue-500 
                               dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                  ></textarea>
                </div>
              </div>
              <button
                type="submit" onClick={save}
                className="text-white inline-flex items-center bg-blue-700 hover:bg-blue-800 
                           focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium 
                           rounded-lg text-sm px-5 py-2.5 text-center"
              >
                ➕ Add new product
              </button>
            </form>
          </div>
        </div>
      )}
    </div>

          { data.map( (item, index) => {
            return (
              <div className='flex ' key={index}>
                <div className='contain  w-fit' key={index}>
                  <div className='card 'style={{background: "white"}} id='card'>
                    <div >
                      <img className='imge' id='imge' src={item.image} alt="ime" />
                      <Link className='text-decoration-none ' to={`/products/${item.id}`}><h2 className='title ' id='cnt' style={{ width: "fit-content" }}> {item.title.length > 30 ? item.title.substring(0, 15) + "..." : item.title} </h2></Link>
                    </div>
                    <div id='cnt'>
                      <h3 className='fs-6 text-black'>Price $ : {item.price}</h3>
                         <button 
                              key={item.id} id={`btn-${item.id}`}
                              className={`font-normal bg-[#052a75] border-2 rounded-2xl mt-2 px-3 py-1 text-[15px] transition-all duration-300 ease-in-out hover:bg-gray-50 hover:border-black hover:text-black`}
                              style={{transform: "scale(1.10)", width: "160px",height: "40px",display: "flex",justifyContent: "center",alignItems: "center",gap: "6px"}}
                              onMouseEnter={() => setHoverId1(item.id)}
                              onMouseLeave={() => setHoverId1(null)}
                              onClick={() => handle(item)}>
                              {hoverId1 === item.id ? (<><img src={cart} alt="cart" className="w-5 h-5" /><span>Add to Cart</span></>) : ("Add to Cart")}
                          </button>
                    </div>
                  </div>
                </div>
              </div>
             ) } ) }
        </div>

      <Footer />
    </div>
  )
}

export default FetchPage