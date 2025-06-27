// src/pages/Allproduct.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Allproduct.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ReactModal from "react-modal";

const Allproduct = () => {
  const [products, setProducts] = useState([]);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    _id: "",
    title: "",
    description: "",
    price: "",
    image: null,
    type: "",
    rating: "",
    specs: {
      material: "",
      grade: "",
      thickness: "",
      finish: "",
    },
  });
  const [preview, setPreview] = useState(null);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/products`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      });
      console.log("Response data:", res.data);
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products", err);
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_BASE_URL}/api/products/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      });
      toast.success("Product deleted successfully");
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      toast.error("Error deleting product");
    }
  };

  // Open edit modal
  const openEditModal = (product) => {
    setEditForm({
      _id: product._id,
      title: product.title,
      description: product.description,
      price: product.price,
      image: null,           // new upload
      type: product.type || "",
      rating: product.rating || "",
      specs: product.specs || { material: "", grade: "", thickness: "", finish: "" },
    });
    setPreview(product.imageUrl);
    setEditModalOpen(true);
  };

  // Handle form input
  const handleEditChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setEditForm((prev) => ({ ...prev, image: files[0] }));
      setPreview(URL.createObjectURL(files[0]));
    } else if (name in editForm.specs) {
      setEditForm((prev) => ({
        ...prev,
        specs: {
          ...prev.specs,
          [name]: value,
        },
      }));
    } else {
      setEditForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Submit update
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", editForm.title);
    formData.append("description", editForm.description);
    formData.append("price", editForm.price);
    formData.append("type", editForm.type);
    formData.append("rating", editForm.rating);
    formData.append("specs_material", editForm.specs.material);
    formData.append("specs_grade", editForm.specs.grade);
    formData.append("specs_thickness", editForm.specs.thickness);
    formData.append("specs_finish", editForm.specs.finish);
    if (editForm.image) {
      formData.append("image", editForm.image);
    }

    try {
      await axios.put(
        `${import.meta.env.VITE_BASE_URL}/api/products/${editForm._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      toast.success("Product updated successfully");
      setEditModalOpen(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update product");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="product-page">
      <h2>All Uploaded Products</h2>
      <div className="product-list-container">
        {products.map((product) => (
          <div className="product-item-card" key={product._id}>
            <img src={product.imageUrl} alt={product.title} />
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <p>
              <strong>₹{product.price}</strong>
            </p>
            <div className="card-actions">
              <button
                className="delete-btn"
                onClick={() => handleDelete(product._id)}
              >
                Delete
              </button>
              <button
                className="update-btn"
                onClick={() => openEditModal(product)}
              >
                Update
              </button>
            </div>
          </div>
        ))}
      </div>

      <ReactModal
        isOpen={isEditModalOpen}
        onRequestClose={() => setEditModalOpen(false)}
        className="modal"
        overlayClassName="overlay"
        ariaHideApp={false}
      >
        <h2>Update Product</h2>
        <form onSubmit={handleEditSubmit} className="edit-form">
          <input
            type="text"
            name="title"
            value={editForm.title}
            onChange={handleEditChange}
            placeholder="Title"
            required
          />
          <textarea
            name="description"
            value={editForm.description}
            onChange={handleEditChange}
            placeholder="Description"
            required
          />
          <input
            type="number"
            name="price"
            value={editForm.price}
            onChange={handleEditChange}
            placeholder="Price"
            required
          />
          <select
            name="type"
            value={editForm.type}
            onChange={handleEditChange}
            required
          >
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
            step="0.1"
            value={editForm.rating}
            onChange={handleEditChange}
            placeholder="Rating"
            required
          />
          <input
            type="text"
            name="material"
            value={editForm.specs.material}
            onChange={handleEditChange}
            placeholder="Material"
            required
          />
          <input
            type="text"
            name="grade"
            value={editForm.specs.grade}
            onChange={handleEditChange}
            placeholder="Grade"
            required
          />
          <input
            type="text"
            name="thickness"
            value={editForm.specs.thickness}
            onChange={handleEditChange}
            placeholder="Thickness"
            required
          />
          <input
            type="text"
            name="finish"
            value={editForm.specs.finish}
            onChange={handleEditChange}
            placeholder="Finish"
            required
          />
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleEditChange}
          />
          {preview && <img src={preview} alt="Preview" height="120" />}
          <button type="submit">Save Changes</button>
        </form>
      </ReactModal>

      <ToastContainer />
    </div>
  );
};

export default Allproduct;
