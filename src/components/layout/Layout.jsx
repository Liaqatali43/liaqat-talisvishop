import React from "react";
import Header from "../UI/Header";
import { Outlet } from "react-router-dom";
import Footer from "../UI/Footer";

const Layout = () => {
  return (
    <main className="relative">
      <Header />
      <Outlet />
      <Footer />
    </main>
  );
};

export default Layout;
