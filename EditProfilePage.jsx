import React, { useState, useEffect } from 'react';
import { Container, Typography, TextField, Button, Box, CircularProgress, Alert, Avatar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { updateUserProfile } from './api';

const EditProfilePage = () => {
  const { currentUser, reloadUser } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState({
    displayName: '',
    bio: '',
    photoURL: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (currentUser) {
      setProfileData({
        displayName: currentUser.displayName || '',
        bio: currentUser.bio || '',
        photoURL: currentUser.photoURL || '',
      });
    }
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await updateUserProfile(currentUser.uid, profileData);
      await reloadUser(); // Reload user data in the context
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to update profile.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
        Edit My Profile
      </Typography>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
          <Avatar src={profileData.photoURL} sx={{ width: 120, height: 120, fontSize: '3rem' }}>
            {profileData.displayName ? profileData.displayName.charAt(0) : currentUser?.email.charAt(0)}
          </Avatar>
        </Box>
        <TextField
          fullWidth
          margin="normal"
          name="displayName"
          label="Display Name"
          value={profileData.displayName}
          onChange={handleChange}
        />
        <TextField
          fullWidth
          margin="normal"
          name="photoURL"
          label="Photo URL"
          value={profileData.photoURL}
          onChange={handleChange}
          helperText="Enter a URL for your profile picture."
        />
        <TextField
          fullWidth
          margin="normal"
          name="bio"
          label="Your Bio"
          multiline
          rows={4}
          value={profileData.bio}
          onChange={handleChange}
          helperText="Tell clients a little about yourself."
        />
        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 3 }}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Save Profile'}
        </Button>
      </Box>
    </Container>
  );
};

export default EditProfilePage;