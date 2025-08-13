import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import side from "../assets/img/login11.jpg"
import { setuser } from "../features/addCart";

const LoginPage = () => {
  const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleSubmit = () => {
    console.log("Username:", username);
    console.log("Email:", mail);
    if (mail && password && username) {
      if (password.length > 6) {
        navigate("/home");
        dispatch(setuser(username));
        toast.success(`Logged successfully ${username}`);
      } else {
        toast.error("Password must be at least 6 characters long");
        setPassword("");
      }
    } else {
      toast.error("Please fill all fields");
      setMail("");
      setPassword("");
      setUsername("");
    }
  };

  return (
    // <div className="min-h-screen flex justify-center items-center bg-[url(./assets/img/login.jpg)] bg-cover bg-center sm:bg-[url(./assets/img/login.jpg)] p-4">
    //   <div
    //     className="w-full  sm:flex max-w-md p-6 sm:p-10 text-center bg-[white] shadow-2xl text-gray-950"
    //     style={{ boxShadow: "17px 20px 50px 10px black" }}
    //   >
    //     <div>
    //       <img src={side} alt="" />
    //     </div>
    //     <div>
    //     <h1
    //       className="text-4xl sm:text-5xl font-bold pb-8 text-black"
    //       style={{ fontFamily: "Satisfy" }}
    //     >
    //       Login Page
    //     </h1>

    //     <style>{`
    //       ::placeholder {
    //         color: black;
    //         opacity: 1;
    //       }
    //     `}</style>

    //     <div className="space-y-4">
    //       <input
    //         value={username}
    //         onChange={(e) => setUsername(e.target.value)}
    //         type="text"
    //         placeholder="Enter Username"
    //         className="w-full px-4 py-2 border-2 rounded-full text-center shadow-md"
    //       />

    //       <input
    //         value={mail}
    //         onChange={(e) => setMail(e.target.value)}
    //         type="email"
    //         placeholder="Enter Mail I'D"
    //         className="w-full px-4 py-2 border-2 rounded-full text-center shadow-md"
    //       />

    //       <input
    //         value={password}
    //         onChange={(e) => setPassword(e.target.value)}
    //         type="password"
    //         placeholder="Enter Password"
    //         className="w-full px-4 py-2 border-2 rounded-full text-center shadow-md"
    //       />
    //       </div>
    //     </div>

    //     <button
    //       onClick={handleSubmit}
    //       className="mt-6 w-40 py-2 border text-[17px] font-medium text-black hover:bg-rose-200 hover:text-neutral-800 rounded-tr-full rounded-bl-full shadow-md transition"
    //       type="submit"
    //       style={{ boxShadow: "5px 5px 5px 1px black" }}
    //     >
    //       Login
    //     </button>
    //   </div>
    // </div>
<section className="bg-[linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),url('./assets/img/loginbg.jpg')] bg-cover bg-center bg-no-repeat">
  
         <style>{`
          ::placeholder {
             color: white;
            opacity: 1;
            text-size:4px
          }
         `}</style>
  <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
     
      <div className="w-full md:mt-0 sm:max-w-md xl:p-0">
         
          <div className="p-6 space-y-4 border-1 backdrop-grayscale-50 rounded-3xl md:space-y-6 sm:p-8">
              <h1 className="text-xl text-center font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                  Sign in to your account
              </h1>
              <div className="space-y-4 md:space-y-6" action="#">
                  <div>
                      <p  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">User name</p>
                      <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}  id="username" placeholder="Enter Username" className="bg-[#ffffff16] border  text-[#ffffff] rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 " required=""/>
                  </div>
                  <div>
                      <p  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</p>
                      <input value={mail}  onChange={(e) => setMail(e.target.value)} type="email"  id="email" className="bg-[#ffffff16] text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 " placeholder="name@company.com" required=""/>
                  </div>
                  <div>
                      <p  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</p>
                      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}  id="password" placeholder="••••••••" className="bg-[#ffffff16] text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 " required=""/>
                  </div>
                  <div className="flex items-center justify-between">
                      <div className="flex items-start">
                          <div className="flex items-center h-5">
                            <input id="remember" type="checkbox" className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800" required=""/>
                          </div>
                          <div className="ml-3 text-sm">
                            <label for="remember" className="text-gray-500 dark:text-gray-300">Remember me</label>
                          </div>
                      </div>
                      <a href="#" className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-500">Forgot password?</a>
                  </div>
                  <button onClick={handleSubmit} className="w-full text-white bg-grey-900 hover:bg-blue-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center">Sign in</button>
                  <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                      Don’t have an account yet? <a href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-500">Sign up</a>
                  </p>
              </div>
          </div>
      </div>
  </div>
</section>
  );
};

export default LoginPage;
