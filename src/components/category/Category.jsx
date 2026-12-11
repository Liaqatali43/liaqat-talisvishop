import React from "react";
import { NavLink } from "react-router-dom";

const Category = () => {
  return (
    <section className=" bg-slate-50 ">
      <article className="w-[90%] mx-auto py-10">
        <h2 className="text-2xl font-semibold text-center ">
          Shop by Category
        </h2>
        <ul className="flex justify-between mt-9 flex-wrap ">
          <li className="border-[1.2px] w-52 flex justify-center items-center px-8 py-3 font-semibold bg-white rounded-xl hover:shadow-lg">
            <NavLink to="/product">Laptop</NavLink>
          </li>
          <li className="border-[1.2px] w-52 flex justify-center items-center px-8 py-3 font-semibold bg-white rounded-xl hover:shadow-lg">
            <NavLink to="/product">Mobile</NavLink>
          </li>

          <li className="border-[1.2px] w-52 flex justify-center items-center px-8 py-3 font-semibold bg-white rounded-xl hover:shadow-lg">
            <NavLink to="/product">Tablet</NavLink>
          </li>

          <li className="border-[1.2px] w-52 flex justify-center items-center px-8 py-3 font-semibold bg-white rounded-xl hover:shadow-lg">
            <NavLink to="/product">Smart Phone</NavLink>
          </li>

          <li className="border-[1.2px] w-52 flex justify-center items-center px-8 py-3 font-semibold bg-white rounded-xl hover:shadow-lg">
            <NavLink to="/product">Smart watch</NavLink>
          </li>

          <li className="border-[1.2px] w-52 flex justify-center items-center px-8 py-3 font-semibold bg-white rounded-xl hover:shadow-lg">
            <NavLink to="/product">Camera</NavLink>
          </li>
        </ul>
      </article>
    </section>
  );
};

export default Category;
