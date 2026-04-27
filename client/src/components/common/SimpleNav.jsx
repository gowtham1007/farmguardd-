import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
} from '@mui/material';
import {
  Dashboard,
  People,
  Pets,
  Medication,
  History,
  Science,
} from '@mui/icons-material';

const navigationItems = [
  { label: 'Dashboard', path: '/', icon: Dashboard },
  { label: 'Farmers', path: '/farmers', icon: People },
  { label: 'Animals', path: '/animals', icon: Pets },
  { label: 'Antibiotics', path: '/antibiotics', icon: Medication },
  { label: 'Drug Usage', path: '/drug-usage', icon: History },
  { label: 'MRL Check', path: '/mrl-check', icon: Science },
];

export default function SimpleNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (event, newValue) => {
    navigate(newValue);
  };

  const currentValue = navigationItems.find(item => item.path === location.pathname)?.path || '/';

  return (
    <Box sx={{ pb: 7 }}>
      <Paper 
        sx={{ 
          position: 'fixed', 
          bottom: 0, 
          left: 0, 
          right: 0,
          zIndex: 1000,
          borderRadius: 0
        }} 
        elevation={3}
      >
        <BottomNavigation
          value={currentValue}
          onChange={handleChange}
          sx={{
            '& .MuiBottomNavigationAction-root': {
              minWidth: 80,
              '& .MuiSvgIcon-root': {
                fontSize: '1.2rem',
              },
            },
          }}
        >
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <BottomNavigationAction
                key={item.path}
                value={item.path}
                label={item.label}
                icon={<Icon />}
              />
            );
          })}
        </BottomNavigation>
      </Paper>
    </Box>
  );
}
