import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import products from "../data/products.json";
import { TiStarFullOutline } from "react-icons/ti";
import { LuShoppingCart } from "react-icons/lu";

const FeatureProduct = () => {
  const featureProduct = products.filter(
    (product) => product.featured === "true",
  );

  return (
    <main>
      <section className="w-[90%] mx-auto flex flex-col gap-7 my-6">
        <header className="grid grid-cols-2 gap-3 items-center">
          <div className="">
            <h2 className="text-3xl font-semibold mb-2">Featured Product</h2>
            <p className="text-gray-600">Check out our most popular items</p>
          </div>

          <div className="flex justify-end">
            <NavLink to="/product" className="w-30">
              <button className="flex justify-center items-center gap-2">
                View All <FaArrowRight />
              </button>
            </NavLink>
          </div>
        </header>

        <ul className="grid grid-cols-3 gap-5">
          {featureProduct.map((product) => {
            const { id, name, image, price, rating, facts } = product;
            return (
              <li key={id} className=" border-2 ">
                <img src={image} alt={name} className="h-72" />
                <article className="p-5 flex flex-col gap-3">
                  <p className="flex items-center gap-2">
                    <span>
                      <TiStarFullOutline className="text-orange-300 text-xl" />
                    </span>
                    {rating}
                  </p>
                  <p className="text-2xl font-semibold">{name}</p>
                  <p>{facts}</p>

                  <div className="flex justify-between ">
                    <p className="text-xl font-semibold">${price}</p>
                    <button className="flex items-center gap-2 tracking-tighter bg-black text-white py-1 px-2 rounded-lg">
                      <LuShoppingCart /> Add To Cart
                    </button>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        <div></div>
      </section>
    </main>
  );
};

export default FeatureProduct;
