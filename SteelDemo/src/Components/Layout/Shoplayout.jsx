// ShopLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import CategorySidebar from "../Shop/CategorySidebar";

const ShopLayout = () => {
  return (
    <>
      <CategorySidebar />
      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
    </>
  );
};

export default ShopLayout;
