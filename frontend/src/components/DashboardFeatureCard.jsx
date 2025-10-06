import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
  Box
} from '@mui/material';
import AgricultureIcon from '@mui/icons-material/Agriculture';
import CloudIcon from '@mui/icons-material/Cloud';
import GroupIcon from '@mui/icons-material/Group';
import InsightsIcon from '@mui/icons-material/Insights';

// Feature data array
const farmFeatures = [
  {
    icon: <AgricultureIcon sx={{ fontSize: 40, color: '#388e3c' }} />,
    title: 'Crop Listing',
    description: 'List your crops and connect directly with buyers across Kerala.'
  },
  {
    icon: <CloudIcon sx={{ fontSize: 40, color: '#0288d1' }} />,
    title: 'Weather Alerts',
    description: 'Get real-time weather updates and farming advisories.'
  },
  {
    icon: <GroupIcon sx={{ fontSize: 40, color: '#7b1fa2' }} />,
    title: 'Community Support',
    description: 'Connect with fellow farmers and share knowledge.'
  },
  {
    icon: <InsightsIcon sx={{ fontSize: 40, color: '#f57c00' }} />,
    title: 'Market Insights',
    description: 'Access current market prices and demand trends.'
  }
];

// Component
const DashboardFeatureCard = () => {
  return (
    <Box sx={{ padding: 4, backgroundColor: '#e6f4ea' }}>
      <Card sx={{ width: '100%', padding: 3, boxShadow: 0 }}>
        <CardContent sx={{ textAlign: 'center' }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
            Everything You Need to Succeed
          </Typography>
          <Typography variant="body2" color="text.secondary">
            From crop listing to weather alerts, we provide comprehensive support for modern farming.
          </Typography>
        </CardContent>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginTop: 4,
            gap: 2
          }}
        >
          {farmFeatures.map((feature, index) => (
            <Card
              key={index}
              sx={{
                width: 250,
                padding: 2,
                textAlign: 'center',
                boxShadow: 2
              }}
            >
              <Box sx={{ marginBottom: 1 }}>{feature.icon}</Box>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                {feature.title}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ marginTop: 1 }}
              >
                {feature.description}
              </Typography>
              <CardActions sx={{ justifyContent: 'center', marginTop: 2 }}>
                <Button size="small">Learn More</Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      </Card>
    </Box>
  );
};

export default DashboardFeatureCard;
