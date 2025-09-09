import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import WhyChooseUs from './WhyChooseUs';

const AboutHero = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  padding: theme.spacing(10, 2),
  textAlign: 'center',
}));

const AboutPage = () => {
  return (
    <Box>
      <AboutHero>
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            About INZOZI Real Estate
          </Typography>
          <Typography variant="h5" color="text.secondary">
            Turning your housing dreams into reality.
          </Typography>
        </Container>
      </AboutHero>

      <Box sx={{ backgroundColor: 'white' }}>
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
                Our Mission
              </Typography>
              <Typography variant="body1" paragraph color="text.secondary">
                At INZOZI, which means "dreams" in Kinyarwanda, our mission is simple: to provide a seamless and trustworthy platform for finding your perfect home. We believe that everyone deserves a place they can truly call their own, and we are dedicated to making that dream a reality through technology, expertise, and a commitment to our clients.
              </Typography>
              <Typography variant="body1" paragraph color="text.secondary">
                We connect buyers, sellers, and renters with an extensive network of high-quality properties and professional agents, ensuring every transaction is smooth, transparent, and successful.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="/about-us-image.jpg"
                alt="Modern house"
                sx={{
                  width: '100%',
                  borderRadius: 2, // Uses theme.spacing
                  boxShadow: 3,    // Uses a predefined theme shadow
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      <WhyChooseUs />
    </Box>
  );
};

export default AboutPage;