import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const CncFrame = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "CNC-Frame";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products12?type=${type}`);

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
                <title>Shinde Stainless Steel – CNC Frame Designs for Decorative Steel Fabrication</title>
                <meta
                    name="description"
                    content="Explore CNC frame products crafted with precision by Shinde Stainless Steel. Perfect for gates, grills, panels & decorative partitions."
                />
                <meta
                    name="keywords"
                    content="CNC frame, decorative CNC design, stainless steel CNC, CNC gate panel, CNC laser cutting frame, Shinde Stainless Steel"
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta property="og:title" content="CNC Frames – Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Beautiful and durable CNC stainless steel frame designs for gates, railings, partitions, and facades."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/cnc-frame" />
            </Helmet>
            <h2 style={{ textAlign: "center", margin: "20px 0" }}> CNC Frames </h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default CncFrame;
