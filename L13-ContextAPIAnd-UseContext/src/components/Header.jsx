import { FaBookOpen, FaMoon, FaSun } from "react-icons/fa";
import { NavLink } from "react-router";
import { useTheme } from "../Context/ThemeContext";



const links = [
  { to: "/", label: "Home", end: true },
  { to: "/shelf", label: "Shelf" },
  { to: "/search", label: "Search" },
  { to: "/add", label: "Add book" },
];

function navClass({ isActive}) {
  return `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive
    ? `bg-indigo-50 text-indigo-700`
    : `text-gray-600 hover:bg-gray-100`
  }`;
}

function Header() {
  const {isDark, toggleTheme} = useTheme()
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto  max-w-5xl flex-wrap items-center justify-between gap-3 px-4 p-4">
        <NavLink to="/" className="flex items-center gap-3 text-2xl font-bold text-indigo-600">
          <FaBookOpen/>
          shelf
        </NavLink>

        <nav className="flex flex-wrap gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={navClass}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
        >
          {isDark ? <FaSun/> : <FaMoon/> }
        </button>
      </div>
    </header>
  );
}


export default Header;
