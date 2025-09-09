import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Alert, Paper, Container, Skeleton, Button, CircularProgress } from '@mui/material';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Link as RouterLink } from 'react-router-dom';
import L from 'leaflet';
import { fetchListingsFromAPI } from './api'; // Import the fetch function
import ListingCard from './ListingCard';
import Filters from './Filters.jsx';
import { PRICE_RANGE } from './constants';
 
const MapUpdater = ({ listings }) => {
  const map = useMap();
  useEffect(() => {
    if (listings.length > 0) {
      const bounds = L.latLngBounds(listings.map(l => [l.lat, l.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [listings, map]);
  return null;
};

const ListingsPage = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [lastVisible, setLastVisible] = useState(null);
  const [isLastPage, setIsLastPage] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [filters, setFilters] = useState({
    type: 'All',
    maxPrice: PRICE_RANGE.MAX,
    searchTerm: '',
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setAppliedFilters(filters);
    }, 500); // 500ms delay

    return () => clearTimeout(debounceTimer);
  }, [filters]);

  useEffect(() => {
    const abortController = new AbortController();

    const getListings = async () => {
      try {
        setLoading(true);
        setListings([]); // Reset listings when filters change
        setIsLastPage(false);
        // Pass the abort signal to your fetch function
        const { listings: data, lastDoc } = await fetchListingsFromAPI(appliedFilters, { signal: abortController.signal });
        setListings(data);
        setLastVisible(lastDoc);
        if (!lastDoc) setIsLastPage(true);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Failed to fetch listings. Please try again later.');
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    };

    getListings();
    return () => abortController.abort();
  }, [appliedFilters]);

  const handleLoadMore = async () => {
    if (loadingMore || isLastPage) return;

    setLoadingMore(true);
    try {
      const { listings: data, lastDoc } = await fetchListingsFromAPI(appliedFilters, { lastVisible });
      setListings(prev => [...prev, ...data]);
      setLastVisible(lastDoc);
      if (!lastDoc) {
        setIsLastPage(true);
      }
    } catch (err) {
      setError('Failed to load more listings.');
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    setMapReady(true);
  }, []);

  if (error) {
    return <Alert severity="error" sx={{ m: 5 }}>{error}</Alert>;
  }

  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>
      <Box sx={{ mb: 5 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ mb: 2, fontWeight: 'bold' }}>
          Our Latest Listings
        </Typography>
        <Typography variant="h6" component="p" align="center" color="text.secondary">
          Explore our curated selection of properties available for you.
        </Typography>
      </Box>

      <Paper elevation={2} sx={{ mb: 5 }}>
        <Filters filters={filters} onFilterChange={handleFilterChange} />
      </Paper>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Grid container spacing={4}>
            {loading ? (
              Array.from(new Array(6)).map((_, index) => (
                <Grid item key={index} xs={12} sm={6}>
                  <Skeleton variant="rectangular" height={200} />
                  <Skeleton />
                  <Skeleton width="60%" />
                </Grid>
              ))
            ) : listings.length > 0 ? (
              listings.map((listing) => (
                <Grid item key={listing.id} xs={12} sm={6}>
                  <ListingCard listing={listing} />
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Typography variant="subtitle1" sx={{ mt: 5, textAlign: 'center' }}>
                  No listings match the current filters.
                </Typography>
              </Grid>
            )}
            {!loading && !isLastPage && (
              <Grid item xs={12} sx={{ textAlign: 'center', mt: 2 }}>
                <Button variant="contained" onClick={handleLoadMore} disabled={loadingMore}>
                  {loadingMore ? <CircularProgress size={24} color="inherit" /> : 'Load More'}
                </Button>
              </Grid>
            )}
          </Grid>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ height: '80vh', position: 'sticky', top: '20px' }}>
            {mapReady && (
              <MapContainer center={[-1.9441, 30.0619]} zoom={12} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <MapUpdater listings={listings} />
                {listings.map((listing) => (
                  <Marker key={listing.id} position={[listing.lat, listing.lng]}><Popup><Typography variant="subtitle2" component={RouterLink} to={`/listings/${listing.id}`}>{listing.title}</Typography></Popup></Marker>
                ))}
              </MapContainer>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ListingsPage;