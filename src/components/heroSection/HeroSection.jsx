import React from "react";
import { BiLeftArrow } from "react-icons/bi";
import { FaArrowRight } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="bg-black text-white">
      <article className="w-[90%] mx-auto py-20 flex flex-col gap-5  ">
        <h2 className="text-5xl font-semibold my-5">
          Discover the Latest Tech
          <br />
          Products
        </h2>
        <p className="text-xl text-gray-300">
          Shop the newest gadgets and electronics at unbeatable prices. Free
          shipping on orders
          <br />
          over $50.
        </p>

        <NavLink to="/product" className="w-36">
          <button className="flex justify-center items-center gap-3  bg-white text-black px-4 py-2 rounded-xl">
            Shop Now <FaArrowRight />
          </button>
        </NavLink>
      </article>
    </section>
  );
};

export default HeroSection;
