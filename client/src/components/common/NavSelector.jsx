import React, { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Paper,
  Typography,
  Menu,
  MenuItem,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Tune,
  ViewSidebar,
  ViewHeadline,
  ViewModule,
} from '@mui/icons-material';

const navStyles = [
  { 
    name: 'Modern Sidebar', 
    component: 'ModernNav', 
    description: 'Professional sidebar with gradient header',
    icon: <ViewSidebar />
  },
  { 
    name: 'Top Navigation', 
    component: 'TopNav', 
    description: 'Clean top bar with tabs',
    icon: <ViewHeadline />
  },
  { 
    name: 'Minimal Design', 
    component: 'MinimalNav', 
    description: 'Minimalist floating navigation',
    icon: <ViewModule />
  },
];

export default function NavSelector({ currentNav, onNavChange }) {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNavSelect = (navComponent) => {
    onNavChange(navComponent);
    handleClose();
  };

  const currentStyle = navStyles.find(nav => nav.component === currentNav);

  return (
    <Box sx={{ position: 'fixed', top: 16, right: 16, zIndex: 9999 }}>
      <Tooltip title="Change Navigation Style">
        <IconButton onClick={handleClick} sx={{ 
          backgroundColor: 'background.paper',
          boxShadow: 2,
          '&:hover': {
            backgroundColor: 'action.hover',
            boxShadow: 4,
          },
        }}>
          <Tune />
        </IconButton>
      </Tooltip>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          style: {
            marginTop: '8px',
            minWidth: '280px',
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Navigation Style
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Choose your preferred navigation layout
          </Typography>
          
          {navStyles.map((style) => (
            <MenuItem
              key={style.component}
              onClick={() => handleNavSelect(style.component)}
              selected={style.component === currentNav}
              sx={{
                borderRadius: 2,
                mb: 1,
                border: style.component === currentNav ? '2px solid' : '2px solid transparent',
                borderColor: 'primary.main',
                '&.Mui-selected': {
                  backgroundColor: 'primary.light',
                  color: 'primary.contrastText',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: style.component === currentNav ? 'inherit' : 'primary.main'
                }}>
                  {style.icon}
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body1" fontWeight={500}>
                    {style.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {style.description}
                  </Typography>
                </Box>
                {style.component === currentNav && (
                  <Chip 
                    label="Active" 
                    size="small" 
                    color="primary"
                    variant="outlined"
                  />
                )}
              </Box>
            </MenuItem>
          ))}
        </Box>
      </Menu>

      {/* Current Style Indicator */}
      {currentStyle && (
        <Paper
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            p: 2,
            backgroundColor: 'background.paper',
            boxShadow: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Typography variant="caption" color="text.secondary">
            Current:
          </Typography>
          <Chip 
            label={currentStyle.name}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Paper>
      )}
    </Box>
  );
}
