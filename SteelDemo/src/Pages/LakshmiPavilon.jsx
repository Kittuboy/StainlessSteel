import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const LakshmiPavilon = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Lakshmi-Mata-Decorative-Pavilion";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products16?type=${type}`);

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
                <title>Lakshmi Mata Decorative Pavilion – Stainless Steel Mandap | Shinde Stainless Steel</title>
                <meta
                    name="description"
                    content="Discover premium stainless steel Lakshmi Mata decorative pavilions for temples, festivals, and religious ceremonies. Crafted by Shinde Stainless Steel."
                />
                <meta
                    name="keywords"
                    content="Lakshmi mata pavilion, decorative mandap, stainless steel temple pavilion, SS mandap, Shinde Stainless Steel"
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta property="og:title" content="Lakshmi Mata Decorative Pavilion | Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Elegant and strong stainless steel pavilions for religious and ceremonial use. Built with devotion by Shinde Stainless Steel."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/lakshmi-pavilion" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Lakshmi Mata Decorative Pavilon</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default LakshmiPavilon;
