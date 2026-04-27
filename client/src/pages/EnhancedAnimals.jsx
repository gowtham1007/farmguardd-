import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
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
  Pagination,
} from '@mui/material';
import {
  Add,
  Search,
  Edit,
  Delete,
  Visibility,
  FilterList,
  Download,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { DataGrid } from '@mui/x-data-grid';
import { Link } from 'react-router-dom';
import api from '../api';
import { useFetch, useApi } from '../hooks/useApi';
import FormTextField from '../components/forms/FormTextField';
import FormSelect from '../components/forms/FormSelect';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { SuccessAlert, ErrorAlert } from '../components/common/EnhancedAlert';

const columns = [
  { field: 'id', headerName: 'ID', width: 80 },
  { 
    field: 'farmer_name', 
    headerName: 'Farmer', 
    width: 150,
    renderCell: (params) => (
      <Typography variant="body2" fontWeight={500}>
        {params.value}
      </Typography>
    ),
  },
  { 
    field: 'type', 
    headerName: 'Type', 
    width: 120,
    renderCell: (params) => (
      <Chip 
        label={params.value} 
        size="small" 
        color="primary" 
        variant="outlined"
      />
    ),
  },
  { field: 'age', headerName: 'Age (years)', width: 120 },
  { field: 'weight', headerName: 'Weight (kg)', width: 120 },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 150,
    renderCell: (params) => (
      <Box>
        <IconButton
          component={Link}
          to={`/animals/${params.row.id}`}
          size="small"
          color="primary"
        >
          <Visibility />
        </IconButton>
        <IconButton size="small" color="secondary">
          <Edit />
        </IconButton>
        <IconButton size="small" color="error">
          <Delete />
        </IconButton>
      </Box>
    ),
  },
];

export default function EnhancedAnimals() {
  const [openDialog, setOpenDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const { request } = useApi();
  
  const { data: animals, loading, error, refetch } = useFetch('/animals');
  const { data: farmers, loading: farmersLoading } = useFetch('/farmers');

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const filteredAnimals = animals?.filter(animal =>
    animal.type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    animal.farmer_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    animal.id?.toString().includes(searchQuery)
  ) || [];

  const handleAddAnimal = async (data) => {
    try {
      await request(() => 
        api.post('/animals', {
          farmer_id: Number(data.farmer_id),
          type: data.type,
          age: Number(data.age),
          weight: Number(data.weight),
        }),
        {
          successMessage: 'Animal added successfully!',
        }
      );
      
      setOpenDialog(false);
      reset();
      refetch();
    } catch (err) {
      console.error('Error adding animal:', err);
    }
  };

  const handleExport = () => {
    // Export functionality will be implemented
    console.log('Export animals data');
  };

  if (loading || farmersLoading) {
    return <LoadingSpinner fullScreen message="Loading animals..." />;
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Animals Management
        </Typography>
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<Download />}
            onClick={handleExport}
          >
            Export
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpenDialog(true)}
          >
            Add Animal
          </Button>
        </Box>
      </Box>

      {/* Search and Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search animals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display="flex" gap={2} justifyContent="flex-end">
                <Button variant="outlined" startIcon={<FilterList />}>
                  Filters
                </Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Animals
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {animals?.length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Cows
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {animals?.filter(a => a.type?.toLowerCase() === 'cow').length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Goats
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {animals?.filter(a => a.type?.toLowerCase() === 'goat').length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Others
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {animals?.filter(a => !['cow', 'goat'].includes(a.type?.toLowerCase())).length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Data Grid */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ height: 500, width: '100%' }}>
            <DataGrid
              rows={filteredAnimals}
              columns={columns}
              pageSize={10}
              rowsPerPageOptions={[10, 25, 50]}
              disableSelectionOnClick
              loading={loading}
              sx={{
                '& .MuiDataGrid-root': {
                  border: 'none',
                },
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: 'grey.50',
                  borderBottom: '2px solid',
                  borderColor: 'divider',
                },
                '& .MuiDataGrid-cell': {
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                },
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Add Animal Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Animal</DialogTitle>
        <form onSubmit={handleSubmit(handleAddAnimal)}>
          <DialogContent>
            <Box display="flex" flexDirection="column" gap={3}>
              <FormSelect
                name="farmer_id"
                label="Select Farmer"
                control={control}
                rules={{ required: 'Farmer is required' }}
                options={farmers || []}
                optionLabel="name"
                optionValue="id"
                placeholder="Choose a farmer"
              />
              
              <FormTextField
                name="type"
                label="Animal Type"
                control={control}
                rules={{ required: 'Animal type is required' }}
                placeholder="e.g., Cow, Goat, Sheep"
              />
              
              <FormTextField
                name="age"
                label="Age (years)"
                control={control}
                rules={{ 
                  required: 'Age is required',
                  min: { value: 0, message: 'Age must be positive' },
                  max: { value: 50, message: 'Age seems unrealistic' }
                }}
                type="number"
                placeholder="e.g., 4"
              />
              
              <FormTextField
                name="weight"
                label="Weight (kg)"
                control={control}
                rules={{ 
                  required: 'Weight is required',
                  min: { value: 1, message: 'Weight must be positive' },
                  max: { value: 2000, message: 'Weight seems unrealistic' }
                }}
                type="number"
                inputProps={{ step: 0.1 }}
                placeholder="e.g., 320"
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button type="submit" variant="contained">Add Animal</Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
