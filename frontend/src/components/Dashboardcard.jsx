import React from 'react';
import { Card, CardContent, Typography, Button, Box } from '@mui/material';

/**
 * DashboardCard - CAPPTONE-FARMS CONNECT
 *
 * Instructor-friendly, modular, and visually harmonious React component for Kerala’s farmer dashboard.
 * - Custom background color (#eef6fe)
 * - Centered, bold heading and description
 * - Two rounded, highly accessible action buttons
 * - Inclusive ARIA roles and responsive flexbox layout
 * - No props at present, add PropTypes/TypeScript for extensibility if needed
 */
const DashboardCard = () => {
  return (
    <Card
      sx={{
        backgroundColor: '#eef6fe',
        borderRadius: 2,
        boxShadow: 3,
        maxWidth: 600,
        margin: 'auto',
        mt: 5,
        p: 3,
      }}
      role="region"
      aria-label="Dashboard Card promoting farmer empowerment in Kerala"
    >
      <CardContent>
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          textAlign="center"
          px={3}
          py={4}
        >
          <Typography
            variant="h4"
            component="h2"
            fontWeight="bold"
            gutterBottom
            sx={{ color: '#388e3c' }}
          >
            Empowering Kerala’s Farmers
          </Typography>
          <Typography
            variant="body1"
            color="textSecondary"
            paragraph
          >
            Digital tools, weather alerts, and direct market access to help farmers grow their business and connect with communities.
          </Typography>
          <Box mt={2} display="flex" gap={2} flexWrap="wrap" justifyContent="center">
            <Button
              variant="contained"
              sx={{
                backgroundColor: '#388e3c',
                color: 'white',
                borderRadius: '20px',
                textTransform: 'none',
                px: 3,
                fontWeight: 'bold',
                '&:hover': { backgroundColor: '#2e7d32' },
              }}
            >
              Join as Farmer
            </Button>
            <Button
              variant="outlined"
              sx={{
                borderColor: '#388e3c',
                color: '#388e3c',
                borderRadius: '20px',
                textTransform: 'none',
                px: 3,
                fontWeight: 'bold',
                '&:hover': {
                  backgroundColor: '#f1f1f1',
                  borderColor: '#2e7d32',
                },
              }}
            >
              Browse Crops
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default DashboardCard;
