import React from "react";
import Navbar from "../shared/Navbar";
import logo from "../assets/image.png";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  
  const navigate = useNavigate();

  const handleGetStarted = () => {
    const token = localStorage.getItem("access_token");

    if(token){
      navigate("/UrlGenerator")
    }else{
      navigate("/signup")
    }
  }
    return (
    <>
      <div className="max-w-5xl mx-auto h-screen p-8 md:p-5 m-20">
        <div className="flex items-center justify-center">
          
        </div>
        <div className="text-center bg-[#e0ecfb] p-8 rounded-3xl">
          <div className="flex justify-center mb-6">
            <img
              src={logo}
              alt="Shortify Logo"
              className="w-24 h-24 rounded-2xl shadow-lg object-contain bg-white p-2"
            />
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-800 leading-tight">
            Short links. <span className="text-[#0066ff]">Fast Redirect.</span>
          </h1>

          <p className="mt-4 text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            Shortify helps you transform long, ugly URLs into clean, memorable
            links that are easy to share and track.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button 
            onClick= {handleGetStarted}
              className="px-8 py-3 rounded-xl bg-[#0066ff] text-white font-medium hover:bg-blue-700 transition shadow-md hover:shadow-lg"
            >
              Get Started
            </button>
            <Link
              to="/login"
              className="px-8 py-3 rounded-xl bg-white border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition shadow-sm hover:shadow"
            >
              View Demo
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white to-blue-50 shadow-md hover:shadow-lg transition-all border border-blue-100/50">
            <h3 className="text-lg font-semibold text-gray-800">
              Lightning Fast
            </h3>
            <p className="mt-2 text-gray-500 text-sm">
              Generate short links instantly with optimized performance.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all border border-blue-100/50">
            <h3 className="text-lg font-semibold text-gray-800">
              Secure & Reliable
            </h3>
            <p className="mt-2 text-gray-500 text-sm">
              Your links are safe, stable, and always accessible.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all border border-blue-100/50">
            <h3 className="text-lg font-semibold text-gray-800">
              Clean & Minimal
            </h3>
            <p className="mt-2 text-gray-500 text-sm">
              Simple design focused on usability and clarity.
            </p>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-gray-200 p-10">
          <p className="text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Shortify • Simple • Fast • Elegant
          </p>
        </div>
      </div>
    </>
  );
}

export default Home;
