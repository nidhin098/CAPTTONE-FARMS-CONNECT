import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Paper,
  Button,
  TextField,
  IconButton
} from '@mui/material';
import AgricultureIcon from '@mui/icons-material/Agriculture';
import SearchIcon from '@mui/icons-material/Search';
import { useNavigate } from 'react-router-dom';

const BuyerDashboard = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ flexGrow: 1, backgroundColor: '#f5fdf7', minHeight: '100vh' }}>
      {/* Appbar with Navigation */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: 'linear-gradient(to right, #43cea2, #185a9d)',
          color: 'white',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <AgricultureIcon sx={{ mr: 1 }} />
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              FarmConnect – Buyer Dashboard
            </Typography>
          </Box>
          <Box>
            <Button color="inherit" sx={{ fontWeight: 'bold', mx: 1 }}>My Orders</Button>
            <Button color="inherit" sx={{ fontWeight: 'bold', mx: 1 }}>Profile</Button>
            <Button
              color="inherit"
              sx={{ fontWeight: 'bold', mx: 1 }}
              onClick={() => {
                localStorage.clear();
                navigate('/login');
              }}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Search Bar */}
      <Box sx={{ px: 4, py: 3, display: 'flex', justifyContent: 'center' }}>
        <TextField
          placeholder="Search by crop type, location, or farmer name..."
          variant="outlined"
          fullWidth
          sx={{ maxWidth: 600, backgroundColor: 'white', borderRadius: 2 }}
          InputProps={{
            endAdornment: (
              <IconButton>
                <SearchIcon />
              </IconButton>
            ),
          }}
        />
      </Box>

      {/* Summary Cards */}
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
          { title: 'Available Crops', value: '24' },
          { title: 'Total Orders', value: '8' },
          { title: 'Total Spent', value: '₹15,000' },
        ].map((card, index) => (
          <Paper
            key={index}
            elevation={3}
            sx={{
              borderRadius: 3,
              padding: 2,
              width: 200,
              textAlign: 'center',
              backgroundColor: '#ffffff',
            }}
          >
            <Typography variant="h6" fontWeight="bold" color="#2e7d32">
              {card.title}
            </Typography>
            <Typography variant="h4" fontWeight="bold">
              {card.value}
            </Typography>
          </Paper>
        ))}
      </Box>

      {/* Available Crops Section */}
      <Box sx={{ mt: 6, px: 4 }}>
        <Typography variant="h6" fontWeight="bold" color="#2e7d32" mb={2}>
          Available Crops
        </Typography>

        {[
          {
            name: 'Premium Cardamom',
            farmer: 'Ravi Kumar',
            location: 'Idukki District',
            price: '₹2,800/kg',
            quantity: '1200 pieces',
          },
          {
            name: 'Organic Coconut',
            farmer: 'Priya Menon',
            location: 'Alappuzha District',
            price: '₹45/piece',
            quantity: '1000 pieces',
          },
          {
            name: 'Premium Rice',
            farmer: 'Sunil Pillai',
            location: 'Thrissur District',
            price: '₹35/kg',
            quantity: '2500 pieces',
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
              backgroundColor: '#ffffff',
            }}
          >
            <Box>
              <Typography variant="h6" fontWeight="bold" color="#388e3c">
                {crop.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Farmer: {crop.farmer}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Location: {crop.location}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Price: {crop.price} &nbsp;|&nbsp; Quantity: {crop.quantity}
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
                Contact Farmer
              </Button>
              <Button
                variant="contained"
                size="small"
                sx={{
                  backgroundColor: '#388e3c',
                  color: 'white',
                  borderRadius: '20px',
                  fontWeight: 'bold',
                  '&:hover': { backgroundColor: '#2e7d32' },
                }}
              >
                Add to Order
              </Button>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default BuyerDashboard;
