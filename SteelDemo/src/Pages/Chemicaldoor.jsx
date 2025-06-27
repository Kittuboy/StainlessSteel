import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const Chemicaldoor = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Chemical-Door";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products18?type=${type}`);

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
                <title>Shinde Stainless Steel – Chemical Room Doors for Industrial & Lab Use</title>
                <meta
                    name="description"
                    content="Discover durable and corrosion-resistant chemical doors for labs, pharma, and industries. Manufactured by Shinde Stainless Steel."
                />
                <meta
                    name="keywords"
                    content="chemical door, stainless steel lab doors, industrial door, corrosion resistant door, Shinde Stainless Steel"
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta property="og:title" content="Chemical Room Doors – Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Explore stainless steel chemical room doors ideal for laboratory, pharma, and clean room applications."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/chemical-door" />
            </Helmet>
            
            <h2 style={{ textAlign: "center", margin: "20px 0" }}>Chemical Door</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Chemicaldoor;
