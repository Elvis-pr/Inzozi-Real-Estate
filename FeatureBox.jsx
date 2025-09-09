import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import PropTypes from 'prop-types';

export const FeatureBox = ({ icon, title, children }) => (
  <Box sx={{ textAlign: 'center', p: 3 }}>
    <Avatar sx={{ bgcolor: 'primary.main', margin: '0 auto 16px', width: 56, height: 56 }}>
      {icon}
    </Avatar>
    <Typography variant="h6" gutterBottom>{title}</Typography>
    <Typography variant="body1" color="text.secondary">{children}</Typography>
  </Box>
);

FeatureBox.propTypes = {
  icon: PropTypes.element.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};