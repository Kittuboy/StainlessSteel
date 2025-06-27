import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const PaniPuri = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Pani-Puri-Counter";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products13?type=${type}`);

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
                <title>Pani Puri Counter – Stainless Steel Street Food Setup | Shinde Stainless Steel</title>
                <meta
                    name="description"
                    content="Explore our durable and hygienic stainless steel Pani Puri Counters – perfect for street vendors, food stalls, and events. Designed by Shinde Stainless Steel."
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta
                    name="keywords"
                    content="pani puri counter, stainless steel counter, street food counter, food stall setup, Shinde Stainless Steel"
                />
                <meta property="og:title" content="Stainless Steel Pani Puri Counter | Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Hygienic, stylish, and long-lasting Pani Puri Counters made from stainless steel – ideal for Indian street food vendors."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/pani-puri-counter" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Pani Puri Counters</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default PaniPuri;
