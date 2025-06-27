import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const CncDesign = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "CNC-Design";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products11?type=${type}`);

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
                <title>Shinde Stainless Steel – Premium CNC Laser Cut Designs for Steel Fabrication</title>
                <meta
                    name="description"
                    content="Browse stunning CNC laser cut design patterns for steel gates, railings, doors, and interior partitions. Crafted with precision by Shinde Stainless Steel."
                />
                <meta
                    name="keywords"
                    content="CNC design, laser cut design, CNC steel design, CNC pattern, decorative CNC, Shinde Stainless Steel"
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta property="og:title" content="CNC Design – Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="High-quality CNC steel design patterns for modern architecture and stylish metalwork."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/cnc-design" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}> CNC Design </h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default CncDesign;
