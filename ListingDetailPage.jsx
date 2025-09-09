import React, { useState, useEffect } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { Container, Box, Typography, Grid, CircularProgress, Alert, Paper, Chip, Divider, Button, Modal, TextField, Snackbar } from '@mui/material';
import BedIcon from '@mui/icons-material/Bed';
import BathtubIcon from '@mui/icons-material/Bathtub';
import SquareFootIcon from '@mui/icons-material/SquareFoot';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

const DetailItem = ({ icon, text }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
    {icon}
    <Typography variant="body1" sx={{ ml: 1 }}>{text}</Typography>
  </Box>
);
import { fetchListingById, sendAgentContactRequest } from './api';

const ListingDetailPage = () => {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });

  useEffect(() => {
    const getListing = async () => {
      try {
        setLoading(true);
        const data = await fetchListingById(id);
        setListing(data);
        if (data && data.imageUrls && data.imageUrls.length > 0) {
          setSelectedImage(data.imageUrls[0]);
        }
      } catch (err) {
        setError('Failed to fetch listing details. It may not exist.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getListing();
  }, [id]);

  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const contactDetails = {
      listingId: listing.id,
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };
    try {
      const response = await sendAgentContactRequest(contactDetails);
      setSnackbar({ open: true, message: response.message || 'Your message has been sent!' });
    } catch (apiError) {
      console.error("Failed to send contact request:", apiError);
      setSnackbar({ open: true, message: 'Error: Could not send your message.' });
    } finally {
      handleCloseModal();
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Container sx={{ py: 5 }}><Alert severity="error">{error}</Alert></Container>;
  }

  if (!listing) {
    return null;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Paper elevation={3}>
        <Grid container>
          <Grid item xs={12} md={7}>
            <Box
              sx={{ p: 2 }}
            >
              <Box
                component="img"
                src={selectedImage}
                alt={listing.title}
                sx={{ width: '100%', height: 'auto', maxHeight: '500px', objectFit: 'cover', borderRadius: 2, mb: 2 }}
              />
              <Grid container spacing={1}>
                {listing.imageUrls.map((url, index) => (
                  <Grid item key={index} xs={3}>
                    <Box
                      component="img"
                      src={url}
                      alt={`${listing.title} thumbnail ${index + 1}`}
                      onClick={() => setSelectedImage(url)}
                      sx={{ width: '100%', height: 'auto', borderRadius: 1, cursor: 'pointer', border: selectedImage === url ? '2px solid' : '2px solid transparent', borderColor: 'primary.main' }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>
          <Grid item xs={12} md={5}>
            <Box sx={{ p: 4 }}>
              <Chip label={listing.type} color="primary" sx={{ mb: 2 }} />
              <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                {listing.title}
              </Typography>
              <Typography variant="h4" color="secondary.main" sx={{ fontWeight: 'bold', mb: 2 }}>
                {new Intl.NumberFormat('fr-RW', { style: 'currency', currency: 'RWF', minimumFractionDigits: 0 }).format(listing.price)}
                <Typography variant="body1" component="span" color="text.secondary"> /month</Typography>
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-around', my: 3 }}>
                <DetailItem icon={<BedIcon />} text={`${listing.bedrooms} Beds`} />
                <DetailItem icon={<BathtubIcon />} text={`${listing.bathrooms} Baths`} />
                <DetailItem icon={<SquareFootIcon />} text={`${listing.area} m²`} />
              </Box>
              <Divider sx={{ my: 2 }} />
              <Typography variant="body1" color="text.secondary" paragraph>{listing.description}</Typography>
              {listing.agentId && (
                <Typography variant="body2" sx={{ mt: 2 }}>
                  Listed by: <RouterLink to={`/agent/${listing.agentId}`}>View Agent Profile</RouterLink>
                </Typography>
              )}
              <Button variant="contained" color="secondary" size="large" onClick={handleOpenModal} sx={{ mt: 2 }}>
                Contact Agent
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
      <Modal
        open={modalOpen}
        onClose={handleCloseModal}
        aria-labelledby="contact-agent-modal-title"
      >
        <Box sx={modalStyle} component="form" onSubmit={handleContactSubmit}>
          <Typography id="contact-agent-modal-title" variant="h6" component="h2" sx={{ mb: 2 }}>
            Contact Agent about {listing.title}
          </Typography>
          <TextField
            margin="normal"
            required
            fullWidth
            id="name"
            label="Your Name"
            name="name"
            autoFocus
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Your Email"
            name="email"
            type="email"
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="message"
            label="Your Message"
            name="message"
            multiline
            rows={4}
            defaultValue={`I am interested in ${listing.title}. Please provide more details.`}
          />
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
            Send Message
          </Button>
        </Box>
      </Modal>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        message={snackbar.message}
      />
    </Container>
  );
};

export default ListingDetailPage;