import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  Avatar,
  Chip,
  Tabs,
  Tab,
  Container,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard,
  People,
  Pets,
  Medication,
  History,
  Science,
  Agriculture,
  KeyboardArrowDown,
} from '@mui/icons-material';
import { useThemeContext } from '../../theme/ThemeContext';

const navigationItems = [
  { label: 'Dashboard', path: '/', icon: Dashboard, color: '#1e3a8a' },
  { label: 'Farmers', path: '/farmers', icon: People, color: '#3730a3' },
  { label: 'Animals', path: '/animals', icon: Pets, color: '#16a34a' },
  { label: 'Antibiotics', path: '/antibiotics', icon: Medication, color: '#ea580c' },
  { label: 'Drug Usage', path: '/drug-usage', icon: History, color: '#0891b2' },
  { label: 'MRL Check', path: '/mrl-check', icon: Science, color: '#dc2626' },
];

function TopNavContent({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = useState(null);
  const { mode, toggleTheme } = useThemeContext();

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNavigation = (path) => {
    navigate(path);
    handleMenuClose();
  };

  const currentTabIndex = navigationItems.findIndex(item => item.path === location.pathname);

  if (isMobile) {
    return (
      <>
        <AppBar 
          position="fixed" 
          sx={{ 
            background: `linear-gradient(135deg, ${mode === 'dark' ? '#1e293b' : '#1e3a8a'}, ${mode === 'dark' ? '#334155' : '#3730a3'})`,
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          }}
        >
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={handleMenuOpen}
            >
              <MenuIcon />
            </IconButton>
            <Box display="flex" alignItems="center" gap={2} sx={{ flexGrow: 1 }}>
              <Avatar sx={{ bgcolor: 'white', color: 'primary.main', width: 32, height: 32 }}>
                <Agriculture fontSize="small" />
              </Avatar>
              <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 700 }}>
                FarmGuard
              </Typography>
            </Box>
            <IconButton color="inherit" onClick={toggleTheme}>
              {mode === 'dark' ? '🌙' : '☀️'}
            </IconButton>
          </Toolbar>
        </AppBar>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            style: {
              marginTop: '8px',
              minWidth: '200px',
            },
          }}
        >
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <MenuItem
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                sx={{
                  backgroundColor: isActive ? item.color + '20' : 'transparent',
                  color: isActive ? item.color : 'text.primary',
                  '&:hover': {
                    backgroundColor: item.color + '30',
                  },
                }}
              >
                <Box display="flex" alignItems="center" gap={2} width="100%">
                  <Icon sx={{ color: isActive ? item.color : 'text.secondary' }} />
                  <Typography fontWeight={isActive ? 600 : 400}>
                    {item.label}
                  </Typography>
                  {isActive && (
                    <Chip 
                      label="Active" 
                      size="small" 
                      sx={{ 
                        backgroundColor: item.color,
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '0.7rem',
                        ml: 'auto',
                      }}
                    />
                  )}
                </Box>
              </MenuItem>
            );
          })}
        </Menu>
        <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
          {children}
        </Box>
      </>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar 
        position="sticky" 
        sx={{ 
          background: `linear-gradient(135deg, ${mode === 'dark' ? '#1e293b' : '#1e3a8a'}, ${mode === 'dark' ? '#334155' : '#3730a3'})`,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Box display="flex" alignItems="center" gap={2} sx={{ flexGrow: 0, mr: 4 }}>
              <Avatar sx={{ bgcolor: 'white', color: 'primary.main' }}>
                <Agriculture />
              </Avatar>
              <Box>
                <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                  FarmGuard
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.8 }}>
                  Pro Version
                </Typography>
              </Box>
            </Box>

            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'block' } }}>
              <Tabs
                value={currentTabIndex}
                onChange={(e, newValue) => handleNavigation(navigationItems[newValue].path)}
                sx={{
                  '& .MuiTab-root': {
                    textTransform: 'none',
                    fontWeight: 500,
                    fontSize: '0.9rem',
                    minHeight: 48,
                    color: 'rgba(255, 255, 255, 0.7)',
                    '&.Mui-selected': {
                      color: 'white',
                    },
                  },
                  '& .MuiTabs-indicator': {
                    backgroundColor: 'white',
                    height: 3,
                  },
                }}
              >
                {navigationItems.map((item) => (
                  <Tab
                    key={item.path}
                    label={item.label}
                    icon={item.icon}
                    iconPosition="start"
                    sx={{
                      '& .MuiSvgIcon-root': {
                        fontSize: 20,
                        mr: 1,
                      },
                    }}
                  />
                ))}
              </Tabs>
            </Box>

            <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip 
                label={mode === 'dark' ? '🌙 Dark' : '☀️ Light'}
                size="small"
                variant="outlined"
                onClick={toggleTheme}
                sx={{ 
                  cursor: 'pointer',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  color: 'white',
                  '&:hover': {
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                  },
                }}
              />
              <Avatar sx={{ bgcolor: 'white', color: 'primary.main', width: 36, height: 36 }}>
                <Agriculture />
              </Avatar>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {children}
      </Box>
    </Box>
  );
}

export default function TopNav({ children }) {
  return <TopNavContent>{children}</TopNavContent>;
}
