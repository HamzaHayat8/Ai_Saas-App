import React from "react";
import { Link, Outlet } from "react-router-dom";
import { assets } from "../assets/assets";
import { useUser } from "@clerk/clerk-react";
import NavLinkss from "../components/Dashboard/NavLink";

function Layout() {
  const { user } = useUser();

  return (
    <>
      <div className="px-4 md:px-8 border-b bg-white border-gray-300 py-3 transition-all duration-300">
        <Link to="/">
          <img className="h-9" src={assets.logo} alt="logo" />
        </Link>
      </div>
      <div className="flex">
        <div className="md:w-64 w-16 border-r h-[578px] bg-white  text-base px-4 border-gray-300 pt-4 flex flex-col transition-all duration-300">
          <div className="h-13 w-13 mx-auto rounded-full  flex items-center justify-center">
            <img
              src={user?.imageUrl}
              alt="avatar"
              className="object-cover rounded-full"
            />
          </div>
          <p className="text-center">{user?.fullName}</p>
          <NavLinkss user={user} />
        </div>
        <Outlet />
      </div>
    </>
  );
}

export default Layout;
