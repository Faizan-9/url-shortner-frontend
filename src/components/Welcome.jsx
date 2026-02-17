import React, { useEffect } from "react";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../shared/Navbar";
import logo from "../assets/image.png";

const Welcome = () => {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      const refreshToken = localStorage.getItem("refresh_token");
      const res = await axios.post(
        "https://url-shortner-backend-production-e0f4.up.railway.app/api/auth/logout",
        {
          refresh_token: refreshToken,
        },
      );
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");
      toast.success(res.data.message);
      navigate("/signin");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };
  const getDataFromLocal = () => {
    const data = localStorage.getItem("user");
    if (data) {
      return JSON.parse(data);
    }
  };
  useEffect(() => {
    getDataFromLocal();
  }, []);

  return (
    <>
      <div className="flex items-center justify-center h-screen">
        <div className="mt-20 relative flex w-80 flex-col rounded-xl bg-[#f1f7fe] bg-clip-border text-gray-700 shadow-md">
          <div className="relative mx-4 -mt-6 h-40 overflow-hidden rounded-xl bg-blue-gray-500 bg-clip-border text-white shadow-lg shadow-blue-gray-500/40 bg-lineart-to-r from-blue-500 to-blue-700 "></div>
          <div className="p-6">
            <h5
              h5
              className="mb-2 block font-sans text-xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased"
            >
              Hi {getDataFromLocal()?.name}
            </h5>
            <p className="block font-sans text-base font-normal leading-relaxed text-inherit antialiased">
              Welcome Back{" "}
              <span className="font-semibold">{getDataFromLocal()?.name} </span>
              , your email is{" "}
              <span className="font-semibold">{getDataFromLocal()?.email}</span>{" "}
              and your user_id is{" "}
              <span className="font-semibold">
                {getDataFromLocal()?.userId}{" "}
              </span>
            </p>
          </div>
          <div className="p-6 pt-0">
            <button
              onClick={logout}
              data-ripple-light="true"
              type="button"
              className="select-none rounded-lg bg-[#0066ff] py-3 px-6 text-center align-middle font-sans text-xs font-bold uppercase text-white shadow-md shadow-blue-500/20 transition-all hover:shadow-lg hover:shadow-blue-500/40 hover:bg-[#005ce6] focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Welcome;
