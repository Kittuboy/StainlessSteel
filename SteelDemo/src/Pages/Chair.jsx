import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const ChairProducts = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Chair";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products1?type=${type}`);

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
                <title>Shinde Stainless Steel – Chair Products</title>
                <meta
                    name="description"
                    content="Browse our premium stainless steel chair products manufactured by Shinde Stainless Steel. Durable, stylish, and built to last."
                />
                <meta
                    name="keywords"
                    content="stainless steel chairs, Shinde Stainless Steel chairs, steel chair manufacturer, furniture, industrial chairs"
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta property="og:title" content="Chair Products – Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Explore a wide variety of high-quality stainless steel chairs from Shinde Stainless Steel."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourdomain.com/chair-products" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Chair Products</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ChairProducts;
