import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import Logo from "../../assets/AppImage/logo.png";
import GithubLogo from "../../assets/Images/GithubLogo.png";
import Loading from "../Loading/Loading";
const NavBar = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleNavClick = (e, path) => {
    e.preventDefault(); 
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate(path); 
    }, 500);
  };

  const links = (
  <>
    <NavLink to={"/"} onClick={(e) => handleNavClick(e, "/")}>
      {({ isActive }) => (
        <li
          className={`menu menu-horizontal px-1 font-semibold transition-all duration-300 ${
            isActive
              ? "bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent underline underline-offset-4 decoration-[#632EE3]"
              : "text-gray-500"
          }`}
        >
          Home
        </li>
      )}
    </NavLink>
    <NavLink to={"/app"} onClick={(e) => handleNavClick(e, "/app")}>
      {({ isActive }) => (
        <li
          className={`menu menu-horizontal px-1 font-semibold transition-all duration-300 ${
            isActive
              ? "bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent underline underline-offset-4 decoration-[#632EE3] "
              : "text-gray-500"
          }`}
        >
          Apps
        </li>
      )}
    </NavLink>
    <NavLink to={"/installed"} onClick={(e) => handleNavClick(e, "/installed")}>
      {({ isActive }) => (
        <li
          className={`menu menu-horizontal px-1 font-semibold transition-all duration-300 ${
            isActive
              ? "bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent underline underline-offset-4 decoration-[#632EE3]"
              : "text-gray-500"
          }`}
        >
          Installation
        </li>
      )}
    </NavLink>
  </>
);
  const handleContributeClick = () => {
    window.open('https://github.com/0xzahed');
  };
  return (
    <div className="w-full mx-auto">
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <span className="flex justify-center items-center lg:pl-20 md:pl-20 pl-10">
            <img className="h-10 w-10" src={Logo} alt="" />
            HERO.IO
          </span>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end space-x-2 lg:pr-20 md:pr-20 pr-10">
          <button onClick={handleContributeClick} className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] p-6 rounded-lg text-white">
            <img src={GithubLogo} alt="" />
            Contribute
          </button>
        </div>
      </div>
      
      {/* Loading */}
      {isLoading && <Loading />}
    </div>
  );
};

export default NavBar;
