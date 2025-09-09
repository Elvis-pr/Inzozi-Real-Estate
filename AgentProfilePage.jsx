import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Grid, Box, Alert, Skeleton, Avatar, Paper } from '@mui/material';
import { fetchAgentById, fetchListingsByAgent } from './api';
import ListingCard from './ListingCard';

const AgentProfilePage = () => {
  const { agentId } = useParams();
  const [agent, setAgent] = useState(null);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getAgentData = async () => {
      try {
        setLoading(true);
        const agentData = await fetchAgentById(agentId);
        const agentListings = await fetchListingsByAgent(agentId);
        setAgent(agentData);
        setListings(agentListings);
      } catch (err) {
        setError('Failed to fetch agent details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getAgentData();
  }, [agentId]);

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Skeleton variant="circular" width={120} height={120} sx={{ mx: 'auto', mb: 2 }} />
        <Skeleton variant="text" width="40%" sx={{ mx: 'auto', mb: 4 }} />
        <Grid container spacing={4}>
          {Array.from(new Array(3)).map((_, index) => (
            <Grid item key={index} xs={12} sm={6} md={4}>
              <Skeleton variant="rectangular" height={200} />
              <Skeleton />
              <Skeleton width="60%" />
            </Grid>
          ))}
        </Grid>
      </Container>
    );
  }

  if (error) {
    return <Container sx={{ py: 5 }}><Alert severity="error">{error}</Alert></Container>;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Paper elevation={2} sx={{ p: 4, textAlign: 'center', mb: 6 }}>
        <Avatar src={agent.photoURL} sx={{ width: 120, height: 120, mx: 'auto', mb: 2, fontSize: '3rem' }}>
          {agent.displayName ? agent.displayName.charAt(0) : agent.email.charAt(0)}
        </Avatar>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          {agent.displayName || 'Agent Profile'}
        </Typography>
        <Typography variant="h6" color="text.secondary">
          {agent.email}
        </Typography>
        {agent.bio && (
          <Typography variant="body1" sx={{ mt: 2, maxWidth: '700px', mx: 'auto' }}>{agent.bio}</Typography>
        )}
      </Paper>

      <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
        Listings by {agent.displayName || 'this Agent'}
      </Typography>
      <Grid container spacing={4}>
        {listings.map(listing => (
          <Grid item key={listing.id} xs={12} sm={6} md={4}>
            <ListingCard listing={listing} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default AgentProfilePage;