import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Paper,
  Button
} from '@mui/material';
import AgricultureIcon from '@mui/icons-material/Agriculture';

const FarmerDashboard = () => {
  return (
    <Box sx={{ flexGrow: 1, backgroundColor: '#eef6fe', minHeight: '100vh' }}>
      {/* Appbar */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: 'linear-gradient(to right, #a8e063, #56ab2f)',
          color: 'white',
        }}
      >
        <Toolbar>
          <AgricultureIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            FarmConnect – Farmer Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Intro Paragraph */}
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5" fontWeight="bold" color="#388e3c" gutterBottom>
          Welcome, Farmer! 
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your crops, buyers, and orders all in one place. Stay updated and grow smarter with FarmConnect.
        </Typography>
      </Box>

      {/* Metric Cards */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 3,
          px: 4,
        }}
      >
        {[
          { title: 'Total Crops Listed', value: '12' },
          { title: 'Active Buyers', value: '4' },
          { title: 'Pending Orders', value: '3' },
          { title: 'Revenue (INR)', value: '₹35,000' },
        ].map((card, index) => (
          <Paper
            key={index}
            elevation={3}
            sx={{
              borderRadius: 3,
              padding: 2,
              width: 200,
              textAlign: 'center',
            }}
          >
            <Typography variant="h6" fontWeight="bold" color="#388e3c">
              {card.title}
            </Typography>
            <Typography variant="h4" fontWeight="bold">
              {card.value}
            </Typography>
          </Paper>
        ))}
      </Box>

      {/* Action Buttons */}
      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Button
          variant="contained"
          sx={{
            backgroundColor: '#388e3c',
            color: 'white',
            borderRadius: '20px',
            mx: 1,
            px: 3,
            fontWeight: 'bold',
            '&:hover': { backgroundColor: '#2e7d32' },
          }}
        >
          Add New Crop
        </Button>
        <Button
          variant="outlined"
          sx={{
            borderColor: '#388e3c',
            color: '#388e3c',
            borderRadius: '20px',
            mx: 1,
            px: 3,
            fontWeight: 'bold',
            '&:hover': { backgroundColor: '#f1f1f1' },
          }}
        >
          Create Alert
        </Button>
        <Button
          variant="outlined"
          sx={{
            borderColor: '#388e3c',
            color: '#388e3c',
            borderRadius: '20px',
            mx: 1,
            px: 3,
            fontWeight: 'bold',
            '&:hover': { backgroundColor: '#f1f1f1' },
          }}
        >
          Manage Users
        </Button>
      </Box>

      {/* My Crop Listings Section */}
      <Box sx={{ mt: 6, px: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" fontWeight="bold" color="#388e3c">
            My Crop Listings
          </Typography>
          <Button
            variant="contained"
            sx={{
              backgroundColor: '#388e3c',
              color: 'white',
              borderRadius: '20px',
              fontWeight: 'bold',
              '&:hover': { backgroundColor: '#2e7d32' },
            }}
          >
            Add Crop
          </Button>
        </Box>

        {/* Crop Cards */}
        {[
          {
            name: 'Cardamom',
            quantity: '500 g',
            price: '₹2000/kg',
            status: 'Available',
          },
          {
            name: 'Coconut',
            quantity: '100 pieces',
            price: '₹15/piece',
            status: 'Available',
          },
          {
            name: 'Rice',
            quantity: '2 tons',
            price: '₹35/kg',
            status: 'Sold',
          },
        ].map((crop, index) => (
          <Paper
            key={index}
            elevation={2}
            sx={{
              mb: 2,
              p: 2,
              borderRadius: 3,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: crop.status === 'Sold' ? '#f5f5f5' : 'white',
            }}
          >
            <Box>
              <Typography variant="h6" fontWeight="bold" color="#388e3c">
                {crop.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Quantity: {crop.quantity} &nbsp;|&nbsp; Price: {crop.price}
              </Typography>
              <Typography variant="body2" color={crop.status === 'Sold' ? 'red' : 'green'}>
                Status: {crop.status}
              </Typography>
            </Box>

            <Box>
              <Button
                variant="outlined"
                size="small"
                sx={{
                  borderColor: '#388e3c',
                  color: '#388e3c',
                  borderRadius: '20px',
                  fontWeight: 'bold',
                  mr: 1,
                  '&:hover': { backgroundColor: '#f1f1f1' },
                }}
              >
                Edit
              </Button>
              <Button
                variant="outlined"
                size="small"
                sx={{
                  borderColor: 'red',
                  color: 'red',
                  borderRadius: '20px',
                  fontWeight: 'bold',
                  '&:hover': { backgroundColor: '#ffecec' },
                }}
              >
                Delete
              </Button>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default FarmerDashboard;
