import { useState, useEffect } from "react";

import Home from "./components/Home";
import SignIn from "./Auth/SignIn";
import SignUp from "./Auth/SignUp";
import Welcome from "./components/Welcome";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import UrlGenerator from "./components/UrlGenerator";
import Navbar from "./shared/Navbar";
import logo from "./assets/image.png";
import { toast } from "react-toastify";
import axios from "axios";

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [items, setItems] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (token) {
      setItems([
        { label: "Home", href: "/" },
        { label: "GenerateUrls", href: "/UrlGenerator" },
        { label: "Logout", action: "logout" },
      ]);
    } else {
      setItems([
        { label: "Home", href: "/" },
        { label: "SignUp", href: "/signup" },
        { label: "SignIn", href: "/signin" },
      ]);
    }
  }, [location.pathname]);

  const logout = async () => {
    try {
      const refreshToken = localStorage.getItem("refresh_token");

      await axios.post(
        "https://url-shortner-backend-production-e0f4.up.railway.app/api/auth/logout",
        {
          refresh_token: refreshToken,
        },
      );

      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");

      toast.success("Logged out successfully");

      // 👇 Force full page reload to home
      window.location.href = "/";
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
      <div className="flex justify-center mt-6">
        <Navbar
          logo={logo}
          items={items}
          activeHref={location.pathname}
          onClick={logout}
          className="custom-nav"
          ease="power2.easeOut"
          baseColor="#0066FF"
          pillColor="#D6E6FF"
          hoveredPillTextColor="#EEF4FF"
          pillTextColor="#08224a"
          initialLoadAnimation={false}
        />
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/UrlGenerator" element={<UrlGenerator />} />
      </Routes>
    </>
  );
}

export default App;
