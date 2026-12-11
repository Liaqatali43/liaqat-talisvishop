import React from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const param = useParams();
  console.log(param);

  return <div>Product Details Page</div>;
};

export default ProductDetails;
