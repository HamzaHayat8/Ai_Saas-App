import React, { useState } from "react";
import { assets } from "../assets/assets";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";

function Navebar() {
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const [open, setOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
      {/* Desktop Menu */}
      <img src={assets.logo} alt="" />
      <div className="hidden sm:flex items-center gap-8">
        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={() => openSignIn()}
            className="cursor-pointer flex gap-2 px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
          >
            Get Started
            <img src={assets.arrow_icon} alt="" />
          </button>
        )}
      </div>

      <button
        onClick={() => (open ? setOpen(false) : setOpen(true))}
        aria-label="Menu"
        className="sm:hidden"
      >
        {/* Menu Icon SVG */}
        <svg
          width="21"
          height="15"
          viewBox="0 0 21 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="21" height="1.5" rx=".75" fill="#426287" />
          <rect x="8" y="20" width="13" height="1.5" rx=".75" fill="#426287" />
          <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
        </svg>
      </button>

      {/* Mobile Menu */}
      <div
        className={`${
          open ? "flex" : "hidden"
        } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden`}
      >
        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={() => openSignIn()}
            className="cursor-pointer flex gap-2 px-6 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
          >
            Get Started
            <img src={assets.arrow_icon} alt="" />
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navebar;
