import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full bg-white py-4 px-10 flex items-center justify-between">
      
      {/* Logo */}
      <img
        src="src/images/Mask group.png"
        alt="Go n Glow"
        className="h-10"
      />

      {/* Center Menu */}
      <div className="bg-white shadow-md rounded-full px-10 py-3 flex gap-10 text-sm font-medium">
        <NavLink
          to="/salons"
          className="text-gray-700 hover:text-yellow-500"
        >
          SALONS
        </NavLink>

        <NavLink
          to="/offers"
          className="text-gray-700 hover:text-yellow-500"
        >
          OFFERS
        </NavLink>

        <NavLink
          to="/partner"
          className="text-gray-700 hover:text-yellow-500"
        >
          BE A PARTNER
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? "text-yellow-500 border-b-2 border-yellow-500 pb-1"
              : "text-gray-700 hover:text-yellow-500"
          }
        >
          CONTACT US
        </NavLink>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI9lRck6miglY0SZF_BZ_sK829yiNskgYRUg&s"
          alt="User"
          className="h-10 w-10 rounded-full object-cover"
        />
        <span className="text-sm font-medium cursor-pointer">
          ENG / AR
        </span>
      </div>
    </nav>
  );
};

export default Navbar;
