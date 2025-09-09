import React from 'react';
import { Box, Typography, Card, CardMedia, CardContent, Button, Chip, IconButton } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import PropTypes from 'prop-types';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import BedIcon from '@mui/icons-material/Bed';
import BathtubIcon from '@mui/icons-material/Bathtub';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

const ListingCard = ({ listing, locale = 'fr-RW', currency = 'RWF' }) => {
  const { currentUser, favorites, toggleFavorite } = useAuth();
  const navigate = useNavigate();

  const isFavorited = currentUser ? favorites.includes(listing.id) : false;

  const handleFavoriteClick = (e) => {
    e.preventDefault(); // Prevent navigation when clicking the icon
    if (currentUser) {
      toggleFavorite(listing.id);
    } else {
      // Prompt user to log in
      navigate('/login');
    }
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'box-shadow 0.3s', '&:hover': { boxShadow: 6 } }}>
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="200"
          image={listing.imageUrls[0]}
          alt={listing.title}
        />
        <IconButton onClick={handleFavoriteClick} sx={{ position: 'absolute', top: 8, right: 8, color: 'white', backgroundColor: 'rgba(0, 0, 0, 0.4)', '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.6)'} }}>
          {isFavorited ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon color="inherit" />}
        </IconButton>
      </Box>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography gutterBottom variant="h6" component="h2" noWrap>
            {listing.title}
          </Typography>
          <Chip label={listing.type} color="primary" size="small" />
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: '2',
          WebkitBoxOrient: 'vertical',
          height: '2.5em' // Approx 2 lines
        }}>
          {listing.description}
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, color: 'text.secondary' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <BedIcon sx={{ mr: 0.5, fontSize: '1.1rem' }} />
            <Typography variant="body2">{listing.bedrooms}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <BathtubIcon sx={{ mr: 0.5, fontSize: '1.1rem' }} />
            <Typography variant="body2">{listing.bathrooms}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <SquareFootIcon sx={{ mr: 0.5, fontSize: '1.1rem' }} />
            <Typography variant="body2">{listing.area} m²</Typography>
          </Box>
        </Box>
        <Typography variant="h6" component="p" sx={{ my: 2, fontWeight: 'bold' }}>
          {new Intl.NumberFormat(locale, { style: 'currency', currency: currency, minimumFractionDigits: 0 }).format(listing.price)}
          <Typography variant="caption" color="text.secondary"> /month</Typography>
        </Typography>
      </CardContent>
      <Box sx={{ p: 2, pt: 0 }}>
        <Button component={RouterLink} to={`/listings/${listing.id}`} variant="contained" fullWidth>
          View Details
        </Button>
      </Box>
    </Card>
  );
};

ListingCard.propTypes = {
  listing: PropTypes.object.isRequired,
  locale: PropTypes.string,
  currency: PropTypes.string,
};

export default ListingCard;