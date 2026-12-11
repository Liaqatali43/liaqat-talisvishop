import React from "react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-white">
      <main className="w-[90%] mx-auto py-9">
        <div className="grid grid-cols-5 border-b-slate-300 ">
          <section className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold">TalisviShop</h2>
            <p className="text-gray-400">
              Your one-stop shop for the latest tech products and gadgets.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">Shop</h2>
            <ul className="text-gray-400">
              <li>
                <NavLink to="/product" className="hover:text-white">
                  All Products
                </NavLink>
              </li>
              <li>
                <NavLink to="/product" className="hover:text-white">
                  New Arrivals
                </NavLink>
              </li>
              <li>
                <NavLink to="/product" className="hover:text-white">
                  Best Sellers
                </NavLink>
              </li>
            </ul>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">Shop</h2>
            <ul className="text-gray-400">
              <li>
                <NavLink to="/product" className="hover:text-white">
                  All Products
                </NavLink>
              </li>
              <li>
                <NavLink to="/product" className="hover:text-white">
                  New ArrivalsBest SellersBest SellersBest Sellers Best
                  SellersBest Sellers
                </NavLink>
              </li>
              <li>
                <NavLink to="/product" className="hover:text-white">
                  Best Sellers
                </NavLink>
              </li>
            </ul>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">Shop</h2>
            <ul className="text-gray-400">
              <li>
                <NavLink to="/product" className="hover:text-white">
                  All Products
                </NavLink>
              </li>
              <li>
                <NavLink to="/product" className="hover:text-white">
                  New Arrivals
                </NavLink>
              </li>
              <li>
                <NavLink to="/product" className="hover:text-white">
                  Best SellersBest SellersBest Sellers Best SellersBest Sellers
                </NavLink>
              </li>
            </ul>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">Shop</h2>
            <ul className="text-gray-400">
              <li>
                <NavLink to="/product" className="hover:text-white">
                  All Products
                </NavLink>
              </li>
              <li>
                <NavLink to="/product" className="hover:text-white">
                  New ArrivalsBest SellersBest SellersBest Sellers Best
                  SellersBest Sellers
                </NavLink>
              </li>
              <li>
                <NavLink to="/product" className="hover:text-white">
                  Best Sellers
                </NavLink>
              </li>
            </ul>
          </section>
        </div>

        <div className="flex justify-center items-center py-10">
          <p>© 2026 ShopHub. All rights reserved.</p>
        </div>
      </main>
    </footer>
  );
};

export default Footer;
