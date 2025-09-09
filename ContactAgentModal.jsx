import React from 'react';
import PropTypes from 'prop-types';
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

const ContactAgentModal = ({ open, onClose, listingTitle }) => {
  const handleSubmit = (event) => {
    event.preventDefault();
    // Here you would typically handle form submission, e.g., send an email or API request.
    // For this demo, we'll just log it and close the modal.
    const formData = new FormData(event.currentTarget);
    console.log({
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
      listing: listingTitle,
    });
    onClose(); // Close modal on successful submission
  };

  return (
    <Modal open={open} onClose={onClose} aria-labelledby="contact-agent-modal-title">
      <Box sx={modalStyle} component="form" onSubmit={handleSubmit}>
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: 'absolute', right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
        <Typography id="contact-agent-modal-title" variant="h6" component="h2">
          Inquire about {listingTitle}
        </Typography>
        <Typography sx={{ mt: 2 }}>
          Fill out the form below and an agent will get back to you shortly.
        </Typography>
        <TextField margin="normal" required fullWidth id="name" label="Your Name" name="name" autoComplete="name" autoFocus />
        <TextField margin="normal" required fullWidth id="email" label="Email Address" name="email" autoComplete="email" />
        <TextField margin="normal" required fullWidth name="message" label="Your Message" id="message" multiline rows={4} defaultValue={`I am interested in ${listingTitle}.`} />
        <Button type="submit" fullWidth variant="contained" color="secondary" sx={{ mt: 3, mb: 2 }}>
          Send Message
        </Button>
      </Box>
    </Modal>
  );
};

ContactAgentModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  listingTitle: PropTypes.string.isRequired,
};

export default ContactAgentModal;