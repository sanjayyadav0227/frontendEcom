import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Single.css";

const SingleProduct = () => {
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
    try {
      const res = await axios.get(`http://localhost:8080/user/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log("Product fetch error", error);
    }
  })();
  },[id]);

 

  if (!product) {
    return <h2 className="loading">Loading...</h2>;
  }
  console.log(product)
  return (
    <>
     <button className="back-btn" onClick={() => navigate(-1)}>
  Go Back
</button>
    <div className="single-page">
      <div className="image-section">
        <img className="main-img" src={product.image} alt={product.title} />
        
      </div>

      <div className="details-section">
        <h1 className="title">{product.title}</h1>
        <p className="brand">Brand: {product.brand}</p>
        <p className="category">Category: {product.category}</p>

        <div className="rating">
          ⭐ {product.rating} / 5
        </div>

        <p className="price">
          ₹{product.price}{" "}
          
        </p>

        <p className="stock">
          {product.stock > 0
            ? `In Stock (${product.stock} available)`
            : "Out of Stock"}
        </p>

        <p className="desc">{product.description}</p>

        <div className="extra-info">
          <p><strong>Warranty:</strong> 1 Year Manufacturer Warranty</p>
          <p><strong>Return Policy:</strong> 7 Days Easy Return</p>
          <p><strong>Delivery:</strong> Free delivery within 4-5 days</p>
        </div>
      </div>
    </div>
    </>
  );
};

export default SingleProduct;
