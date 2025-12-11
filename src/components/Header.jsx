import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/amazon_logo.png";
import { CiLocationOn } from "react-icons/ci";
import SearchIcon from "./SearchIcon";


const Header = () => {
  return (
    <div className="w-full bg-[#0f1111] text-white h-[70px] flex items-center px-4 gap-2">

      {/* LOGO */}
      <Link to="/" className="flex items-center">
        <img src={logo} alt="logo" className="h-18 object-contain" />
      </Link>

      {/* DELIVERY INFO */}
      <div className=" md:flex flex space-x-0.5 justify-center items-center leading-tight cursor-pointer">
        <Link>
         <CiLocationOn className=" font-bold stroke-[1.8]" fontSize={20}/>
        </Link>
        <div className="flex flex-col">
        <span className="text-xs text-white">Delivering to Pithoragarh </span>
        <span className=" font-bold text-1xl text-white hover:underline">
          Update location
        </span>
        </div>
      </div>

      {/* SEARCH BAR */}
     <SearchIcon/>

      {/* RIGHT SECTION */}
      <div className="flex mt-2 items-center gap-6">


         <div className="flex h-[70px] items-center justify-center px-4 py-6">
           <img src="https://img.freepik.com/premium-photo/india-national-fabric-flag_113767-1933.jpg?semt=ais_hybrid&w=740&q=80" className="h-[90%]"  alt="flag"  />
        <select className="mt cursor-pointer font-extrabold" >
        <option >EN</option>
        <option>India</option>
        <option>US</option>
      </select>
         </div>

        {/* Account */}
        <Link to="/login" className="flex text-1xl  font-extrabold flex-col  hover:underline">
          <span className="text-gray-300">Hello, sign in</span>
          <span className="font-semibold text-[13px]">Account & Lists</span>
        </Link>

        {/* Orders */}
        <Link to="/orders" className="flex text-1xl  font-extrabold flex-col hover:underline">
          <span className="text-gray-300">Returns</span>
          <span className="font-semibold text-[13px]">& Orders</span>
        </Link>

        {/* Cart */}
        <Link to="/cart" className="relative flex items-center text-lg">
          🛒
          <span className="absolute -top-3 left-0 bg-yellow-500 text-black rounded-full text-xs px-2">
            0
          </span>
          <span className="text-1xl font-extrabold ">Cart</span>
        </Link>

      </div>
    </div>
  );
};

export default Header;
