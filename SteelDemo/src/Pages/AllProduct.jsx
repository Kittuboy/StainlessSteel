import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const AllProduct = () => {
  const [products, setProducts] = useState([]);
  const authToken = localStorage.getItem("authToken");

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products`, {
          // headers: {
          //   Authorization: `Bearer ${authToken}`,
          // },
        });
        setProducts(res.data);
      } catch (err) {
        console.error("Failed to fetch all products", err);
      }
    };

    fetchAllProducts();
  }, []);

  return (
    <div>
      <Helmet>
        <title>All Products | Shinde Stainless Steel</title>
        <meta
          name="description"
          content="Explore all stainless steel products at Shinde Stainless Steel. Premium quality SS gates, windows, furniture, kitchen equipment, and more."
        />
        <meta
          name="keywords"
          content="Stainless Steel Products, SS Furniture, Steel Gates, Kitchen Equipment, Shinde Stainless Steel"
        />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />

        {/* Open Graph for social sharing */}
        <meta property="og:title" content="All Products | Shinde Stainless Steel" />
        <meta
          property="og:description"
          content="Browse the complete collection of Shinde Stainless Steel – from SS railings to furniture and kitchen utilities."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/all-products" />
        <meta property="og:image" content="https://yourdomain.com/assets/ss-cover.jpg" />
      </Helmet>
      
      <h2 style={{ textAlign: "center", margin: "20px 0" }}>All Products</h2>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default AllProduct;
