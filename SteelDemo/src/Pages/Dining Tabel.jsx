import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const DiningTable = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Dining-Table";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products5?type=${type}`);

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
                <title>Shinde Stainless Steel – Dining Table Sets for Homes, Cafes & Restaurants</title>
                <meta
                    name="description"
                    content="Browse premium stainless steel dining table sets ideal for homes, cafes, canteens, and restaurants. Durable, modern and elegant designs by Shinde Stainless Steel."
                />
                <meta
                    name="keywords"
                    content="dining table, stainless steel dining table, restaurant table, canteen table, Shinde Stainless Steel"
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta property="og:title" content="Dining Table – Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Stylish and durable dining table sets made from stainless steel – perfect for commercial and home use."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/dining-table" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Dining Table Products</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default DiningTable;
