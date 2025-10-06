# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.











///////////



import React from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import FavoriteIcon from '@mui/icons-material/Favorite'
import { Link } from 'react-router-dom'

const Appbar = () => {
  return(
    <Box sx={{ flexGrow: 1 }}>
    <AppBar position="static" color="default" elevation={0}>
      <Toolbar>
        <FavoriteIcon color="error" sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          ElderConnect ``
        </Typography>

        <Button color="inherit" sx={{ fontWeight: 'bold' }}>Home</Button>
        <Button color="inherit" sx={{ fontWeight: 'bold' }}>About Us</Button>
        <Button color="inherit" sx={{ fontWeight: 'bold' }}>Contact</Button>

        <Button
          variant="contained"
          color="primary"
          sx={{ ml: 2, fontWeight: 'bold' }}
          component={Link}
          to="/login"
        >
          Login
        </Button>
        <Button
          variant="contained"
          color="primary"
          sx={{ ml: 2, fontWeight: 'bold' }}
          component={Link}
          to="/signup"
        >
          Sign Up
        </Button>
      </Toolbar>
    </AppBar>
  </Box>
  )
}

export default Appbar





///

 <!-- {/* <Route path="/login" element={<Login />} /> */}
        {/* <Route path="/signup" element={<Signup />} /> */} -->