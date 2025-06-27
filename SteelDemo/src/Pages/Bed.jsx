import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const Bed = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Bed";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products6?type=${type}`);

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
                <title>Shinde Stainless Steel | Premium SS Bed & Cot Products</title>
                <meta
                    name="description"
                    content="Browse premium stainless steel bed and cot products by Shinde Stainless Steel. Durable, elegant designs perfect for modern homes."
                />
                <meta name="keywords" content="Stainless Steel Bed, Cot, SS Furniture, Shinde Stainless Steel" />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />

                {/* Open Graph / Facebook */}
                <meta property="og:title" content="SS Bed & Cot Collection | Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Top-quality stainless steel beds and cots available at Shinde Stainless Steel. Check product specs, images, and order today."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourdomain.com/bed" />
                <meta property="og:image" content="https://yourdomain.com/images/ss-bed-banner.jpg" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Bed/Cot Products</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Bed;
