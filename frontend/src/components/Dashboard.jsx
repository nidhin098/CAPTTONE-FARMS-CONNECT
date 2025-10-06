import React from 'react';
import Appbar from './Appbar';
import DashboardCard from './DashboardCard';
import DashboardFeatureCard from './DashboardFeatureCard';
import Footer from './Footer';
import { Box } from '@mui/material';
import { Typography, Button } from '@mui/material';
 

const Dashboard = () => {
  return (
    <Box sx={{ backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <Appbar />

      {/* Hero Section */}
      <Box sx={{ py: 6 }}>
        <DashboardCard/>
      </Box>

      {/* Feature Cards */}
      <Box sx={{ py: 6 }}>
        <DashboardFeatureCard />
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 6 }}>
        <Box textAlign="center">
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Ready to Transform Your Farming?
          </Typography>
          <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
            Join thousands of Kerala farmers who are already using FarmConnect to grow their businesses.
          </Typography>
          <Button variant="contained" sx={{
            backgroundColor: '#388e3c',
            color: 'white',
            borderRadius: '20px',
            px: 4,
            py: 1,
            textTransform: 'none',
            fontWeight: 'bold',
            '&:hover': { backgroundColor: '#2e7d32' }
          }}>
            Get Started Free
          </Button>
        </Box>
      </Box>

      <Footer />
    </Box>
  );
};

export default Dashboard;
