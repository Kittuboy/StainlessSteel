import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const SteelWindow = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Steel-Window";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products9?type=${type}`);

                console.log("🎯 API Data:", res.data); // check this
                setProducts(res.data);
            } catch (err) {
                console.error("Fetch failed", err);
            }
        };

        fetchChairs();
    }, []);

    return (
        <div>
            {/* ✅ SEO Meta Tags using Helmet */}
            <Helmet>
                <title>Premium Steel Windows – Durable & Modern Designs | Shinde Stainless Steel</title>
                <meta
                    name="description"
                    content="Discover our high-quality steel windows designed for strength, durability, and modern style. Perfect for homes, offices, and industrial use."
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta
                    name="keywords"
                    content="steel window, metal window, durable windows, modern window design, stainless steel frames"
                />
                <meta property="og:title" content="Premium Steel Window Products | Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Browse our collection of steel windows built for durability and modern style. Ideal for all building types."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/steel-window" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Steel Window Products</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default SteelWindow;
