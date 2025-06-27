import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const SSDesignmaker = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "SS-Design-Maker";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products19?type=${type}`);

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
                <title>SS Design Maker – Custom Stainless Steel Art & Fabrication | Shinde Stainless Steel</title>
                <meta
                    name="description"
                    content="Explore our SS Design Maker services offering custom stainless steel fabrication, design patterns, grills, railings, and more. Precision and creativity by Shinde Stainless Steel."
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta
                    name="keywords"
                    content="SS Design Maker, Stainless Steel Fabrication, custom steel designs, railing design, metal grill patterns, Shinde Stainless Steel"
                />
                <meta property="og:title" content="SS Design Maker Services | Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Stainless steel design and fabrication services including railing, grill, art pieces, and custom works. Crafted by Shinde Stainless Steel."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/ss-design-maker" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}>SS Design Maker</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default SSDesignmaker;
