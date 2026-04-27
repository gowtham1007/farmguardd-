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
  Tooltip,
} from '@mui/material';
import {
  Add,
  Search,
  Edit,
  Delete,
  Medication,
  Science,
  Timer,
} from '@mui/icons-material';
import api from '../../api';

const AntibioticCard = ({ antibiotic, onView, onEdit, onDelete }) => (
  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <CardContent sx={{ flexGrow: 1 }}>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <Medication color="primary" />
        <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ mb: 0 }}>
          {antibiotic.name}
        </Typography>
      </Box>
      <Box display="flex" flexDirection="column" gap={2}>
        <Box>
          <Typography variant="body2" color="textSecondary">
            Withdrawal Period
          </Typography>
          <Box display="flex" alignItems="center" gap={1}>
            <Timer fontSize="small" color="action" />
            <Typography variant="h6" color="primary.main">
              {antibiotic.withdrawal_days} days
            </Typography>
          </Box>
        </Box>
        <Box>
          <Typography variant="body2" color="textSecondary">
            Maximum Residue Limit (MRL)
          </Typography>
          <Box display="flex" alignItems="center" gap={1}>
            <Science fontSize="small" color="action" />
            <Typography variant="h6" color="secondary.main">
              {antibiotic.mrl_value}
            </Typography>
          </Box>
        </Box>
      </Box>
    </CardContent>
    <Box sx={{ p: 2, pt: 0 }}>
      <Box display="flex" gap={1}>
        <IconButton size="small" color="primary" onClick={() => onView(antibiotic)}>
          <Science />
        </IconButton>
        <IconButton size="small" color="secondary" onClick={() => onEdit(antibiotic)}>
          <Edit />
        </IconButton>
        <IconButton size="small" color="error" onClick={() => onDelete(antibiotic)}>
          <Delete />
        </IconButton>
      </Box>
    </Box>
  </Card>
);

export default function MaterialUIAntibiotics() {
  const [antibiotics, setAntibiotics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [editingAntibiotic, setEditingAntibiotic] = useState(null);
  const [form, setForm] = useState({ name: "", withdrawal_days: "", mrl_value: "" });
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");

  async function load() {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/antibiotics");
      setAntibiotics(res.data);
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

      const formData = {
        ...form,
        withdrawal_days: Number(form.withdrawal_days),
        mrl_value: Number(form.mrl_value),
      };

      if (editingAntibiotic) {
        await api.put(`/antibiotics/${editingAntibiotic.id}`, formData);
        setMessage("Antibiotic updated successfully!");
      } else {
        await api.post("/antibiotics", formData);
        setMessage("Antibiotic added successfully!");
      }

      setForm({ name: "", withdrawal_days: "", mrl_value: "" });
      setEditingAntibiotic(null);
      setOpenDialog(false);
      await load();
    } catch (e2) {
      setFormError(e2.response?.data?.error || e2.message);
    }
  }

  const handleEdit = (antibiotic) => {
    setEditingAntibiotic(antibiotic);
    setForm({ 
      name: antibiotic.name, 
      withdrawal_days: antibiotic.withdrawal_days.toString(), 
      mrl_value: antibiotic.mrl_value.toString() 
    });
    setOpenDialog(true);
  };

  const handleDelete = async (antibiotic) => {
    if (window.confirm(`Are you sure you want to delete ${antibiotic.name}?`)) {
      try {
        await api.delete(`/antibiotics/${antibiotic.id}`);
        setMessage("Antibiotic deleted successfully!");
        await load();
      } catch (e) {
        setError(e.response?.data?.error || e.message);
      }
    }
  };

  const filteredAntibiotics = antibiotics.filter(antibiotic =>
    antibiotic.name?.toLowerCase().includes(searchQuery.toLowerCase())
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
          Antibiotics Database
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => {
            setEditingAntibiotic(null);
            setForm({ name: "", withdrawal_days: "", mrl_value: "" });
            setOpenDialog(true);
          }}
        >
          Add Antibiotic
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
            placeholder="Search antibiotics..."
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
                Total Antibiotics
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {antibiotics.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Avg. Withdrawal
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {antibiotics.length > 0 
                  ? (antibiotics.reduce((sum, a) => sum + a.withdrawal_days, 0) / antibiotics.length).toFixed(1)
                  : 0} days
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                High Risk (&gt;7 days)
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {antibiotics.filter(a => a.withdrawal_days > 7).length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Low Risk (&le;3 days)
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {antibiotics.filter(a => a.withdrawal_days <= 3).length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Antibiotics Grid */}
      <Grid container spacing={3}>
        {filteredAntibiotics.map((antibiotic) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={antibiotic.id}>
            <AntibioticCard
              antibiotic={antibiotic}
              onView={() => {}}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </Grid>
        ))}
      </Grid>

      {/* Add/Edit Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingAntibiotic ? 'Edit Antibiotic' : 'Add New Antibiotic'}</DialogTitle>
        <form onSubmit={submit}>
          <DialogContent>
            <Box display="flex" flexDirection="column" gap={3}>
              <TextField
                label="Antibiotic Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                fullWidth
                placeholder="e.g., Oxytetracycline"
              />
              <TextField
                label="Withdrawal Period (days)"
                type="number"
                value={form.withdrawal_days}
                onChange={(e) => setForm({ ...form, withdrawal_days: e.target.value })}
                required
                fullWidth
                placeholder="e.g., 7"
                inputProps={{ min: 1, max: 365 }}
              />
              <TextField
                label="Maximum Residue Limit (MRL)"
                type="number"
                step="0.0001"
                value={form.mrl_value}
                onChange={(e) => setForm({ ...form, mrl_value: e.target.value })}
                required
                fullWidth
                placeholder="e.g., 0.1000"
                inputProps={{ min: 0, step: 0.0001 }}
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
              {editingAntibiotic ? 'Update' : 'Add'} Antibiotic
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
