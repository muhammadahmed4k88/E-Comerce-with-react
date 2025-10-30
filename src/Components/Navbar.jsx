// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";
import Icon from "./Icon";
import Logo from "./Logo"; 

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center bg-blue-900 p-4 text-white">
      {/* 🔹 Left side: Logo */}
      <div className="flex items-center gap-2">
        <Logo />
      </div>

      {/* 🔹 Center: Links */}
      <div className="flex gap-8 items-center text-lg font-bold">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive
              ? "font-semibold underline text-yellow-300"
              : "hover:text-gray-200"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive
              ? "font-semibold underline text-yellow-300"
              : "hover:text-gray-200"
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? "font-semibold underline text-yellow-300"
              : "hover:text-gray-200"
          }
        >
          Contact
        </NavLink>
      </div>

      {/* 🔹 Right side: Cart Icon */}
      <div>
        <Icon />
      </div>
    </nav>
  );
}
