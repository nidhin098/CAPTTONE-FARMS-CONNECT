import React from 'react';
import { Box, Grid, Typography, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => (
  <Box sx={{ backgroundColor: '#1b1b1b', color: 'white', p: 4, mt: 4 }}>
    <Grid container spacing={4}>
      <Grid item xs={12} md={3}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          FarmConnect
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          Empowering Kerala's farmers with technology and community support.
        </Typography>
      </Grid>

      <Grid item xs={12} md={3}>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
          Quick Links
        </Typography>
        <Box sx={{ mt: 1 }}>
          <Link component={RouterLink} to="/" underline="hover" sx={{ color: 'white' }}>Home</Link><br />
          <Link component={RouterLink} to="/about" underline="hover" sx={{ color: 'white' }}>About Us</Link><br />
          <Link component={RouterLink} to="/features" underline="hover" sx={{ color: 'white' }}>Features</Link><br />
          <Link component={RouterLink} to="/stories" underline="hover" sx={{ color: 'white' }}>Success Stories</Link>
        </Box>
      </Grid>

      <Grid item xs={12} md={3}>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
          Support
        </Typography>
        <Box sx={{ mt: 1 }}>
          <Link href="#" underline="hover" sx={{ color: 'white' }}>Help Center</Link><br />
          <Link component={RouterLink} to="/contact" underline="hover" sx={{ color: 'white' }}>Contact Us</Link><br />
          <Link href="#" underline="hover" sx={{ color: 'white' }}>Community</Link><br />
          <Link href="#" underline="hover" sx={{ color: 'white' }}>Resources</Link>
        </Box>
      </Grid>

      <Grid item xs={12} md={3}>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
          Contact Info
        </Typography>
        <Box sx={{ mt: 1 }}>
          <Typography variant="body2">Phone: +91 9817658210</Typography>
          <Typography variant="body2">Email: support@farmconnect.kerala</Typography>
          <Typography variant="body2">Location: Kochi, Kerala, India</Typography>
        </Box>
      </Grid>
    </Grid>

    <Box sx={{ textAlign: 'center', mt: 4 }}>
      <Typography variant="body2">
        © 2024 FarmConnect Kerala. All rights reserved.
      </Typography>
    </Box>
  </Box>
);

export default Footer;
