import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute.jsx';

// Import Views
import Login from '../pages/Login.jsx';
import Register from '../pages/Register.jsx';
import Dashboard from '../pages/Dashboard.jsx';
import Farmers from '../pages/Farmers.jsx';
import AddFarmer from '../pages/AddFarmer.jsx';
import EditFarmer from '../pages/EditFarmer.jsx';
import Products from '../pages/Products.jsx';
import AddProduct from '../pages/AddProduct.jsx';
import EditProduct from '../pages/EditProduct.jsx';
import Transactions from '../pages/Transactions.jsx';
import Payments from '../pages/Payments.jsx';
import Profile from '../pages/Profile.jsx';
import NotFound from '../pages/NotFound.jsx';

// Import App Structural Base Layout
import { Layout } from '../layouts/Layout.jsx';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Anonymous Identity Coordination Nodes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Authenticated ERP Context Workspace Canvas */}
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="farmers" element={<Farmers />} />
        <Route path="farmers/add" element={<AddFarmer />} />
        <Route path="farmers/edit/:id" element={<EditFarmer />} />
        <Route path="products" element={<Products />} />
        <Route path="products/add" element={<AddProduct />} />
        <Route path="products/edit/:id" element={<EditProduct />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="payments" element={<Payments />} />
        <Route path="profile" element={<Profile />} />
        <Route path="404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
};