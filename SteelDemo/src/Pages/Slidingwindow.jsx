import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const SlidingWindow = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Sliding-Window";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products17?type=${type}`);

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
            {/* ✅ SEO Meta Tags */}
            <Helmet>
                <title>Sliding Windows – Smooth, Stylish & Durable | Shinde Stainless Steel</title>
                <meta
                    name="description"
                    content="Browse premium stainless steel sliding windows designed for smooth operation, modern aesthetics, and long-lasting durability. Ideal for homes and offices."
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta
                    name="keywords"
                    content="sliding window, stainless steel window, modern windows, steel sliding window, smooth sliding window, Shinde Stainless Steel"
                />
                <meta property="og:title" content="High-Quality Sliding Windows | Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Explore stainless steel sliding windows with elegant design and smooth function. Built by Shinde Stainless Steel for homes and businesses."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/sliding-window" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}>Sliding Window</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default SlidingWindow;
