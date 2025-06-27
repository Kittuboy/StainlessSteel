import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Sidebar from "./Components/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Support from "./Pages/Support";
import Signup from "./Components/Support/Signup";
import Login from "./Components/Support/Login";
import { useParams } from "react-router-dom";
import Admin from "./Pages/Admin";
import GoldenFurniture from "./Pages/Goldenfurniture";
import SearchPage from "./Components/SearchPage";

import ProtectedAdminRoute from "./Components/Admin/ProtectedAdminRoute";
import AddProduct from "./Components/Admin/AddProducts";
import ProductPage from "./Pages/ProductPage";
import RegisterAdmin from "./Components/Admin/RegisterAdmin";
import Admin_users from "./Pages/Admin_users";
import Shop from "./Pages/Shop";
import Community from "./Pages/Community";
import Chair from "./Pages/Chair";
import AllProduct from "./Pages/AllProduct";
import ShopLayout from "./Components/Layout/Shoplayout";
import TopNavbar from "./Components/TopNavbar";
import ProductDetails from "./Components/Shop/ProductDetails";
import CartPage from "./Pages/CartPage";
import SteelFooter from "./Components/Home/SteelFooter";
import PolicyPage from "./Pages/PolicyPage";
import CommunityForm from "./Components/Support/CommunityForm";
import CommunityImage from "./Components/Support/CommunityImage";
import CommunityPreview from "./Components/Support/CommunityPreview";
import Chat from "./Pages/Chat";
import AdminChat from "./Pages/AdminChat";
import GitHubSuccess from "./Components/Support/GithubSuccess";
import ForgotPassword from "./Components/Support/ForgotPassword";
import Railing from "./Pages/Railing";
import TeaTabel from "./Pages/TeaTabel";
import DiningTable from "./Pages/Dining Tabel";
import Bed from "./Pages/Bed";
import GlassRailing from "./Pages/GlassRailing";
import SteelGate from "./Pages/SteelGate";
import SteelWindow from "./Pages/SteelWindow";
import AcrylicDesign from "./Pages/AcrylicDesign";
import CncDesign from "./Pages/CncDesign";
import CncFrame from "./Pages/CncFrame";
import PaniPuri from "./Pages/PaniPuri";
import IdliDosa from "./Pages/IdliDosa";
import SteelDj from "./Pages/SteelDj";
import LakshmiPavilon from "./Pages/LakshmiPavilon";
import SlidingWindow from "./Pages/Slidingwindow";
import Chemicaldoor from "./Pages/Chemicaldoor";
import SSDesignmaker from "./Pages/SSdesignmaker";
function App() {

  const { userId } = useParams();
  return (
    <>
      <Sidebar />
      <TopNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/support" element={<Support />} />
        <Route path="/create-community" element={<CommunityForm />} />
        <Route path="/community/image" element={<CommunityImage />} />
        <Route path="/community/preview" element={<CommunityPreview />} />

        <Route path="/shop" element={<ShopLayout />}>
          <Route index element={<Shop />} />
          <Route path="chair" element={<Chair />} />
          <Route path="all" element={<AllProduct />} />
          <Route path="golden-furniture" element={<GoldenFurniture />} />
          <Route path="railing" element={<Railing />} />
          <Route path="tea-table" element={<TeaTabel />} />
          <Route path="dining-table" element={<DiningTable />} />
          <Route path="bed" element={<Bed />} />
          <Route path="glass-railing" element={<GlassRailing />} />
          <Route path="steel-gate" element={<SteelGate />} />
          <Route path="steel-window" element={<SteelWindow />} />
          <Route path="acrylic-design" element={<AcrylicDesign />} />
          <Route path="cnc-design" element={<CncDesign />} />
          <Route path="cnc-frame" element={<CncFrame />} />
          <Route path="pani-puri-counter" element={<PaniPuri />} />
          <Route path="idli-dosa-counter" element={<IdliDosa />} />
          <Route path="steel-dj-sound-vehicle" element={<SteelDj />} />
          <Route path="lakshmi-mata-decorative-pavilion" element={<LakshmiPavilon />} />
          <Route path="sliding-window" element={<SlidingWindow />} />
          <Route path="chemical-door" element={<Chemicaldoor />} />
          <Route path="ss-design-maker" element={<SSDesignmaker />} />
        </Route>

        <Route path="/cart" element={<CartPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/community" element={<Community />} />
        <Route path="/support/api/auth/login" element={<Login />} />
        <Route path="/Support/api/auth/signup" element={<Signup />} />
        <Route path="/github-success" element={<GitHubSuccess />} />
        <Route path="/support/forgot-password" element={<ForgotPassword />} />


        <Route path="/admin" element={<ProtectedAdminRoute><Admin /></ProtectedAdminRoute>} />
        <Route path="/admin/add-product" element={<ProtectedAdminRoute><AddProduct /></ProtectedAdminRoute>} />
        <Route path="/admin/all-products" element={<ProtectedAdminRoute><ProductPage /></ProtectedAdminRoute>} />
        <Route path="/admin/register-admin" element={<ProtectedAdminRoute><RegisterAdmin /></ProtectedAdminRoute>} />
        <Route path="/admin/users" element={<ProtectedAdminRoute><Admin_users /></ProtectedAdminRoute>} />
        {/* <Route path="/admin/admin-chat" element={<ProtectedAdminRoute><AdminChat /></ProtectedAdminRoute>} /> */}

        <Route path="/privacy-policy" element={<PolicyPage />} />
        {/* <Route path="/livechat" element={<Chat />} /> */}


      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
      <SteelFooter />
    </>
  );
};

export default App;