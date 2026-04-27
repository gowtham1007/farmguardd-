import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme, Container, Typography, Box } from '@mui/material';

import Dashboard from "./pages/Dashboard";
import Farmers from "./pages/Farmers";
import Animals from "./pages/Animals";
import Antibiotics from "./pages/Antibiotics";
import DrugUsage from "./pages/DrugUsage";
import AnimalDetails from "./pages/AnimalDetails";
import MrlCheck from "./pages/MrlCheck";

const theme = createTheme({
  palette: {
    primary: {
      main: '#1e3a8a',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="xl">
        <Box sx={{ py: 3 }}>
          <Typography variant="h4" gutterBottom>
            FarmGuard - Test Mode
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Application is running in test mode. Navigation temporarily disabled.
          </Typography>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/farmers" element={<Farmers />} />
            <Route path="/animals" element={<Animals />} />
            <Route path="/animals/:id" element={<AnimalDetails />} />
            <Route path="/antibiotics" element={<Antibiotics />} />
            <Route path="/drug-usage" element={<DrugUsage />} />
            <Route path="/mrl-check" element={<MrlCheck />} />
          </Routes>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;
