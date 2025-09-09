import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, CircularProgress, Alert } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useAuth } from './AuthContext';
import { fetchListingsByAgent, deleteListing } from './api';

const ManageListingsPage = () => {
  const { currentUser } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const getAgentListings = async () => {
      if (!currentUser) return;
      try {
        setLoading(true);
        const agentListings = await fetchListingsByAgent(currentUser.uid);
        setListings(agentListings);
      } catch (err) {
        setError('Failed to fetch your listings.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getAgentListings();
  }, [currentUser]);

  const handleDelete = async (listingId) => {
    if (window.confirm('Are you sure you want to delete this listing? This action cannot be undone.')) {
      try {
        await deleteListing(listingId);
        setListings(prev => prev.filter(listing => listing.id !== listingId));
      } catch (err) {
        setError('Failed to delete the listing. Please try again.');
        console.error(err);
      }
    }
  };

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}><CircularProgress /></Box>;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
        Manage My Listings
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {listings.length === 0 ? (
        <Typography>You have not created any listings yet.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Price (RWF/month)</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {listings.map((listing) => (
                <TableRow key={listing.id}>
                  <TableCell component="th" scope="row">
                    <Typography component={RouterLink} to={`/listings/${listing.id}`} sx={{ textDecoration: 'none', color: 'primary.main' }}>
                      {listing.title}
                    </Typography>
                  </TableCell>
                  <TableCell>{listing.type}</TableCell>
                  <TableCell>{new Intl.NumberFormat('fr-RW').format(listing.price)}</TableCell>
                  <TableCell align="right">
                    <IconButton component={RouterLink} to={`/dashboard/edit-listing/${listing.id}`} aria-label="edit">
                      <EditIcon />
                    </IconButton>
                    <IconButton onClick={() => handleDelete(listing.id)} aria-label="delete" color="error">
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default ManageListingsPage;