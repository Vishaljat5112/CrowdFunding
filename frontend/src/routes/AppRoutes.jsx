import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/common/Home.jsx";
import Login from "../pages/common/Login.jsx";
import Register from "../pages/common/Register.jsx";

import ProtectedRoute from "./ProtectedRoute.jsx";

import CreatorDashboard from "../pages/user/CreatorDashboard.jsx";
import CreateCampaign from "../pages/user/CreateCampaign.jsx";

import AdminLogin from "../pages/admin/AdminLogin.jsx";
import AdminDashboard from "../pages/admin/AdminDashboard.jsx";
import CategoryManager from "../pages/admin/CategoryManager.jsx";
import PendingCampaigns from "../pages/admin/PendingCampaigns";
import ApprovedCampaigns from "../pages/admin/ApprovedCampaigns";
import Campaigns from "../pages/common/Campaigns.jsx";
import PricingPage from "../components/PricingPage.jsx";
import CodeOfPractice from "../components/CodeOfPractice.jsx";
import ContactUs from "../components/ContactUs.jsx";


const AppRoutes = () => {
    return (
        <BrowserRouter>
        <Routes>
            //common
            <Route path="/" element={<Home/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/register" element={<Register/>}/>
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/pricingpage" element={<PricingPage/>}/>
            <Route path="/code-of-practice" element={<CodeOfPractice/>}/>
            <Route path="/contact-us" element={<ContactUs/>}/>


            //creator
            
            <Route path="/creator/create" element={<CreateCampaign/>}/>

            //admin

            <Route path="/admin/login" element={<AdminLogin/>}/>

            <Route element={<ProtectedRoute />}>
  <Route path="/admin/dashboard" element={<AdminDashboard />} />
  <Route path="/admin/category" element={<CategoryManager />} />
  <Route path="/admin/pending" element={<PendingCampaigns />} />
  <Route path="/admin/approved" element={<ApprovedCampaigns />} />
</Route>


            
            
            
            
            </Routes></BrowserRouter>
    );
};

export default AppRoutes;