import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import BusinessIcon from '@mui/icons-material/Business';
import GroupIcon from '@mui/icons-material/Group';
import StarIcon from '@mui/icons-material/Star';
import { FeatureBox } from './FeatureBox';

const Section = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 2),
  backgroundColor: theme.palette.grey[50],
}));

const features = [
  {
    icon: <StarIcon />,
    title: 'Quality Listings',
    description: 'Every property is vetted to meet our high standards of quality and value.',
  },
  {
    icon: <GroupIcon />,
    title: 'Expert Agents',
    description: 'Our network of professional agents is here to guide you every step of the way.',
  },
  {
    icon: <BusinessIcon />,
    title: 'Modern Platform',
    description: 'We leverage the latest technology to make your property search simple and effective.',
  },
];

const WhyChooseUs = () => (
  <Section>
    <Container maxWidth="lg">
      <Typography variant="h4" component="h2" align="center" fontWeight="bold" gutterBottom sx={{ mb: 5 }}>
        Why Choose INZOZI?
      </Typography>
      <Grid container spacing={4}>
        {features.map((feature) => (
          <Grid item xs={12} md={4} key={feature.title}>
            <FeatureBox icon={feature.icon} title={feature.title}>
              {feature.description}
            </FeatureBox>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Section>
);

export default WhyChooseUs;