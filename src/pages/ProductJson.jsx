import React, { useState } from "react";
import { LuShoppingCart } from "react-icons/lu";
import { TiStarFullOutline } from "react-icons/ti";
import products from "../data/products.json";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../feature/slice";
import { NavLink } from "react-router-dom";

const ProductJson = () => {
  const dispatch = useDispatch();
  const cartSelector = useSelector((state) => state.cart.items);

  const [category, setCategory] = useState("all");

  const filteredProducts =
    category === "all"
      ? products
      : products.filter((item) => item.category === category);
  return (
    <main>
      <section className="w-[90%] mx-auto flex flex-col gap-7 my-6">
        <header className="flex flex-col gap-5">
          <div className="">
            <h2 className="text-3xl font-semibold mb-2">All Product</h2>
            <p className="text-gray-600">
              Browse our complete collection of tech products
            </p>
          </div>

          <ul className="grid grid-cols-5 gap-4 text-lg font-medium">
            <li className=" w- rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px] bg-slate-950 text-white">
              <button onClick={() => setCategory("all")}>All</button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button onClick={() => setCategory("mobile")}>Mobile</button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button onClick={() => setCategory("laptop")}>Laptop</button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button onClick={() => setCategory("tablet")}>Tablet</button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button onClick={() => setCategory("smartphone")}>
                Smart Phone
              </button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button onClick={() => setCategory("smartwatch")}>
                Smart watch
              </button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button onClick={() => setCategory("headphones")}>
                Headphones
              </button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button onClick={() => setCategory("earbuds")}>earbuds</button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button onClick={() => setCategory("camera")}>Camera</button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button onClick={() => setCategory("speaker")}>Speaker</button>
            </li>
          </ul>
        </header>

        <ul className="grid grid-cols-3 gap-5">
          {filteredProducts.map((product) => {
            const { id, name, image, price, rating, facts } = product;

            const isCart = cartSelector.find((currItem) => currItem.id === id);
            return (
              <li key={id} className=" border-2 rounded-xl overflow-hidden">
                <NavLink to={`/productJson/${id}`}>
                  <img
                    src={image}
                    alt={name}
                    className="h-72 object-cover w-full transition-transform duration-300 ease-in-out hover:scale-105 rounded-t-xl bg-cover"
                  />
                  <article className="p-5 flex flex-col gap-3">
                    <p className="flex items-center gap-2">
                      <span>
                        <TiStarFullOutline className="text-orange-300 text-xl" />
                      </span>
                      {rating}
                    </p>
                    <p className="text-2xl font-semibold">
                      {name.length > 10 ? name.slice(0, 19) + ".." : name}
                    </p>
                    <p>
                      {facts.length > 30 ? facts.slice(0, 70) + "...." : facts}
                    </p>

                    <div className="flex justify-between ">
                      <p className="text-xl font-semibold">${price}</p>

                      {isCart ? (
                        <button className="flex items-center gap-2 tracking-tighter bg-red-500 text-white py-1 px-2 rounded-lg">
                          <LuShoppingCart /> Remove from Cart
                        </button>
                      ) : (
                        <button
                          className="flex items-center gap-2 tracking-tighter bg-black text-white py-1 px-2 rounded-lg"
                          onClick={() => dispatch(addItem(product))}
                        >
                          <LuShoppingCart /> Add to Cart
                        </button>
                      )}
                    </div>
                  </article>
                </NavLink>
              </li>
            );
          })}
        </ul>
        <div></div>
      </section>
    </main>
  );
};

export default ProductJson;
