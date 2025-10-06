import React from 'react'
import { Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'

function Signup() {
  return (
    <Box
      sx={{
        background: 'linear-gradient(to right, #a8e063, #56ab2f)', // ✅ same as Appbar
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <Paper
        elevation={3}
        sx={{
          padding: '25px',
          width: '360px',
          borderRadius: '20px',
          backgroundColor: '#ffffff'
        }}
      >
        {/* Branding */}
        <Typography
          variant="h5"
          sx={{ fontWeight: 'bold', textAlign: 'center', mb: 1, color: '#388e3c' }}
        >
          Join FarmConnect
        </Typography>
        <Typography sx={{ textAlign: 'center', mb: 3, color: 'text.secondary' }}>
          Empowering Kerala’s Farmers with Digital Tools
        </Typography>

        {/* Input Fields */}
        <TextField label="Full Name" fullWidth sx={{ mb: 2 }} />
        <TextField label="Email" fullWidth sx={{ mb: 2 }} />
        <TextField label="Phone" fullWidth sx={{ mb: 2 }} />
        <TextField label="Age" fullWidth sx={{ mb: 2 }} />
        <TextField label="Location" fullWidth sx={{ mb: 2 }} />
        <TextField label="Farm Size / Land Area" fullWidth sx={{ mb: 2 }} />
        <TextField label="Primary Crop" fullWidth sx={{ mb: 3 }} />

        {/* Sign Up Button */}
        <Button
          fullWidth
          variant="contained"
          sx={{
            backgroundColor: '#388e3c',
            color: 'white',
            borderRadius: '20px',
            fontWeight: 'bold',
            '&:hover': { backgroundColor: '#2e7d32' }
          }}
        >
          Sign Up
        </Button>

        {/* Redirect to Login */}
        <Typography sx={{ mt: 2, textAlign: 'center', fontSize: '14px' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#388e3c', fontWeight: 'bold' }}>
            Login
          </Link>
        </Typography>
      </Paper>
    </Box>
  )
}

export default Signup
