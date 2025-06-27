import React, { useState } from "react";
import "./AddProduct.css";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddProduct = () => {
    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        image: null,
        type: "",
        rating: 2,
        specs: {
            material: "",
            grade: "",
            thickness: "",
            finish: "",
        },
        offer: "",
    });


    const [loading, setLoading] = useState(false); // <-- loading state

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: files ? files[0] : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); // start loader

        const formData = new FormData();
        formData.append("title", form.title);
        formData.append("description", form.description);
        formData.append("price", form.price);
        formData.append("image", form.image);
        formData.append("type", form.type); // 🆕 add this
        formData.append("rating", form.rating);
        formData.append("specs_material", form.specs.material);
        formData.append("specs_grade", form.specs.grade);
        formData.append("specs_thickness", form.specs.thickness);
        formData.append("specs_finish", form.specs.finish);
        formData.append("offer", form.offer);



        try {
            await axios.post(`${import.meta.env.VITE_BASE_URL}/api/products`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            toast.success("🎉 Product added successfully!", {
                position: "top-right",
                autoClose: 3000,
            });

            setForm({
                title: "",
                description: "",
                price: "",
                image: null,
                type: "",
                rating: 2,
                specs: {
                    material: "",
                    grade: "",
                    thickness: "",
                    finish: "",
                },
                offer: "",
            });

        } catch (err) {
            toast.error("❌ Error uploading product");
            console.error(err);
        } finally {
            setLoading(false); // stop loader
        }
    };

    return (
        <div className="add-product-container">
            <h2>Add Product</h2>

            <form className="product-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="title"
                    placeholder="Product Title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />
                <textarea
                    name="description"
                    placeholder="Product Description"
                    value={form.description}
                    onChange={handleChange}
                    required
                />
                <input
                    type="number"
                    name="price"
                    placeholder="Price (₹)"
                    value={form.price}
                    onChange={handleChange}
                    required
                />
                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                    required
                />
                <select name="type" value={form.type} onChange={handleChange} required>
                    <option value="">Select Type</option>
                    <option value="Railing">Railing</option>
                    <option value="Tea-Tabel">Tea Table</option>
                    <option value="Dining-Tabel">Dining Table</option>
                    <option value="Chair">Chair</option>
                    <option value="Golden-Furniture">Golden Furniture</option>
                    <option value="Bed">Bed/Cot</option>
                    <option value="Glass-Railing">Glass Railing</option>
                    <option value="Steel-Gate">Steel Gate</option>
                    <option value="Steel-Window">Steel Window</option>
                    <option value="Acrylic-Design">Acrylic Design</option>
                    <option value="CNC-Design">CNC Design</option>
                    <option value="CNC-Frame">CNC Frame</option>
                    <option value="Pani-Puri-Counter">Pani Puri Counter</option>
                    <option value="Idli-Dosa-Counter">Idli Dosa Counter</option>
                    <option value="Steel-DJ-Sound-Vehicle">Steel DJ Sound Vehicle</option>
                    <option value="Lakshmi-Mata-Decorative-Pavilionr">Lakshmi Mata Decorative Pavilion</option>
                    <option value="Sliding-Window">Sliding Window</option>
                    <option value="Chemical-Door">Chemical Door</option>
                    <option value="SS-Design-Maker">SS Design Maker</option>

                </select>
                <input
                    type="number"
                    name="rating"
                    placeholder="Rating"
                    value={form.rating}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="material"
                    placeholder="Material"
                    value={form.specs.material}
                    onChange={(e) =>
                        setForm({ ...form, specs: { ...form.specs, material: e.target.value } })
                    }
                />
                <input
                    type="text"
                    name="grade"
                    placeholder="Grade"
                    value={form.specs.grade}
                    onChange={(e) =>
                        setForm({ ...form, specs: { ...form.specs, grade: e.target.value } })
                    }
                />
                <input
                    type="text"
                    name="thickness"
                    placeholder="Thickness"
                    value={form.specs.thickness}
                    onChange={(e) =>
                        setForm({ ...form, specs: { ...form.specs, thickness: e.target.value } })
                    }
                />
                <input
                    type="text"
                    name="finish"
                    placeholder="Finish"
                    value={form.specs.finish}
                    onChange={(e) =>
                        setForm({ ...form, specs: { ...form.specs, finish: e.target.value } })
                    }
                />
                <input
                    type="text"
                    name="offer"
                    placeholder="Offer (e.g. 🔥 15% OFF)"
                    value={form.offer}
                    onChange={handleChange}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Uploading..." : "Upload Product"}
                </button>
            </form>

            <ToastContainer position="top-right" autoClose={3000} />
        </div>
    );
};

export default AddProduct;
