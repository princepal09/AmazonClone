import React from 'react'
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = ({ items }) => {
  return (
    <div className="flex items-center gap-4 bg-[#232f3e] text-white px-4 py-2">

      {/* Hamburger Menu */}
      <div className="flex items-center gap-2 cursor-pointer">
        <GiHamburgerMenu size={22} />
        <span className="font-semibold">All</span>
      </div>

      {/* Menu Items */}
      {items.map((elem, index) => (
        <p 
          key={index}
          className="cursor-pointer font-semibold hover:underline "
        >
          {elem.name}
        </p>
      ))}
    </div>
  )
}

export default Navbar
