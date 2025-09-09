import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Drawer, List, ListItem, ListItemButton, ListItemText, Divider, useTheme } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import InzoziLogo from './InzoziLogo'; // Import the new logo
import { useAuth } from './AuthContext.jsx';
import useMediaQuery from '@mui/material/useMediaQuery';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  const navLinks = [
    { text: 'Listings', path: '/listings' },
    { text: 'About', path: '/about' },
    { text: 'Contact', path: '/contact' },
  ];

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', width: 250 }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        INZOZI
      </Typography>
      <Divider />
      <List>
        {navLinks.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton component={RouterLink} to={item.path}>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
        {currentUser && (
          <ListItem disablePadding>
            <ListItemButton component={RouterLink} to="/favorites">
              <ListItemText primary="My Favorites" />
            </ListItemButton>
          </ListItem>
        )}
        {currentUser && currentUser.role === 'agent' && (
           <ListItem disablePadding>
            <ListItemButton component={RouterLink} to="/dashboard">
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>
        )}
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        {currentUser ? (
          <Button variant="outlined" onClick={handleLogout} fullWidth>
            Logout
          </Button>
        ) : (
          <>
            <Button component={RouterLink} to="/login" fullWidth sx={{ mb: 1 }}>
              Login
            </Button>
            <Button variant="contained" component={RouterLink} to="/signup" fullWidth>
              Sign Up
            </Button>
          </>
        )}
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <RouterLink to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              <InzoziLogo />
            </RouterLink>
          </Typography>
          {isMobile ? (
            <IconButton color="inherit" aria-label="open drawer" edge="start" onClick={handleDrawerToggle}>
              <MenuIcon />
            </IconButton>
          ) : (
            <Box>
              {navLinks.map((item) => (
                <Button key={item.text} color="inherit" component={RouterLink} to={item.path}>{item.text}</Button>
              ))}
              {currentUser ? (
                <>
                  <Button color="inherit" component={RouterLink} to="/favorites">My Favorites</Button>
                  {currentUser.role === 'agent' && (
                    <Button color="inherit" component={RouterLink} to="/dashboard">Dashboard</Button>
                  )}
                  <Typography variant="body2" sx={{ mx: 2 }}>{currentUser.email}</Typography>
                  <Button variant="outlined" onClick={handleLogout} sx={{ color: 'white', borderColor: 'white' }}>Logout</Button>
                </>
              ) : (
                <>
                  <Button color="primary" component={RouterLink} to="/login" sx={{ ml: 2, color: 'white' }}>Login</Button>
                  <Button variant="contained" component={RouterLink} to="/signup" sx={{ ml: 1, backgroundColor: 'secondary.main', '&:hover': { backgroundColor: 'secondary.dark' } }}>Sign Up</Button>
                </>
              )}
            </Box>
          )}
        </Toolbar>
      </AppBar>
      <Drawer anchor="right" open={drawerOpen} onClose={handleDrawerToggle}>
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;
