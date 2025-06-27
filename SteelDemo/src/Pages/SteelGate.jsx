import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const SteelGate = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Steel-Gate";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products8?type=${type}`);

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
            {/* ✅ SEO Meta Tags for Steel Gate */}
            <Helmet>
                <title>Strong Steel Gates – Modern & Secure Designs | Shinde Stainless Steel</title>
                <meta
                    name="description"
                    content="Explore premium steel gates crafted for durability, security, and modern design. Perfect for residential, commercial, and industrial use by Shinde Stainless Steel."
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta
                    name="keywords"
                    content="steel gate, stainless steel gates, security gates, modern gate design, main gate design, Shinde Stainless Steel"
                />
                <meta property="og:title" content="Buy Premium Steel Gates Online | Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Shinde Stainless Steel offers high-quality, stylish, and secure steel gates for all property types. View our collection online."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/steel-gate" />
            </Helmet>
            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Steel Gate Products</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default SteelGate;
