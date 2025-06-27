import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../Components/Shop/ProductCard";
import { Helmet } from "react-helmet-async";

const GoldenFurniture = () => {
    const [products, setProducts] = useState([]);
    const authToken = localStorage.getItem("authToken");
    const type = "Golden-Furniture";

    useEffect(() => {
        const fetchChairs = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products2?type=${type}`);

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
                <title>Shinde Stainless Steel – Golden Furniture Collection for Events & Luxury Interiors</title>
                <meta
                    name="description"
                    content="Explore our stunning Golden Furniture collection for weddings, events, and luxury spaces. Premium finish crafted by Shinde Stainless Steel."
                />
                <meta
                    name="keywords"
                    content="golden furniture, wedding furniture, luxury interior furniture, stainless steel furniture, Shinde Stainless Steel"
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <meta property="og:title" content="Golden Furniture by Shinde Stainless Steel" />
                <meta
                    property="og:description"
                    content="Premium golden furniture collection designed for events, luxury interiors, and decor solutions."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://yourwebsite.com/golden-furniture" />
            </Helmet>

            <h2 style={{ textAlign: "center", margin: "20px 0" }}> Golden Furniture Products</h2>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default GoldenFurniture;
