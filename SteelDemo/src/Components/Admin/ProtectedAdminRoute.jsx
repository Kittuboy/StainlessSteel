import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

const ProtectedAdminRoute = ({ children }) => {
    const [isAdmin, setIsAdmin] = useState(null);  // null = loading
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAdmin = async () => {
            try {
                const token = localStorage.getItem("authToken");  // ✔ your localStorage key
                console.log(token);

                if (!token) {
                    setIsAdmin(false);
                    setLoading(false); // ✅ YEH ZARURI HAI
                    return;
                }


                const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/check-admin`, {
                    headers: { Authorization: `Bearer ${token}` }

                });

                if (response.data && response.data.isAdmin === true) {
                    setIsAdmin(true);
                } else {
                    setIsAdmin(false);
                }
            } catch (error) {
                console.error("Admin check failed:", error);
                setIsAdmin(false);
            } finally {
                setLoading(false);
            }
        };

        checkAdmin();
    }, []);

    if (loading) {
        return <div>Loading admin check...</div>;
    }

    if (isAdmin) {
        return children;
    } else {
        return <Navigate to="/" replace />;
    }
};

export default ProtectedAdminRoute;
