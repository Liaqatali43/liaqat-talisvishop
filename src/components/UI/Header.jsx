import React from "react";

import { FaCartShopping } from "react-icons/fa6";

import { NavLink } from "react-router-dom";

import { useSelector } from "react-redux";

const Header = () => {
  const cartSelector = useSelector((state) => state.cart.items);

  return (
    <main className="h-20 border sticky top-0 right-0 left-0 bg-white">
      <header className="w-[90%] h-16 items-center  mx-auto grid grid-cols-2  ">
        <NavLink to="/" className="w-44">
          <h2 className="text-3xl font-bold ">TalisviShop</h2>
        </NavLink>

        <nav className="flex items-center justify-end gap-5 text-xl font-semibold ">
          <NavLink to="/" className=" hover:underline">
            Home
          </NavLink>

          <NavLink to="/product" className=" hover:underline">
            Product
          </NavLink>

          <div className="relative ">
            <NavLink to="/cart">
              <FaCartShopping className="h-8 w-8" />
              <span className="w-6 h-6 absolute -top-1 -right-4 flex justify-center items-center text-sm bg-red-300   rounded-full">
                {cartSelector.length > 0 ? cartSelector.length : 0}
              </span>
            </NavLink>
          </div>
        </nav>
      </header>
    </main>
  );
};

export default Header;
