import React from "react";

const Join = () => {
  return (
    <main className="py-16">
      <section className="w-[90%] mx-auto bg-black text-white py-8 px-10  rounded-xl">
        <div className="flex flex-col justify-center items-center gap-5">
          <h2 className="text-3xl font-semibold">Join our Newsletter</h2>
          <p>
            Subscribe to get special offers, free giveaways, and exclusive
            deals.
          </p>
          <button className="bg-white text-black px-5 py-1 rounded-md">
            Subscribe
          </button>
        </div>
      </section>
    </main>
  );
};

export default Join;
