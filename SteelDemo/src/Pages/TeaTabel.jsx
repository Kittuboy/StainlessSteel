import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet";

const TeaTabel = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Tea-Table";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products4?type=${type}`);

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
             {/* ✅ SEO Friendly Helmet Meta Tags */}
            <Helmet>
                <title>Elegant Tea Tables – Stylish Wooden & Steel Designs | MyFurnitureMart</title>
                <meta name="description" content="Browse our exclusive collection of Tea Tables featuring premium wooden and stainless steel designs perfect for your living space. Available in modern styles at affordable prices." />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta name="keywords" content="tea table, wooden tea table, stainless steel tea table, modern furniture, stylish tea tables" />
                <meta property="og:title" content="Buy Elegant Tea Tables Online - MyFurnitureMart" />
                <meta property="og:description" content="Discover a wide range of elegant tea tables crafted in wood and steel. Perfect for modern homes – only at MyFurnitureMart." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/tea-table" />
            </Helmet>
            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Tea Tabel Products</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default TeaTabel;
