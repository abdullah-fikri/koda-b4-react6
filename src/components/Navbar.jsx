import React from "react";
import { useNavigate } from "react-router-dom";

export const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="flex flex-col md:flex-row justify-between items-center px-5 md:px-10 py-4 border-b-[2px] md:border-b-[5px] gap-3 md:gap-0">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-6 w-full md:w-auto">
        <h1
          className="font-bold text-3xl md:text-4xl cursor-pointer"
          onClick={() => navigate("/")}
        >
          Medium
        </h1>
        <div className="w-full md:w-auto bg-[#F9F9F9] rounded-full px-3 py-2 md:py-1">
          <form action={"/searchPage"}>
            <input
              name="q"
              type="text"
              className="w-full border-none outline-none bg-transparent text-sm md:text-base"
              placeholder="Search"
              autoComplete="off"
            />
          </form>
        </div>
      </div>

      <ul className="flex flex-row flex-wrap items-center gap-3 md:gap-10 text-gray-400 mt-2 md:mt-0">
        <li className="hover:text-black cursor-pointer text-sm md:text-base">
          Write
        </li>
        <li
          className="bg-green-700 rounded-full text-white px-3 py-1 cursor-pointer hover:bg-green-900 text-sm md:text-base"
          onClick={() => navigate("/pages-error")}
        >
          Sign up
        </li>
        <li className="hover:text-black cursor-pointer text-sm md:text-base">
          Sign In
        </li>
      </ul>
    </nav>
  );
};
