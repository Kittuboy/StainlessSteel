import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const IdliDosa = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Idli-Dosa-Counter";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products14?type=${type}`);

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
                <title>Idli Dosa Counter – Stainless Steel Food Stalls | Shinde Stainless Steel</title>
                <meta
                    name="description"
                    content="Buy high-quality stainless steel Idli Dosa counters for food stalls and catering setups. Heat-resistant, durable, and easy to clean – crafted by Shinde Stainless Steel."
                />
                <meta
                    name="keywords"
                    content="Idli dosa counter, stainless steel counter, dosa stall, food cart, Shinde Stainless Steel"
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta property="og:title" content="Idli Dosa Counters | Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Stainless steel Idli Dosa counters ideal for street vendors, events, and catering businesses."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/idli-dosa-counter" />
            </Helmet>
            
            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Idli Dosa Counters</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default IdliDosa;
