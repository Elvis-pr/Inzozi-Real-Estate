import React from 'react';
import { Box, Container, Typography, Grid, TextField, Button, Paper } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const ContactInfoItem = ({ icon, text }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
    {icon}
    <Typography variant="body1" sx={{ ml: 2 }}>{text}</Typography>
  </Box>
);

const ContactPage = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h2" component="h1" align="center" gutterBottom sx={{ fontWeight: 'bold' }}>
        Get In Touch
      </Typography>
      <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 8 }}>
        We're here to help you find your dream home. Contact us anytime.
      </Typography>

      <Grid container spacing={5}>
        <Grid item xs={12} md={5}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
            Contact Information
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Fill up the form and our team will get back to you within 24 hours.
          </Typography>
          <ContactInfoItem icon={<PhoneIcon color="primary" />} text="+250 787 143 784" />
          <ContactInfoItem icon={<EmailIcon color="primary" />} text="contact@inzozi.com" />
          <ContactInfoItem icon={<LocationOnIcon color="primary" />} text="Kigali, Rwanda" />
        </Grid>

        <Grid item xs={12} md={7}>
          <Paper elevation={3} sx={{ p: 4 }}>
            <form>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField required fullWidth id="name" name="name" label="Your Name" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField required fullWidth id="email" name="email" label="Your Email" type="email" />
                </Grid>
                <Grid item xs={12}>
                  <TextField required fullWidth multiline rows={6} id="message" name="message" label="Message" />
                </Grid>
                <Grid item xs={12}>
                  <Button type="submit" variant="contained" size="large" fullWidth>
                    Send Message
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ContactPage;