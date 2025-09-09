import React from 'react';
import { Box, Typography, Link, IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto', // Pushes the footer to the bottom
        py: 3,
        px: 2,
        bgcolor: 'primary.main',
        color: 'white',
        textAlign: 'center',
      }}
    >
      <Typography variant="body2" sx={{ mb: 1 }}>
        &copy; {new Date().getFullYear()} INZOZI Real Estate. All rights reserved.
      </Typography>
      <Box sx={{ mb: 1 }}>
        <Link href="#" color="inherit" sx={{ mx: 1, textDecoration: 'none' }}>
          Privacy Policy
        </Link>
        <Link href="#" color="inherit" sx={{ mx: 1, textDecoration: 'none' }}>
          Terms of Service
        </Link>
        <Link href="#" color="inherit" sx={{ mx: 1, textDecoration: 'none' }}>
          Contact Us
        </Link>
      </Box>
      <Box>
        <IconButton href="#" color="inherit" aria-label="Facebook">
          <FacebookIcon />
        </IconButton>
        <IconButton href="#" color="inherit" aria-label="Twitter">
          <TwitterIcon />
        </IconButton>
        <IconButton href="#" color="inherit" aria-label="LinkedIn">
          <LinkedInIcon />
        </IconButton>
        <IconButton href="#" color="inherit" aria-label="Instagram">
          <InstagramIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Footer;
