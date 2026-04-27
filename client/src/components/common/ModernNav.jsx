import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  useTheme,
  useMediaQuery,
  Avatar,
  Chip,
  Fade,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard,
  People,
  Pets,
  Medication,
  History,
  Science,
  Close,
  Agriculture,
  TrendingUp,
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

const drawerWidth = 280;

function ModernNavContent({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const { mode, toggleTheme } = useThemeContext();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const drawer = (
    <Box>
      <Toolbar sx={{ 
        background: `linear-gradient(135deg, ${mode === 'dark' ? '#1e293b' : '#1e3a8a'}, ${mode === 'dark' ? '#334155' : '#3730a3'})`,
        color: 'white',
      }}>
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar sx={{ bgcolor: 'white', color: 'primary.main' }}>
            <Agriculture />
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
              FarmGuard
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Farm Management System
            </Typography>
          </Box>
        </Box>
        {isMobile && (
          <IconButton 
            onClick={handleDrawerToggle}
            sx={{ ml: 'auto', color: 'white' }}
          >
            <Close />
          </IconButton>
        )}
      </Toolbar>
      <Divider />
      <List sx={{ px: 2, py: 2 }}>
        {navigationItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => handleNavigation(item.path)}
                sx={{
                  borderRadius: 3,
                  backgroundColor: isActive ? item.color + '20' : 'transparent',
                  color: isActive ? item.color : 'text.primary',
                  border: isActive ? `2px solid ${item.color}` : '2px solid transparent',
                  '&:hover': {
                    backgroundColor: isActive ? item.color + '30' : 'action.hover',
                    transform: 'translateX(4px)',
                  },
                  transition: 'all 0.2s ease-in-out',
                  minHeight: 56,
                }}
              >
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  width: '100%'
                }}>
                  <Box sx={{
                    backgroundColor: isActive ? item.color : 'grey.200',
                    color: isActive ? 'white' : 'text.secondary',
                    borderRadius: 2,
                    p: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Icon sx={{ fontSize: 20 }} />
                  </Box>
                  <ListItemText 
                    primary={item.label}
                    primaryTypographyProps={{
                      fontWeight: isActive ? 600 : 400,
                      fontSize: '0.95rem',
                    }}
                  />
                  {isActive && (
                    <Chip 
                      label="Active" 
                      size="small" 
                      sx={{ 
                        backgroundColor: item.color,
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '0.7rem',
                      }}
                    />
                  )}
                </Box>
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Box sx={{ 
          p: 2, 
          borderRadius: 2, 
          backgroundColor: mode === 'dark' ? 'grey.800' : 'grey.100',
          textAlign: 'center'
        }}>
          <TrendingUp sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
          <Typography variant="body2" color="text.secondary" gutterBottom>
            FarmGuard Pro
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Advanced farm management with real-time monitoring
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  if (isMobile) {
    return (
      <>
        <AppBar 
          position="fixed" 
          sx={{ 
            zIndex: theme.zIndex.drawer + 1,
            background: `linear-gradient(135deg, ${mode === 'dark' ? '#1e293b' : '#1e3a8a'}, ${mode === 'dark' ? '#334155' : '#3730a3'})`,
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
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
        <Box component="nav">
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: drawerWidth,
                border: 'none',
                boxShadow: '0 0 30px rgba(0,0,0,0.1)',
              },
            }}
          >
            {drawer}
          </Drawer>
        </Box>
        <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
          {children}
        </Box>
      </>
    );
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        sx={{
          width: `calc(100% - ${drawerWidth}px)`,
          ml: `${drawerWidth}px`,
          backgroundColor: 'background.paper',
          color: 'text.primary',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
          borderBottom: '1px solid',
          borderColor: 'divider',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Toolbar>
          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {navigationItems.find(item => item.path === location.pathname)?.label || 'FarmGuard'}
            </Typography>
            <Chip 
              label={mode === 'dark' ? 'Dark Mode' : 'Light Mode'}
              size="small"
              variant="outlined"
              onClick={toggleTheme}
              sx={{ cursor: 'pointer' }}
            />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36 }}>
              <Agriculture />
            </Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="body2" fontWeight={600}>
                FarmGuard
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Pro Version
              </Typography>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: drawerWidth, flexShrink: 0 }}
      >
        <Drawer
          variant="permanent"
          sx={{
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              border: 'none',
              backgroundColor: mode === 'dark' ? 'grey.900' : 'grey.50',
              boxShadow: '0 0 20px rgba(0,0,0,0.05)',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: `calc(100% - ${drawerWidth}px)`,
          mt: 8,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export default function ModernNav({ children }) {
  return <ModernNavContent>{children}</ModernNavContent>;
}
