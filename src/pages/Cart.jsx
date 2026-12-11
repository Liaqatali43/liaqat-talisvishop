import { IoMdTrash } from "react-icons/io";

import { useSelector } from "react-redux";

const Cart = () => {
  const selector = useSelector((state) => state.cart.items);

  return (
    <>
      <main>
        <section className="w-[90%] mx-auto ">
          <h2 className="my-10 text-4xl font-semibold">Shopping Cart</h2>

          <ul className=" my-4">
            {selector.map((item) => {
              const { id, name, image, price, category } = item;

              return (
                <li
                  className=" w-full flex justify-between gap-10 border p-5 my-5"
                  key={id}
                >
                  <div className="flex gap-4">
                    <img src={image} alt="" className="h-20 w-20" />
                    <div className="">
                      <p>{name}</p>
                      <p>{category}</p>
                      <p>${price}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div>
                      <IoMdTrash className="float-right" />
                    </div>

                    <div className="flex gap-3">
                      <button className="border w-8 h-8 flex items-center justify-center rounded">
                        -
                      </button>
                      <p>10</p>
                      <button className="border w-8 h-8 flex items-center justify-center rounded">
                        +
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </>
  );
};

export default Cart;
