import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Admin_users.css";
import { toast, ToastContainer } from "react-toastify";

const Admin_users = () => {
    const [users, setUsers] = useState([]);

const ownerId = "685e68f63af6af9e223c6783"; 

    // Fetch All Users
    const fetchUsers = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/users`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("authToken")}`,
                },
            });
            setUsers(res.data);
        } catch (err) {
            toast.error("Failed to fetch users");
        }
    };

    //Make Admin
    const makeAdmin = async (userId) => {
        try {
            await axios.put(`${import.meta.env.VITE_BASE_URL}/api/admin/make-admin/${userId}`, {}, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("authToken")}`,
                },
            });
            toast.success("User promoted to admin");
            fetchUsers(); // refresh list
        } catch (err) {
            toast.error("Failed to promote user");
        }
    };

     // Remove Admin
    const removeAdmin = async (id) => {
        try {
            const res = await axios.put(
                `${import.meta.env.VITE_BASE_URL}/api/admin/remove-admin/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
                    },
                }
            );
            alert(res.data.message || "Admin removed successfully");
            fetchUsers(); // refresh user list
        } catch (error) {
            alert(error.response?.data?.error || "Failed to remove admin");
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="register-admin-container">
            <h2>Registered Users</h2>
            <div className="user-list">
                {users.map((user) => (
                    <div className="user-card" key={user._id}>
                        <p><strong>Name:</strong> {user.name}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Status:</strong> {user._id === ownerId ? "👑 Owner" : user.isAdmin ? "Admin" : "User"}</p>
{/* 
                        {!user.isAdmin && user._id !== ownerId && (
                            <button onClick={() => makeAdmin(user._id)}>Make Admin</button>
                        )}

                        {user.isAdmin && user._id !== ownerId && (
                            <button style={{ backgroundColor: "red" }} onClick={() => removeAdmin(user._id)}>
                                Remove Admin
                            </button>
                        )} */}
                    </div>
                ))}

            </div>
            <ToastContainer />
        </div>
    );
};

export default Admin_users;
