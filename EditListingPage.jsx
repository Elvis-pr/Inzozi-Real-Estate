import React, { useState, useEffect } from 'react';
import { Container, Typography, TextField, Button, Box, Grid, FormControl, InputLabel, Select, MenuItem, CircularProgress, Alert, IconButton } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';
import { useAuth } from './AuthContext';
import { fetchListingById, updateListing, uploadImages, deleteImageByUrl } from './api';
import { PROPERTY_TYPES } from './constants';

const EditListingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [listingData, setListingData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newImageFiles, setNewImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  useEffect(() => {
    const getListing = async () => {
      try {
        setLoading(true);
        const data = await fetchListingById(id);
        // Ensure the current user is the agent who created the listing
        if (data.agentId !== currentUser.uid) {
          setError("You are not authorized to edit this listing.");
          return;
        }
        setListingData(data);
        setImagePreviews(data.imageUrls || []);
      } catch (err) {
        setError("Failed to fetch listing data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getListing();
  }, [id, currentUser.uid]);
  
  // Clean up object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      imagePreviews.forEach(url => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [imagePreviews]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setListingData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleImageChange = (e) => {
    if (e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      setNewImageFiles(prev => [...prev, ...files]);
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setImagePreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const handleRemoveImage = (url, index) => {
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
    // If it's an existing URL, we'll handle deletion on submit. For now, just update the data.
    setListingData(prev => ({ ...prev, imageUrls: prev.imageUrls.filter(imgUrl => imgUrl !== url) }));
    // If it's a new file preview, remove the file from the upload queue
    if (url.startsWith('blob:')) {
      const fileIndex = imagePreviews.slice(0, index).filter(p => p.startsWith('blob:')).length;
      setNewImageFiles(prev => prev.filter((_, i) => i !== fileIndex));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let finalImageUrls = listingData.imageUrls || [];

      // Upload new images if any
      if (newImageFiles.length > 0) {
        const uploadedUrls = await uploadImages(newImageFiles, currentUser.uid);
        finalImageUrls = [...finalImageUrls, ...uploadedUrls];
      }

      const dataToUpdate = {
        ...listingData,
        imageUrls: finalImageUrls,
        price: Number(listingData.price),
        bedrooms: Number(listingData.bedrooms),
        bathrooms: Number(listingData.bathrooms),
        area: Number(listingData.area),
        lat: Number(listingData.lat),
        lng: Number(listingData.lng),
      };
      
      await updateListing(id, dataToUpdate);
      navigate(`/listings/${id}`);
    } catch (err) {
      setError('Failed to update listing. Please check the details and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}><CircularProgress /></Box>;
  }

  if (error) {
    return <Container sx={{ py: 5 }}><Alert severity="error">{error}</Alert></Container>;
  }

  if (!listingData) {
    return null;
  }

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
        Edit Listing
      </Typography>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField name="title" label="Property Title" value={listingData.title} onChange={handleChange} required fullWidth />
          </Grid>
          <Grid item xs={12}>
            <TextField name="description" label="Description" value={listingData.description} onChange={handleChange} required fullWidth multiline rows={4} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField name="price" label="Price (RWF per month)" type="number" value={listingData.price} onChange={handleChange} required fullWidth />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth required>
              <InputLabel>Property Type</InputLabel>
              <Select name="type" value={listingData.type} label="Property Type" onChange={handleChange}>
                {PROPERTY_TYPES.filter(t => t !== 'All').map(type => (
                  <MenuItem key={type} value={type}>{type}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField name="bedrooms" label="Bedrooms" type="number" value={listingData.bedrooms} onChange={handleChange} required fullWidth />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField name="bathrooms" label="Bathrooms" type="number" value={listingData.bathrooms} onChange={handleChange} required fullWidth />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField name="area" label="Area (m²)" type="number" value={listingData.area} onChange={handleChange} required fullWidth />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField name="lat" label="Latitude" type="number" value={listingData.lat} onChange={handleChange} required fullWidth />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField name="lng" label="Longitude" type="number" value={listingData.lng} onChange={handleChange} required fullWidth />
          </Grid>
          <Grid item xs={12}>
            <Button variant="outlined" component="label" fullWidth>
              Upload More Images
              <input type="file" hidden multiple onChange={handleImageChange} />
            </Button>
            <Grid container spacing={2} sx={{ mt: 2 }}>
              {imagePreviews.map((preview, index) => (
                <Grid item key={preview} xs={6} sm={4} md={3}>
                  <Box sx={{ position: 'relative' }}>
                    <Box
                      component="img"
                      src={preview}
                      alt={`preview ${index}`}
                      sx={{ width: '100%', height: 100, objectFit: 'cover', borderRadius: 1 }}
                    />
                    <IconButton
                      size="small"
                      onClick={() => handleRemoveImage(preview, index)}
                      sx={{
                        position: 'absolute',
                        top: -5,
                        right: -5,
                        backgroundColor: 'rgba(255, 255, 255, 0.7)',
                      }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
          <Grid item xs={12}>
            <Button type="submit" variant="contained" size="large" disabled={loading} fullWidth>
              {loading ? <CircularProgress size={24} /> : 'Save Changes'}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default EditListingPage;