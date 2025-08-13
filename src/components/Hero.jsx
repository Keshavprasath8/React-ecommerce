import { useEffect } from "react";
import { initFlowbite } from "flowbite";

// import offer1 from "../assets/img/curosal/bo1.jpg"
import offer2 from "../assets/img/curosal/bo6.jpg"
import offer3 from "../assets/img/curosal/bo2.jpg"
import offer4 from "../assets/img/curosal/bo3.jpg"
import offer5 from "../assets/img/curosal/bo4.jpg"
import offer6 from "../assets/img/curosal/bo5.jpg"
import { Link } from "react-router-dom";

export default function OfferCarousel() {
  useEffect(() => {
    initFlowbite(); // Initializes carousel functionality
  }, []);

  return (
    
    <div className="relative px-4 z-0 mt-25 w-full" data-carousel="slide">

      <div className="relative h-56 overflow-hidden rounded-4xl  md:h-96">
        {[offer3,offer2, offer4, offer5, offer6].map((img, index) => (
         <Link to="/offers">
                   <div
            className={`${
              index === 0 ? "block" : "hidden"
            } duration-700 ease-in-out`}
            data-carousel-item
            key={index}
          >
            <img
              src={img}
              className="absolute block w-full object-cover h-full"
              alt={`Slide ${index + 1}`}
            />
          </div>
         </Link>

        ))}
      </div>

      {/* Indicators */}
      <div className="absolute  z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <button
            key={i}
            type="button"
            className="w-3 h-3 rounded-full bg-[#f5f5f5] "
            aria-current={i === 0 ? "true" : "false"}
            aria-label={`Slide ${i + 1}`}
            data-carousel-slide-to={i}
          ></button>
        ))}
      </div>

      {/* Prev button */}
      <button
        type="button"
        className="absolute top-0 left-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
        data-carousel-prev
      >
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full group-hover:bg-white/50 group-focus:ring-4 group-focus:ring-white">
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            viewBox="0 0 6 10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 1 1 5l4 4"
            />
          </svg>
          <span className="sr-only">Previous</span>
        </span>
      </button>

      {/* Next button */}
      <button
        type="button"
        className="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
        data-carousel-next
      >
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full  group-hover:bg-white/50 group-focus:ring-4 group-focus:ring-white">
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            viewBox="0 0 6 10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m1 9 4-4-4-4"
            />
          </svg>
          <span className="sr-only">Next</span>
        </span>
      </button>
    </div>
  );
}
