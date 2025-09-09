import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Container, Grid, CircularProgress } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import { fetchListingsFromAPI } from './api';
import ListingCard from './ListingCard.jsx'; // Reusable Listing Card
import WhyChooseUs from './WhyChooseUs'; // Reusable "Why Choose Us" section

const HeroSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  backgroundColor: theme.palette.grey[100],
  padding: theme.spacing(10, 2),
}));

const Section = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 2),
}));

const CtaSection = styled(Section)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: 'white',
}));

const HomePage = () => {
  const [featuredListings, setFeaturedListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const abortController = new AbortController();
    const getFeaturedListings = async () => {
      try {
        setLoading(true);
        const { listings } = await fetchListingsFromAPI({}, { signal: abortController.signal });
        // Get the first 3 listings as featured
        setFeaturedListings(listings.slice(0, 3));
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Failed to fetch featured listings:', error);
        }
      } finally {
        setLoading(false);
      }
    };
    getFeaturedListings();
    return () => abortController.abort(); // Cleanup function
  }, []);

  return (
    <Box>
      <HeroSection>
        <Container maxWidth="md">
          <Typography
            variant="h2"
            component="h1"
            fontWeight="bold"
            gutterBottom
          >
            Your Dream Home Awaits with INZOZI
          </Typography>
          <Typography variant="h5" component="p" color="text.secondary" sx={{ mb: 4 }}>
            Discover the finest properties in Rwanda with a seamless and trustworthy experience. Let's find your perfect home together.
          </Typography>
          <Button
            component={RouterLink}
            to="/listings"
            variant="contained"
            color="secondary"
            size="large"
            endIcon={<ArrowForwardIcon />}
          >
            Explore Properties
          </Button>
        </Container>
      </HeroSection>

      <Section>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" align="center" fontWeight="bold" gutterBottom color="primary.main">
            Featured Listings
          </Typography>
          <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 5 }}>
            Handpicked properties we think you'll love.
          </Typography>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <CircularProgress />
            </Box>
          ) : (
            <Grid container spacing={4}>
              {featuredListings.map((listing) => (
                <Grid item key={listing.id} xs={12} sm={6} md={4}>
                  <ListingCard listing={listing} />
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Section>

      <Section sx={{ backgroundColor: 'background.default' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="/representative-house.jpg"
                alt="A beautiful modern house representing INZOZI properties"
                sx={{
                  width: '100%',
                  borderRadius: 2,
                  boxShadow: 6,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h4" component="h2" fontWeight="bold" gutterBottom>
                Find More Than a House, Discover a Home
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                At INZOZI, we understand that a home is more than just a property. It's a space for your dreams to grow. Our commitment is to provide you with a curated selection of the finest homes, ensuring that every listing meets our high standards for quality, comfort, and value.
              </Typography>
              <Button
                component={RouterLink}
                to="/about"
                variant="outlined"
                color="primary"
                size="large"
                sx={{ mt: 2 }}
              >
                Learn More About Us
              </Button>
            </Grid>
          </Grid>
        </Container>
      </Section>

      <WhyChooseUs />

      <CtaSection>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h4" component="h2" fontWeight="bold" gutterBottom>
            Ready to Find Your Home?
          </Typography>
          <Button
            component={RouterLink}
            to="/listings"
            variant="contained"
            color="secondary"
            size="large"
            sx={{ mt: 2 }}
          >
            Browse All Listings
          </Button>
        </Container>
      </CtaSection>
    </Box>
  );
};

export default HomePage;