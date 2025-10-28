import { NavLink } from "react-router-dom";
import {
  SquarePen,
  Hash,
  Image,
  Eraser,
  Scissors,
  FileText,
  House,
  User,
  LogOut,
} from "lucide-react";
import { Protect, useClerk } from "@clerk/clerk-react";

function NavLinkss({ user }) {
  const { signOut, openUserProfile } = useClerk();

  const sidebarLinks = [
    { name: "Dashboard", path: "/dashboard", icon: <House /> },
    { name: "Write Article", path: "/article", icon: <SquarePen /> },
    { name: "Blog Titles", path: "/blog", icon: <Hash /> },
    { name: "Generate Images", path: "/generateImg", icon: <Image /> },
    { name: "Background Removal", path: "/bgRemoval", icon: <Eraser /> },
    { name: "Remove Object", path: "/removeObject", icon: <Scissors /> },
    { name: "Review Resume", path: "reviewResume", icon: <FileText /> },
    { name: "Community", path: "/community", icon: <User /> },
  ];

  return (
    <>
      <div className="mt-2 flex-1">
        {sidebarLinks.map((link) => (
          <NavLink
            to={link?.path}
            key={link?.name}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 mb-1 rounded-md hover:bg-gray-200 transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-[#3C81F6] to-[#9234EA] text-white"
                  : ""
              }`
            }
          >
            {link?.icon}
            {link?.name}
          </NavLink>
        ))}
      </div>
      <div
        onClick={() => openUserProfile()}
        className="border-t border-gray-300   flex  justify-between items-center"
      >
        <img className="h-9 w-9 rounded-full" src={user?.imageUrl} alt="" />
        <div>
          <p>{user?.fullName}</p>
          <p>
            <Protect plan="premium" fallback="Free">
              Premium
            </Protect>
            Plan
          </p>
        </div>

        <LogOut className="cursor-pointer" onClick={() => signOut()} />
      </div>
    </>
  );
}

export default NavLinkss;
