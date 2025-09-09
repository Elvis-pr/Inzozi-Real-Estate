import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from './AuthContext';

const DashboardPage = () => {
  const { currentUser } = useAuth();

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
        Agent Dashboard
      </Typography>
      <Typography variant="h6" sx={{ mb: 4 }}>
        Welcome back, {currentUser?.email}!
      </Typography>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button variant="contained" size="large" component={RouterLink} to="/dashboard/create-listing">
          Add New Listing
        </Button>
        <Button variant="outlined" size="large" component={RouterLink} to="/dashboard/manage-listings">
          Manage My Listings
        </Button>
        <Button variant="outlined" size="large" component={RouterLink} to="/dashboard/edit-profile">
          Edit My Profile
        </Button>
        {/* We will add a list of managed properties here later */}
      </Box>
    </Container>
  );
};

export default DashboardPage;