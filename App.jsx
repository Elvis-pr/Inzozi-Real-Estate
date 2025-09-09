import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import Navbar from './Navbar';
import Footer from './Footer';
import HomePage from './HomePage';
import ListingsPage from './ListingsPage';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage';
import ListingDetailPage from './ListingDetailPage.jsx';
import { AuthProvider } from './AuthContext.jsx';
import LoginPage from './LoginPage.jsx';
import SignupPage from './SignupPage.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import FavoritesPage from './FavoritesPage.jsx';
import AdminRoute from './AdminRoute.jsx';
import DashboardPage from './DashboardPage.jsx';
import CreateListingPage from './CreateListingPage.jsx';
import ManageListingsPage from './ManageListingsPage.jsx';
import EditListingPage from './EditListingPage.jsx';
import AgentProfilePage from './AgentProfilePage.jsx';
import EditProfilePage from './EditProfilePage.jsx';

const AppLayout = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Navbar />
    <Box component="main" sx={{ flexGrow: 1 }}>
      <Outlet />
    </Box>
    <Footer />
  </Box>
);

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="listings/:id" element={<ListingDetailPage />} />
          <Route path="listings" element={<ListingsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignupPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="favorites" element={<FavoritesPage />} />
          </Route>
          <Route element={<AdminRoute />}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="dashboard/create-listing" element={<CreateListingPage />} />
            <Route path="dashboard/edit-listing/:id" element={<EditListingPage />} />
            <Route path="dashboard/edit-profile" element={<EditProfilePage />} />
          <Route path="agent/:agentId" element={<AgentProfilePage />} />
            <Route path="dashboard/manage-listings" element={<ManageListingsPage />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;