import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const Railing = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Railing";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products3?type=${type}`);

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
                <title>Stainless Steel Railings – Elegant & Durable Designs | Shinde Stainless Steel</title>
                <meta
                    name="description"
                    content="Browse our premium collection of stainless steel railings for homes, balconies, stairs, and commercial use. Strong, elegant, and corrosion-resistant."
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta
                    name="keywords"
                    content="stainless steel railing, SS railing, balcony railing, staircase railing, modern railing design, Shinde Stainless Steel"
                />
                <meta property="og:title" content="Buy Stainless Steel Railings | Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Shop strong and stylish stainless steel railings for interior and exterior designs. Trusted quality by Shinde Stainless Steel."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/railing" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Railing Products</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Railing;
