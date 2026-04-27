import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  useTheme,
  useMediaQuery,
  Avatar,
  Paper,
  Fab,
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
  Close,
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

function MinimalNavContent({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [showMenu, setShowMenu] = useState(false);
  const { mode, toggleTheme } = useThemeContext();

  const handleNavigation = (path) => {
    navigate(path);
    setShowMenu(false);
  };

  const currentPage = navigationItems.find(item => item.path === location.pathname);

  if (isMobile) {
    return (
      <>
        <AppBar 
          position="fixed" 
          sx={{ 
            background: mode === 'dark' ? '#1e293b' : '#ffffff',
            color: mode === 'dark' ? 'white' : 'text.primary',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              onClick={() => setShowMenu(!showMenu)}
            >
              {showMenu ? <Close /> : <MenuIcon />}
            </IconButton>
            <Box display="flex" alignItems="center" gap={2} sx={{ flexGrow: 1 }}>
              <Avatar sx={{ bgcolor: currentPage?.color || 'primary.main', width: 32, height: 32 }}>
                {currentPage?.icon ? <currentPage.icon fontSize="small" /> : <Agriculture fontSize="small" />}
              </Avatar>
              <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 600 }}>
                {currentPage?.label || 'FarmGuard'}
              </Typography>
            </Box>
            <IconButton onClick={toggleTheme}>
              <Typography variant="body1">
                {mode === 'dark' ? '🌙' : '☀️'}
              </Typography>
            </IconButton>
          </Toolbar>
        </AppBar>

        {showMenu && (
          <Box
            sx={{
              position: 'fixed',
              top: 64,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'background.paper',
              zIndex: theme.zIndex.drawer,
              p: 2,
            }}
          >
            <Box display="flex" flexDirection="column" gap={1}>
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Paper
                    key={item.path}
                    onClick={() => handleNavigation(item.path)}
                    sx={{
                      p: 2,
                      cursor: 'pointer',
                      backgroundColor: isActive ? item.color + '20' : 'background.paper',
                      border: isActive ? `2px solid ${item.color}` : '2px solid transparent',
                      '&:hover': {
                        backgroundColor: item.color + '10',
                      },
                      transition: 'all 0.2s ease-in-out',
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={2}>
                      <Avatar sx={{ bgcolor: item.color, width: 40, height: 40 }}>
                        <Icon />
                      </Avatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography fontWeight={isActive ? 600 : 500}>
                          {item.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Navigate to {item.label.toLowerCase()}
                        </Typography>
                      </Box>
                      {isActive && (
                        <Avatar sx={{ bgcolor: item.color, width: 24, height: 24 }}>
                          <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold' }}>
                            ✓
                          </Typography>
                        </Avatar>
                      )}
                    </Box>
                  </Paper>
                );
              })}
            </Box>
          </Box>
        )}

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
          background: mode === 'dark' ? '#1e293b' : '#ffffff',
          color: mode === 'dark' ? 'white' : 'text.primary',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box display="flex" alignItems="center" gap={3}>
            <Avatar sx={{ bgcolor: currentPage?.color || 'primary.main' }}>
              {currentPage?.icon ? <currentPage.icon /> : <Agriculture />}
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                {currentPage?.label || 'FarmGuard'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Farm Management System
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Fab
                  key={item.path}
                  size="small"
                  onClick={() => handleNavigation(item.path)}
                  sx={{
                    backgroundColor: isActive ? item.color : 'background.paper',
                    color: isActive ? 'white' : 'text.secondary',
                    border: isActive ? 'none' : '2px solid',
                    borderColor: 'divider',
                    boxShadow: 'none',
                    '&:hover': {
                      backgroundColor: isActive ? item.color : item.color + '20',
                      transform: 'scale(1.05)',
                    },
                    transition: 'all 0.2s ease-in-out',
                  }}
                >
                  <Icon fontSize="small" />
                </Fab>
              );
            })}
            <Fab
              size="small"
              onClick={toggleTheme}
              sx={{
                backgroundColor: 'background.paper',
                color: 'text.secondary',
                border: '2px solid',
                borderColor: 'divider',
                boxShadow: 'none',
                ml: 2,
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
            >
              <Typography variant="body1">
                {mode === 'dark' ? '🌙' : '☀️'}
              </Typography>
            </Fab>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {children}
      </Box>
    </Box>
  );
}

export default function MinimalNav({ children }) {
  return <MinimalNavContent>{children}</MinimalNavContent>;
}
