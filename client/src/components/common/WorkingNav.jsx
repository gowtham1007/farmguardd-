import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  useTheme,
  useMediaQuery,
  Button,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  Dashboard,
  People,
  Pets,
  Medication,
  History,
  Science,
  Menu as MenuIcon,
  Logout,
  AccountCircle,
} from '@mui/icons-material';

const navigationItems = [
  { label: 'Dashboard', path: '/', icon: Dashboard },
  { label: 'Farmers', path: '/farmers', icon: People },
  { label: 'Animals', path: '/animals', icon: Pets },
  { label: 'Antibiotics', path: '/antibiotics', icon: Medication },
  { label: 'Drug Usage', path: '/drug-usage', icon: History },
  { label: 'MRL Check', path: '/mrl-check', icon: Science },
];

export default function WorkingNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleChange = (event, newValue) => {
    navigate(newValue);
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    // Force page reload to ensure login state is recognized
    window.location.href = '/';
  };

  const currentValue = navigationItems.find(item => item.path === location.pathname)?.path || '/';

  if (isMobile) {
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

  return (
    <AppBar position="static" sx={{ backgroundColor: '#db1a1a' }}>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
            FarmGuard
          </Typography>
        </Box>
        
        <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', gap: 2 }}>
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <IconButton
                key={item.path}
                color="inherit"
                onClick={() => navigate(item.path)}
                sx={{
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                  borderRadius: 1,
                  px: 2,
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  },
                }}
              >
                <Icon sx={{ mr: 1 }} />
                <Typography variant="body2">
                  {item.label}
                </Typography>
              </IconButton>
            );
          })}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton
            color="inherit"
            onClick={handleMenuClick}
          >
            <AccountCircle />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleMenuClose}>
              <AccountCircle sx={{ mr: 1 }} />
              Profile
            </MenuItem>
            <MenuItem onClick={handleLogout}>
              <Logout sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
