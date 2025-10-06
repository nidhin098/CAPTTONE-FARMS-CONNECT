import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button
} from '@mui/material';

const users = [
  { username: 'farmer1', password: 'farm123', role: 'farmer' },
  { username: 'buyer1', password: 'buy123', role: 'buyer' }
];

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = users.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      localStorage.setItem('userRole', user.role);
      if (user.role === 'farmer') {
        navigate('/farmer-dashboard');
      } else if (user.role === 'buyer') {
        navigate('/buyer-dashboard');
      }
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <Box
      sx={{
        background: 'linear-gradient(to right, #a8e063, #56ab2f)',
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
        <Typography
          variant="h5"
          sx={{ fontWeight: 'bold', textAlign: 'center', mb: 1, color: '#388e3c' }}
        >
          Welcome to FarmConnect
        </Typography>
        <Typography sx={{ textAlign: 'center', mb: 3, color: 'text.secondary' }}>
          Login to access your dashboard
        </Typography>

        <TextField
          label="Username"
          fullWidth
          value={username}
          onChange={e => setUsername(e.target.value)}
          sx={{ mb: 2 }}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          value={password}
          onChange={e => setPassword(e.target.value)}
          sx={{ mb: 3 }}
        />

        {error && (
          <Typography sx={{ color: 'red', mb: 2, fontSize: '14px', textAlign: 'center' }}>
            {error}
          </Typography>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={handleLogin}
          sx={{
            backgroundColor: '#388e3c',
            color: 'white',
            borderRadius: '20px',
            fontWeight: 'bold',
            '&:hover': { backgroundColor: '#2e7d32' }
          }}
        >
          Sign In
        </Button>

        <Typography sx={{ mt: 2, textAlign: 'center', fontSize: '14px' }}>
          Don’t have an account?{' '}
          <span
            style={{ color: '#388e3c', fontWeight: 'bold', cursor: 'pointer' }}
            onClick={() => navigate('/signup')}
          >
            Register
          </span>
        </Typography>
      </Paper>
    </Box>
  );
}

export default Login;
