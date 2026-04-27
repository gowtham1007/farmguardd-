import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme, Container, Box, CssBaseline, Toolbar } from '@mui/material';
import WorkingNav from './components/common/WorkingNav';
import InteractiveBackground from './components/common/InteractiveBackground';

import Dashboard from "./pages/Dashboard";
import Farmers from "./pages/Farmers";
import Animals from "./pages/Animals";
import Antibiotics from "./pages/Antibiotics";
import DrugUsage from "./pages/DrugUsage";
import AnimalDetails from "./pages/AnimalDetails";
import MrlCheck from "./pages/MrlCheck";
import LoginPage from "./pages/LoginPage";

const theme = createTheme({
  palette: {
    // ColorHunt Palette: db1a1a, fff6f6, cc7c42, c687b
    primary: {
      main: '#db1a1a',        // Deep red
      light: '#ff6b6b',       // Light red
      dark: '#b91c1c',        // Darker red
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#c687b',         // Purple
      light: '#e8a5b8',       // Light purple
      dark: '#a06b7c',        // Dark purple
      contrastText: '#ffffff',
    },
    success: {
      main: '#22c55e',        // Bright green
      light: '#86efac',       // Light green
      dark: '#16a34a',        // Dark green
      contrastText: '#ffffff',
    },
    warning: {
      main: '#cc7c42',        // Warm amber/brown
      light: '#e8b575',       // Light amber
      dark: '#b86a30',        // Dark amber
      contrastText: '#ffffff',
    },
    info: {
      main: '#0ea5e9',        // Sky blue
      light: '#38bdf8',       // Light sky
      dark: '#0284c7',        // Dark sky
      contrastText: '#ffffff',
    },
    error: {
      main: '#f43f5e',        // Rose
      light: '#fb7185',       // Light rose
      dark: '#e11d48',        // Dark rose
      contrastText: '#ffffff',
    },
    // Background Colors
    background: {
      default: '#fff6f6',     // Very light pink
      paper: '#ffffff',       // Pure white
      dark: '#db1a1a',        // Dark mode background
    },
    // Text Colors
    text: {
      primary: '#1a1a1a',      // Dark text
      secondary: '#666666',    // Secondary text
      disabled: '#999999',    // Disabled text
    },
    // Divider
    divider: 'rgba(219, 26, 26, 0.12)',
  },
  typography: {
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
      letterSpacing: '-0.025em',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2rem',
      lineHeight: 1.3,
      letterSpacing: '-0.025em',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4,
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.125rem',
      lineHeight: 1.5,
    },
    h6: {
      fontWeight: 600,
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body1: {
      fontWeight: 400,
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontWeight: 400,
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    caption: {
      fontWeight: 400,
      fontSize: '0.75rem',
      lineHeight: 1.4,
    },
  },
  shape: {
    borderRadius: 16,
  },
  shadows: [
    'none',
    '0 1px 2px 0 rgba(219, 26, 26, 0.05)',
    '0 1px 3px 0 rgba(219, 26, 26, 0.1), 0 1px 2px 0 rgba(219, 26, 26, 0.06)',
    '0 4px 6px -1px rgba(219, 26, 26, 0.1), 0 2px 4px -1px rgba(219, 26, 26, 0.06)',
    '0 10px 15px -3px rgba(219, 26, 26, 0.1), 0 4px 6px -2px rgba(219, 26, 26, 0.05)',
    '0 20px 25px -5px rgba(219, 26, 26, 0.1), 0 10px 10px -5px rgba(219, 26, 26, 0.04)',
    '0 25px 50px -12px rgba(219, 26, 26, 0.25)',
  ],
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(219, 26, 26, 0.08)',
          borderRadius: 20,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          border: '1px solid rgba(219, 26, 26, 0.1)',
          '&:hover': {
            boxShadow: '0 8px 30px rgba(219, 26, 26, 0.12)',
            transform: 'translateY(-4px)',
            borderColor: 'rgba(219, 26, 26, 0.2)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 600,
          padding: '14px 28px',
          transition: 'all 0.2s ease-in-out',
          boxShadow: '0 2px 4px rgba(219, 26, 26, 0.1)',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(219, 26, 26, 0.15)',
            transform: 'translateY(-2px)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #db1a1a 0%, #ff6b6b 100%)',
        },
        outlined: {
          borderColor: '#db1a1a',
          color: '#db1a1a',
          '&:hover': {
            borderColor: '#b91c1c',
            backgroundColor: 'rgba(219, 26, 26, 0.04)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: '#ffffff',
            transition: 'all 0.2s ease-in-out',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#db1a1a',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#db1a1a',
              borderWidth: 2,
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, #db1a1a 0%, #ff6b6b 100%)',
          boxShadow: '0 2px 20px rgba(219, 26, 26, 0.15)',
          border: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: 8,
        },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(219, 26, 26, 0.15)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'linear-gradient(135deg, #ffffff 0%, #fff6f6 100%)',
        },
      },
    },
  },
});

function App() {
  // Check if user is logged in
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <InteractiveBackground />
      {isLoggedIn ? (
        <>
          <WorkingNav />
          <Container maxWidth="xl">
            <Box sx={{ py: 3 }}>
              <Toolbar /> {/* Add toolbar spacing for desktop top nav */}
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/farmers" element={<Farmers />} />
                <Route path="/animals" element={<Animals />} />
                <Route path="/animals/:id" element={<AnimalDetails />} />
                <Route path="/antibiotics" element={<Antibiotics />} />
                <Route path="/drug-usage" element={<DrugUsage />} />
                <Route path="/mrl-check" element={<MrlCheck />} />
              </Routes>
            </Box>
          </Container>
        </>
      ) : (
        <Routes>
          <Route path="*" element={<LoginPage />} />
        </Routes>
      )}
    </ThemeProvider>
  );
}

export default App;
