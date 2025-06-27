import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const GlassRailing = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Glass-Railing";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products7?type=${type}`);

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
            <Helmet>
                <title>Shinde Stainless Steel – Modern Glass Railing for Homes & Commercial Spaces</title>
                <meta
                    name="description"
                    content="Browse premium stainless steel and glass railings designed for balconies, staircases, and commercial use. Crafted by Shinde Stainless Steel."
                />
                <meta
                    name="keywords"
                    content="glass railing, stainless steel glass railing, balcony railing, staircase railing, Shinde Stainless Steel"
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta property="og:title" content="Glass Railing – Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Explore sleek and durable glass railings combined with stainless steel – perfect for modern spaces."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/glass-railing" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}> GlassRailing Products</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default GlassRailing;
