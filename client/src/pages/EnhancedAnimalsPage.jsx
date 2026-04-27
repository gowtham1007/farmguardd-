import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Avatar,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  CircularProgress,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Pets,
  Person,
  Add,
  Edit,
  Delete,
  Visibility,
  Scale,
  CalendarToday,
  LocationOn,
} from '@mui/icons-material';
import api from "../api";

const AnimalCard = ({ animal, onView }) => (
  <Card sx={{ 
    height: '100%', 
    display: 'flex', 
    flexDirection: 'column',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: 6,
    }
  }}>
    <CardContent sx={{ flexGrow: 1 }}>
      <Box display="flex" alignItems="center" gap={2} mb={2}>
        <Avatar sx={{ bgcolor: '#16a34a', width: 56, height: 56 }}>
          <Pets fontSize="large" />
        </Avatar>
        <Box>
          <Typography variant="h6" fontWeight="bold" color="#16a34a">
            #{animal.id}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {animal.type}
          </Typography>
        </Box>
      </Box>
      
      <Box display="flex" flexDirection="column" gap={2}>
        <Box display="flex" alignItems="center" gap={1}>
          <Person fontSize="small" color="action" />
          <Typography variant="body2">
            <strong>Farm:</strong> {animal.farmer_name}
          </Typography>
        </Box>
        
        <Box display="flex" alignItems="center" gap={1}>
          <CalendarToday fontSize="small" color="action" />
          <Typography variant="body2">
            <strong>Age:</strong> {animal.age} years
          </Typography>
        </Box>
        
        <Box display="flex" alignItems="center" gap={1}>
          <Scale fontSize="small" color="action" />
          <Typography variant="body2">
            <strong>Weight:</strong> {animal.weight} kg
          </Typography>
        </Box>
      </Box>
    </CardContent>
    
    <Box sx={{ p: 2, pt: 0 }}>
      <Button
        variant="outlined"
        size="small"
        startIcon={<Visibility />}
        component={Link}
        to={`/animals/${animal.id}`}
        sx={{ 
          borderColor: '#16a34a',
          color: '#16a34a',
          '&:hover': {
            borderColor: '#16a34a',
            backgroundColor: '#16a34a10',
          }
        }}
      >
        View Details
      </Button>
    </Box>
  </Card>
);

export default function EnhancedAnimalsPage() {
  const [animals, setAnimals] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [form, setForm] = useState({ farmer_id: "", type: "", age: "", weight: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    try {
      setLoading(true);
      const [animalsRes, farmersRes] = await Promise.all([
        api.get("/animals"),
        api.get("/farmers"),
      ]);
      setAnimals(animalsRes.data);
      setFarmers(farmersRes.data);
    } catch (e) {
      setError(e.response?.data?.error || e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function submit(e) {
    e.preventDefault();
    try {
      setMessage("");
      setError("");

      await api.post("/animals", {
        farmer_id: Number(form.farmer_id),
        type: form.type,
        age: Number(form.age),
        weight: Number(form.weight),
      });

      setForm({ farmer_id: "", type: "", age: "", weight: "" });
      setMessage("Animal added successfully!");
      await load();
    } catch (e2) {
      setError(e2.response?.data?.error || e2.message);
    }
  }

  if (loading && animals.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h4" fontWeight="bold" color="#16a34a">
            Animals Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your livestock and track their information
          </Typography>
        </Box>
        <Avatar sx={{ bgcolor: '#16a34a', width: 56, height: 56 }}>
          <Pets fontSize="large" />
        </Avatar>
      </Box>

      {message && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setMessage("")}>
          {message}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      <Grid container spacing={4}>
        {/* Add Animal Form */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ 
            background: 'linear-gradient(135deg, #16a34a10, #16a34a20)',
            border: '2px solid #16a34a30'
          }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="#16a34a" fontWeight="bold">
                <Add sx={{ mr: 1, verticalAlign: 'middle' }} />
                Add New Animal
              </Typography>
              
              <form onSubmit={submit}>
                <Box display="flex" flexDirection="column" gap={3}>
                  <FormControl fullWidth required>
                    <InputLabel>Select Farmer</InputLabel>
                    <Select
                      value={form.farmer_id}
                      label="Select Farmer"
                      onChange={(e) => setForm({ ...form, farmer_id: e.target.value })}
                    >
                      <MenuItem value="">Choose farmer</MenuItem>
                      {farmers.map((f) => (
                        <MenuItem key={f.id} value={f.id}>
                          <Box display="flex" alignItems="center" gap={1}>
                            <Person fontSize="small" />
                            {f.name} (#{f.id})
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  <TextField
                    label="Animal Type"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    required
                    fullWidth
                    placeholder="e.g., Cow, Goat, Sheep"
                    InputProps={{
                      startAdornment: <Pets sx={{ mr: 1, color: '#16a34a' }} />,
                    }}
                  />

                  <TextField
                    label="Age (years)"
                    type="number"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    required
                    fullWidth
                    placeholder="e.g., 4"
                    InputProps={{
                      startAdornment: <CalendarToday sx={{ mr: 1, color: '#16a34a' }} />,
                    }}
                  />

                  <TextField
                    label="Weight (kg)"
                    type="number"
                    step="0.01"
                    value={form.weight}
                    onChange={(e) => setForm({ ...form, weight: e.target.value })}
                    required
                    fullWidth
                    placeholder="e.g., 320"
                    InputProps={{
                      startAdornment: <Scale sx={{ mr: 1, color: '#16a34a' }} />,
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    sx={{
                      backgroundColor: '#16a34a',
                      '&:hover': {
                        backgroundColor: '#15803d',
                      },
                    }}
                    startIcon={<Add />}
                  >
                    Add Animal
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>
        </Grid>

        {/* Animals Grid */}
        <Grid item xs={12} lg={8}>
          <Box mb={3}>
            <Typography variant="h6" gutterBottom>
              Animal Registry ({animals.length} animals)
            </Typography>
            <Box display="flex" gap={1} flexWrap="wrap">
              <Chip label="Livestock" color="success" size="small" />
              <Chip label="Active" color="primary" size="small" />
              <Chip label={`${animals.length} Total`} variant="outlined" size="small" />
            </Box>
          </Box>

          {loading ? (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
              <CircularProgress />
            </Box>
          ) : (
            <Grid container spacing={3}>
              {animals.map((animal) => (
                <Grid item xs={12} sm={6} md={4} key={animal.id}>
                  <AnimalCard animal={animal} onView={() => {}} />
                </Grid>
              ))}
            </Grid>
          )}

          {animals.length === 0 && !loading && (
            <Paper sx={{ p: 4, textAlign: 'center', backgroundColor: '#f9fafb' }}>
              <Pets sx={{ fontSize: 60, color: '#16a34a50', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No Animals Yet
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Add your first animal using the form on the left
              </Typography>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
