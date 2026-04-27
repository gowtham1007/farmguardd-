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
  Alert,
  CircularProgress,
  Paper,
  Divider,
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
} from '@mui/icons-material';
import api from "../api";

const AnimalCard = ({ animal, onView }) => (
  <Card sx={{ 
    height: '100%', 
    display: 'flex', 
    flexDirection: 'column',
    borderRadius: 3,
    border: '1px solid rgba(219, 26, 26, 0.1)',
    transition: 'all 0.2s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(219, 26, 26, 0.12)',
    }
  }}>
    <CardContent sx={{ flexGrow: 1, p: 3 }}>
      <Box display="flex" alignItems="center" gap={2} mb={3}>
        <Avatar sx={{ bgcolor: '#22c55e', width: 48, height: 48 }}>
          <Pets />
        </Avatar>
        <Box>
          <Typography variant="h6" fontWeight="600" color="#1a1a1a">
            #{animal.id}
          </Typography>
          <Typography variant="body2" color="#666666">
            {animal.type}
          </Typography>
        </Box>
      </Box>
      
      <Box display="flex" flexDirection="column" gap={2}>
        <Box display="flex" alignItems="center" gap={1}>
          <Person fontSize="small" sx={{ color: '#db1a1a' }} />
          <Typography variant="body2" color="#1a1a1a">
            {animal.farmer_name}
          </Typography>
        </Box>
        
        <Box display="flex" alignItems="center" gap={1}>
          <CalendarToday fontSize="small" sx={{ color: '#cc7c42' }} />
          <Typography variant="body2" color="#1a1a1a">
            {animal.age} years
          </Typography>
        </Box>
        
        <Box display="flex" alignItems="center" gap={1}>
          <Scale fontSize="small" sx={{ color: '#c687b' }} />
          <Typography variant="body2" color="#1a1a1a">
            {animal.weight} kg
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
          borderColor: '#db1a1a',
          color: '#db1a1a',
          borderRadius: 2,
          '&:hover': {
            borderColor: '#db1a1a',
            backgroundColor: 'rgba(219, 26, 26, 0.04)',
          }
        }}
      >
        View Details
      </Button>
    </Box>
  </Card>
);

export default function CleanAnimalsPage() {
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

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h4" fontWeight="600" color="#1a1a1a">
            Animals Management
          </Typography>
          <Typography variant="body1" color="#666666">
            Manage your livestock and track their information
          </Typography>
        </Box>
        <Avatar sx={{ bgcolor: '#22c55e', width: 48, height: 48 }}>
          <Pets />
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
            border: '1px solid rgba(219, 26, 26, 0.1)',
            borderRadius: 3
          }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom color="#db1a1a" fontWeight="600">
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
                      startAdornment: <Pets sx={{ mr: 1, color: '#22c55e' }} />,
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
                      startAdornment: <CalendarToday sx={{ mr: 1, color: '#cc7c42' }} />,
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
                      startAdornment: <Scale sx={{ mr: 1, color: '#c687b' }} />,
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    sx={{
                      backgroundColor: '#db1a1a',
                      '&:hover': {
                        backgroundColor: '#ff6b6b',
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
            <Typography variant="h6" gutterBottom color="#1a1a1a">
              Animal Registry ({animals.length} animals)
            </Typography>
            <Divider sx={{ mb: 2 }} />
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
            <Paper sx={{ p: 6, textAlign: 'center', backgroundColor: '#fff6f6' }}>
              <Pets sx={{ fontSize: 60, color: '#db1a1a50', mb: 2 }} />
              <Typography variant="h6" color="#666666" gutterBottom>
                No Animals Yet
              </Typography>
              <Typography variant="body2" color="#666666">
                Add your first animal using the form on the left
              </Typography>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
