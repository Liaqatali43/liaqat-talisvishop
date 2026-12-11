import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../slice";
import { useEffect } from "react";
import { fetchData } from "./productSlice";

import { LuShoppingCart } from "react-icons/lu";
import { TiStarFullOutline } from "react-icons/ti";

const Product = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchData());
  }, []);

  const selector = useSelector((state) => state.products.items);

  console.log(selector);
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

          <ul className="flex gap-4 text-lg font-medium">
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px] bg-slate-950 text-white">
              <button>All</button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button>Beauty</button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button>Groceries</button>
            </li>
            <li className=" rounded-2xl py-1 px-4 hover:border-gray-900 border-[1.5px]">
              <button>Fragrances</button>
            </li>
          </ul>
        </header>

        <ul className="grid grid-cols-3 gap-5">
          {selector.map((product) => {
            const { id, title, thumbnail, price, rating, description } =
              product;
            return (
              <li key={id} className=" border-2 rounded-xl">
                <img
                  src={thumbnail}
                  alt={title}
                  className="h-72 hover:scale-105 duration-700"
                />
                <article className="p-5 flex flex-col gap-3">
                  <p className="flex items-center gap-2">
                    <span>
                      <TiStarFullOutline className="text-orange-300 text-xl" />
                    </span>
                    {rating}
                  </p>
                  <p className="text-2xl font-semibold">
                    {title.length > 10 ? title.slice(0, 19) + ".." : title}
                  </p>
                  <p>
                    {description.length > 30
                      ? description.slice(0, 70) + "...."
                      : description}
                  </p>

                  <div className="flex justify-between ">
                    <p className="text-xl font-semibold">${price}</p>
                    <button
                      className="flex items-center gap-2 tracking-tighter bg-black text-white py-1 px-2 rounded-lg"
                      onClick={() => dispatch(addItem(product))}
                    >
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

export default Product;
