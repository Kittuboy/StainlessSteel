import React, { useEffect, useState } from "react";
import DashboardCard from "../Components/Admin/DashBoardCard";
import "../Components/Admin/Dashboard.css";
import { FaBoxOpen, FaUsers, FaInbox, FaFileAlt } from "react-icons/fa";
import AdminCircleMenu from "../Components/Admin/AdminCircleMenu";
import axios from "axios";

const Admin = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalUsers: 0,
        totalInquiries: 0,
        totalQuotes: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // 1) fetch users
                const usersRes = await axios.get(
                    `${import.meta.env.VITE_BASE_URL}/api/admin/total-users`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
                        },
                    }
                );

                // 2) fetch products
                const productsRes = await axios.get(
                    `${import.meta.env.VITE_BASE_URL}/api/admin/total-products`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
                        },
                    }
                );

                // 3) update state
                setStats({
                    totalUsers: usersRes.data.totalUsers,
                    totalProducts: productsRes.data.totalProducts,
                    totalInquiries: 0, // or fetch if you implement later
                    totalQuotes: 0,    // same here
                });
            } catch (err) {
                console.error("Error fetching admin stats:", err);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="admin-container">
            <h2 className="admin-heading">Welcome, Admin</h2>
            <div className="card-container">
                <DashboardCard
                    title="Total Products"
                    value={stats.totalProducts}
                    icon={<FaBoxOpen />}
                     route="/admin/all-products"
                />
                <DashboardCard
                    title="Users"
                    value={stats.totalUsers}
                    icon={<FaUsers />}
                     route="/admin/users"
                />
                <DashboardCard
                    title="Inquiries"
                    value={stats.totalInquiries}
                    icon={<FaInbox />}
                     route="/admin/all-inquiries"
                />
                <DashboardCard
                    title="Quotes"
                    value={stats.totalQuotes}
                    icon={<FaFileAlt />}
                     route="/admin/all-Quotes"
                />
            </div>
            <AdminCircleMenu />
        </div>
    );
};

export default Admin;
