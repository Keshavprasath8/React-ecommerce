import React, { useEffect, useState } from 'react'
import cart from "../assets/img/cart1.gif";
import { Link } from 'react-router-dom';
 import { useDispatch } from 'react-redux';
 import { cartto } from '../features/addCart';
 import { toast } from 'react-hot-toast';
import { div } from 'framer-motion/client';


const Cate = () => {
    const dispatch = useDispatch();
    const [data, setData] = useState([]);
    const [data1, setData1] = useState([]);
    const [store, setStore] = useState("mobile");
    const [hoverId, setHoverId] = useState(null);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://fakestoreapi.in/api/products/category');
                const result = await response.json();
                console.log(result);
                setData(result.categories);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        }
        fetchData()
    }, [])

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch(`https://fakestoreapi.in/api/products/category?type=${store}`);
                const result = await res.json();
                setData1(result.products || []);
            } catch (error) {
                console.error('Error fetching products:', error);
                setData1([]);
            }
        };
        fetchProducts();
    }, [store]);
   const handle = (item) => {
   dispatch(cartto({
     id: item.id,
     image: item.image,
     price: item.price,
   }));
  toast.success(`${item.title.length > 30 ? item.title.substring(0, 15) + "..." : item.title} added to cart!`);
    };

    return (
        <div className='px-5 sm:px-10'>
        <div className="w-full bg-[#efefef6c]  shadow-2xl mt-5 rounded-4xl font-[Oswald] px-5 sm:px-15 mx-auto py-8">
           {/* <div className='bg-[#b0d952] w-full rounded-full py-5'  style={{ fontFamily: 'Playwrite AU QLD' }}> 
                 <marquee className="textShadow mx-auto font-extrabold w-full px-5 text-[20px] sm:text-[50px] bg-clip-text text-[#052a75] border-0 rounded-full text-center " behavior="scroll" direction="left">TAKE A LOOK !!!</marquee>
           </div> */}

<style>
    {
        `
        .textShadow {
            text-shadow: 2px 2px 5px #000000;
        }
            .textShadow1{
               text-shadow: 2px 2px 5px #000000;
            }
        `
    }
</style>
       <p className="text-[20px] textShadow1  sm:text-[60px] w-auto  font-bold mb-4 text-center text-[#ff5389]">Here are the <span className='capitalize'>{store}</span> products we have for you! <br /></p>
            <div className='flex mb-5 w-fit'>
               <div className='flex gap-1 rounded-full px-2 py-1 sm:px-5 bg-white items-center' >
                    <h2 className=" text-[20px] sm:text-[40px] text-[#000971] font-bold mb-1 sm:mb-2 ">Categories</h2>
                <select value={store} onChange={(e) => setStore(e.target.value)} className="ml-auto text-xl bg-[#000971] border-0 font-semibold py-1 sm:py-2 px-4 hover:border-0 rounded-2xl text-[white] mb-0 capitalize" id="">
                    {data.map((item, index) => (
                        <div key={index} className='bg-slate-400 text-[15px] sm:text-[20px] rounded-4xl'>
                            <option value={item} key={index} className='capitalize '>{item}</option>
                        </div>
                    ))}
                
                </select>
               </div>
            </div>
                <div className="carousel rounded-3xl bg-[#fcca50]  py-5 px-5 w-full">
                    <div className="carousel-item">
                        <div className='flex gap-10 px-5'>
                            {/* <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center'> */}
                            {data1.map((item) => (

                                <div key={item.id} className=' rounded-[25px] shadow-lg p-4 w-[13rem] sm:w-full max-w-xs transition-transform duration-300 hover:scale-105 bg-[#dad8d8]  hover:bg-[#b4b4b4] sm:bg-[#fffffffa] sm:hover:bg-[#b4b4b4]'>
                                    <img src={item.image} alt={item.title} className='h-60 w-full shadow-xl rounded-[25px] mb-4' />

                                    <Link to={`/products/${item.id}`}>
                                        <h2 className='text-lg font-semibold text-center text-black mb-2'>
                                            {item.title.length > 40 ? item.title.substring(0, 40) + "..." : item.title}
                                        </h2>
                                    </Link>

                                    <h3 className='text-md text-center text-black mb-4'>Price: ${item.price}</h3>

                                    <button
                                        className='w-full flex items-center justify-center gap-2 py-2 border-0 border-black rounded-full bg-[#0e195cd6] text-white text-xl hover:bg-gray-100 hover:text-black transition-all duration-300'
                                        onMouseEnter={() => setHoverId(item.id)}
                                        onMouseLeave={() => setHoverId(null)}
                                        onClick={() => handle(item)}
                                    >
                                        {hoverId === item.id ? (
                                            <>
                                                <img src={cart} alt="cart" className='w-7 p-0 h-7' />
                                                Add to Cart
                                            </>
                                        ) : (
                                            "Add to Cart"
                                        )}
                                    </button>

                                </div>


                            ))}
                        </div>
                    </div>
                </div>

            
        </div>


    </div>
    )
}

export default Cate