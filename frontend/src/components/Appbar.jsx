import React from 'react';
import { AppBar, Box, Toolbar, Typography, Button } from '@mui/material';
import AgricultureIcon from '@mui/icons-material/Agriculture'; // ✅ valid icon
import { Link } from 'react-router-dom';

const Appbar = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: 'linear-gradient(to right, #a8e063, #56ab2f)', // ✅ green gradient
          color: 'white',
        }}
      >
        <Toolbar>
          {/* Logo + Brand */}
          <AgricultureIcon sx={{ mr: 1, color: 'white' }} /> 
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontWeight: 'bold', color: 'white' }}
          >
            FarmConnect
          </Typography>

          {/* Navigation Links */}
          <Button component={Link} to="/" sx={{ fontWeight: 'bold', color: 'white' }}>
            Home
          </Button>
          <Button component={Link} to="/about" sx={{ fontWeight: 'bold', color: 'white' }}>
            About Us
          </Button>
          <Button component={Link} to="/contact" sx={{ fontWeight: 'bold', color: 'white' }}>
            Contact
          </Button>

          {/* Auth Buttons */}
          <Button
            component={Link}
            to="/login"
            variant="outlined"
            sx={{
              ml: 2,
              fontWeight: 'bold',
              borderColor: 'white',
              color: 'white',
              borderRadius: '20px',
              '&:hover': {
                borderColor: '#f1f1f1',
                backgroundColor: 'rgba(255,255,255,0.1)',
              },
            }}
          >
            Login
          </Button>
          <Button
            component={Link}
            to="/signup"
            variant="contained"
            sx={{
              ml: 2,
              fontWeight: 'bold',
              backgroundColor: 'white',
              color: '#388e3c',
              borderRadius: '20px',
              '&:hover': { backgroundColor: '#f1f1f1' },
            }}
          >
            Sign Up
          </Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Appbar;
