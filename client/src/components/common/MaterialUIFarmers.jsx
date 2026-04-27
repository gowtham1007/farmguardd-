import React, { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  Add,
  Search,
  Edit,
  Delete,
  Visibility,
  Phone,
  LocationOn,
} from '@mui/icons-material';
import api from '../../api';

const FarmerCard = ({ farmer, onView, onEdit, onDelete }) => (
  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <CardContent sx={{ flexGrow: 1 }}>
      <Typography variant="h6" gutterBottom fontWeight="bold">
        {farmer.name}
      </Typography>
      <Box display="flex" flexDirection="column" gap={1}>
        <Box display="flex" alignItems="center" gap={1}>
          <LocationOn fontSize="small" color="action" />
          <Typography variant="body2" color="textSecondary">
            {farmer.location}
          </Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={1}>
          <Phone fontSize="small" color="action" />
          <Typography variant="body2" color="textSecondary">
            {farmer.phone}
          </Typography>
        </Box>
      </Box>
    </CardContent>
    <Box sx={{ p: 2, pt: 0 }}>
      <Box display="flex" gap={1}>
        <IconButton size="small" color="primary" onClick={() => onView(farmer)}>
          <Visibility />
        </IconButton>
        <IconButton size="small" color="secondary" onClick={() => onEdit(farmer)}>
          <Edit />
        </IconButton>
        <IconButton size="small" color="error" onClick={() => onDelete(farmer)}>
          <Delete />
        </IconButton>
      </Box>
    </Box>
  </Card>
);

export default function MaterialUIFarmers() {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [editingFarmer, setEditingFarmer] = useState(null);
  const [form, setForm] = useState({ name: "", location: "", phone: "" });
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");

  async function load() {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/farmers");
      setFarmers(res.data);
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
      setFormError("");
      setMessage("");

      if (editingFarmer) {
        await api.put(`/farmers/${editingFarmer.id}`, form);
        setMessage("Farmer updated successfully!");
      } else {
        await api.post("/farmers", form);
        setMessage("Farmer added successfully!");
      }

      setForm({ name: "", location: "", phone: "" });
      setEditingFarmer(null);
      setOpenDialog(false);
      await load();
    } catch (e2) {
      setFormError(e2.response?.data?.error || e2.message);
    }
  }

  const handleEdit = (farmer) => {
    setEditingFarmer(farmer);
    setForm({ name: farmer.name, location: farmer.location, phone: farmer.phone });
    setOpenDialog(true);
  };

  const handleDelete = async (farmer) => {
    if (window.confirm(`Are you sure you want to delete ${farmer.name}?`)) {
      try {
        await api.delete(`/farmers/${farmer.id}`);
        setMessage("Farmer deleted successfully!");
        await load();
      } catch (e) {
        setError(e.response?.data?.error || e.message);
      }
    }
  };

  const filteredFarmers = farmers.filter(farmer =>
    farmer.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farmer.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farmer.phone?.includes(searchQuery)
  );

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Farmers Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => {
            setEditingFarmer(null);
            setForm({ name: "", location: "", phone: "" });
            setOpenDialog(true);
          }}
        >
          Add Farmer
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {message && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setMessage("")}>
          {message}
        </Alert>
      )}

      {/* Search Bar */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder="Search farmers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
          />
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Farmers
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {farmers.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Active Today
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {farmers.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                This Month
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {farmers.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Locations
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {new Set(farmers.map(f => f.location)).size}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Farmers Grid */}
      <Grid container spacing={3}>
        {filteredFarmers.map((farmer) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={farmer.id}>
            <FarmerCard
              farmer={farmer}
              onView={() => {}}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </Grid>
        ))}
      </Grid>

      {/* Add/Edit Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingFarmer ? 'Edit Farmer' : 'Add New Farmer'}</DialogTitle>
        <form onSubmit={submit}>
          <DialogContent>
            <Box display="flex" flexDirection="column" gap={3}>
              <TextField
                label="Farmer Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                fullWidth
              />
              <TextField
                label="Location"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
                fullWidth
              />
              <TextField
                label="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
                fullWidth
              />
            </Box>
            {formError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {formError}
              </Alert>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button type="submit" variant="contained">
              {editingFarmer ? 'Update' : 'Add'} Farmer
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
