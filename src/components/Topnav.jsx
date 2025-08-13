import React from 'react'
import { useLocation,useNavigate } from 'react-router-dom';


const Topnav = () => {
        const { state } = useLocation();

        if (!state) {
            return null;
        }


  return (

    <p style={{ boxShadow:" 15px 0px 20px black" }} className='font-light text-center z-20 text-[28px]'>Welcome {state.name} ! </p>
  
  )
}

export default Topnav