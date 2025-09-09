import React from 'react';
import { Grid, FormControl, InputLabel, Select, MenuItem, Slider, Typography, Button, TextField } from '@mui/material';
import PropTypes from 'prop-types';
import { PROPERTY_TYPES, PRICE_RANGE } from './constants';

const Filters = ({ filters, onFilterChange }) => {
  const handleTypeChange = (event) => {
    onFilterChange({ ...filters, type: event.target.value });
  };

  const handlePriceChange = (event, newValue) => {
    onFilterChange({ ...filters, maxPrice: newValue });
  };

  const handleSearchChange = (event) => {
    onFilterChange({ ...filters, searchTerm: event.target.value });
  };

  const handleReset = () => {
    onFilterChange({
      type: 'All',
      maxPrice: PRICE_RANGE.MAX,
      searchTerm: '',
    });
  };

  return (
    <Grid container spacing={2} alignItems="center" sx={{ p: 2 }}>
      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Search by keyword"
          variant="outlined"
          value={filters.searchTerm}
          onChange={handleSearchChange}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <FormControl fullWidth variant="outlined">
          <InputLabel id="type-filter-label">Property Type</InputLabel>
          <Select
            labelId="type-filter-label"
            value={filters.type}
            label="Property Type"
            onChange={handleTypeChange}
          >
            {PROPERTY_TYPES.map((type) => (
              <MenuItem key={type} value={type}>{type}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Typography id="price-slider-label" gutterBottom>
          Max Price: {new Intl.NumberFormat('fr-RW', { style: 'currency', currency: 'RWF', minimumFractionDigits: 0 }).format(filters.maxPrice)}
        </Typography>
        <Slider
          aria-labelledby="price-slider-label"
          value={filters.maxPrice}
          onChange={handlePriceChange}
          min={PRICE_RANGE.MIN}
          max={PRICE_RANGE.MAX}
          step={PRICE_RANGE.STEP}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => new Intl.NumberFormat('fr-RW', { notation: 'compact', compactDisplay: 'short' }).format(value)}
        />
      </Grid>
      <Grid item xs={12} md={2} sx={{ textAlign: 'right' }}>
        <Button variant="outlined" onClick={handleReset} fullWidth>
          Reset
        </Button>
      </Grid>
    </Grid>
  );
};

Filters.propTypes = {
  filters: PropTypes.shape({
    type: PropTypes.string.isRequired,
    maxPrice: PropTypes.number.isRequired,
    searchTerm: PropTypes.string,
  }).isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default Filters;
