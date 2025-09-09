import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, Alert, Skeleton } from '@mui/material';
import { useAuth } from './AuthContext';
import { fetchListingsByIds } from './api';
import ListingCard from './ListingCard';

const FavoritesPage = () => {
  const { favorites } = useAuth();
  const [favoriteListings, setFavoriteListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getListings = async () => {
      if (favorites.length === 0) {
        setFavoriteListings([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const userFavorites = await fetchListingsByIds(favorites);
        setFavoriteListings(userFavorites);
      } catch (err) {
        setError('Failed to fetch favorite listings.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getListings();
  }, [favorites]);

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
        My Favorite Listings
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && favoriteListings.length === 0 && (
        <Typography variant="h6" color="text.secondary" align="center" sx={{ mt: 5 }}>
          You haven't saved any favorites yet. Start exploring and click the heart icon on any listing!
        </Typography>
      )}
      <Grid container spacing={4}>
        {loading ? (
          Array.from(new Array(3)).map((_, index) => (
            <Grid item key={index} xs={12} sm={6} md={4}>
              <Skeleton variant="rectangular" height={200} />
              <Skeleton />
              <Skeleton width="60%" />
            </Grid>
          ))
        ) : (
          favoriteListings.map(listing => (
            <Grid item key={listing.id} xs={12} sm={6} md={4}>
              <ListingCard listing={listing} />
            </Grid>
          ))
        )}
      </Grid>
    </Container>
  );
};

export default FavoritesPage;