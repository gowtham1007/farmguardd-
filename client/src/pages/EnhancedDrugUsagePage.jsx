import React, { useEffect, useState } from "react";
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
  Divider,
} from '@mui/material';
import {
  Medication,
  Pets,
  Person,
  Add,
  History,
  CalendarToday,
  AccessTime,
  CheckCircle,
  Warning,
  Info,
} from '@mui/icons-material';
import api from "../api";

const DrugUsageCard = ({ usage }) => {
  const isSafe = new Date(usage.safe_date) <= new Date();
  
  return (
    <Card sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      transition: 'all 0.3s ease',
      border: isSafe ? '2px solid #16a34a30' : '2px solid #ea580c30',
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: 4,
      }
    }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box display="flex" alignItems="center" gap={2} mb={2}>
          <Avatar sx={{ bgcolor: isSafe ? '#16a34a' : '#ea580c', width: 48, height: 48 }}>
            <Medication />
          </Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" fontWeight="bold" color={isSafe ? '#16a34a' : '#ea580c'}>
              {usage.antibiotic_name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Animal #{usage.animal_id} • {usage.animal_type}
            </Typography>
          </Box>
          <Chip 
            label={isSafe ? "Safe for Sale" : "Under Withdrawal"} 
            color={isSafe ? "success" : "warning"}
            size="small"
            icon={isSafe ? <CheckCircle /> : <Warning />}
          />
        </Box>
        
        <Box display="flex" flexDirection="column" gap={2}>
          <Box display="flex" alignItems="center" gap={1}>
            <Person fontSize="small" color="action" />
            <Typography variant="body2">
              <strong>Farm:</strong> {usage.farmer_name}
            </Typography>
          </Box>
          
          <Box display="flex" alignItems="center" gap={1}>
            <CalendarToday fontSize="small" color="action" />
            <Typography variant="body2">
              <strong>Given:</strong> {new Date(usage.given_date).toLocaleDateString()}
            </Typography>
          </Box>
          
          <Box display="flex" alignItems="center" gap={1}>
            <AccessTime fontSize="small" color="action" />
            <Typography variant="body2">
              <strong>Safe Date:</strong> {new Date(usage.safe_date).toLocaleDateString()}
            </Typography>
          </Box>
          
          <Box display="flex" alignItems="center" gap={1}>
            <History fontSize="small" color="action" />
            <Typography variant="body2">
              <strong>Withdrawal:</strong> {usage.withdrawal_days} days
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default function EnhancedDrugUsagePage() {
  const [animals, setAnimals] = useState([]);
  const [antibiotics, setAntibiotics] = useState([]);
  const [recentUsage, setRecentUsage] = useState([]);
  const [form, setForm] = useState({ animal_id: "", antibiotic_id: "", dose: "", date_given: new Date().toISOString().split('T')[0] });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    try {
      setLoading(true);
      const [animalsRes, antibioticsRes, usageRes] = await Promise.all([
        api.get("/animals"),
        api.get("/antibiotics"),
        api.get("/drug-usage"),
      ]);
      setAnimals(animalsRes.data);
      setAntibiotics(antibioticsRes.data);
      setRecentUsage(usageRes.data);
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

      const res = await api.post("/drug-usage", {
        animal_id: Number(form.animal_id),
        antibiotic_id: Number(form.antibiotic_id),
        dose: Number(form.dose),
        date_given: form.date_given,
      });

      setMessage(`Drug usage recorded! Safe date: ${new Date(res.data.safe_date).toLocaleDateString()}`);
      setForm({ animal_id: "", antibiotic_id: "", dose: "", date_given: new Date().toISOString().split('T')[0] });
      await load();
    } catch (e2) {
      setError(e2.response?.data?.error || e2.message);
    }
  }

  const stats = {
    total: recentUsage.length,
    underWithdrawal: recentUsage.filter(u => new Date(u.safe_date) > new Date()).length,
    safeForSale: recentUsage.filter(u => new Date(u.safe_date) <= new Date()).length,
  };

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h4" fontWeight="bold" color="#0891b2">
            Drug Usage Tracking
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Monitor antimicrobial usage and withdrawal periods
          </Typography>
        </Box>
        <Avatar sx={{ bgcolor: '#0891b2', width: 56, height: 56 }}>
          <Medication fontSize="large" />
        </Avatar>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ backgroundColor: '#0891b210', border: '2px solid #0891b230' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" fontWeight="bold" color="#0891b2">
                {stats.total}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Records
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ backgroundColor: '#ea580c10', border: '2px solid #ea580c30' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" fontWeight="bold" color="#ea580c">
                {stats.underWithdrawal}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Under Withdrawal
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ backgroundColor: '#16a34a10', border: '2px solid #16a34a30' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" fontWeight="bold" color="#16a34a">
                {stats.safeForSale}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Safe for Sale
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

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
        {/* Add Drug Usage Form */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ 
            background: 'linear-gradient(135deg, #0891b210, #0891b220)',
            border: '2px solid #0891b230'
          }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="#0891b2" fontWeight="bold">
                <Add sx={{ mr: 1, verticalAlign: 'middle' }} />
                Record Drug Usage
              </Typography>
              
              <form onSubmit={submit}>
                <Box display="flex" flexDirection="column" gap={3}>
                  <FormControl fullWidth required>
                    <InputLabel>Select Animal</InputLabel>
                    <Select
                      value={form.animal_id}
                      label="Select Animal"
                      onChange={(e) => setForm({ ...form, animal_id: e.target.value })}
                    >
                      <MenuItem value="">Choose animal</MenuItem>
                      {animals.map((a) => (
                        <MenuItem key={a.id} value={a.id}>
                          <Box display="flex" alignItems="center" gap={1}>
                            <Pets fontSize="small" />
                            #{a.id} {a.type} ({a.farmer_name})
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  <FormControl fullWidth required>
                    <InputLabel>Select Antibiotic</InputLabel>
                    <Select
                      value={form.antibiotic_id}
                      label="Select Antibiotic"
                      onChange={(e) => setForm({ ...form, antibiotic_id: e.target.value })}
                    >
                      <MenuItem value="">Choose antibiotic</MenuItem>
                      {antibiotics.map((a) => (
                        <MenuItem key={a.id} value={a.id}>
                          <Box display="flex" alignItems="center" gap={1}>
                            <Medication fontSize="small" />
                            {a.name} ({a.withdrawal_days} days)
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  <TextField
                    label="Dose (mg/ml)"
                    type="number"
                    fullWidth
                    required
                    value={form.dose}
                    onChange={(e) => setForm({ ...form, dose: e.target.value })}
                  />

                  <TextField
                    label="Date Given"
                    type="date"
                    fullWidth
                    required
                    InputLabelProps={{ shrink: true }}
                    value={form.date_given}
                    onChange={(e) => setForm({ ...form, date_given: e.target.value })}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    sx={{
                      backgroundColor: '#0891b2',
                      '&:hover': {
                        backgroundColor: '#0e7490',
                      },
                    }}
                    startIcon={<Add />}
                  >
                    Record Usage
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Usage */}
        <Grid item xs={12} lg={8}>
          <Box mb={3}>
            <Typography variant="h6" gutterBottom>
              Recent Drug Usage Records
            </Typography>
            <Box display="flex" gap={1} flexWrap="wrap">
              <Chip label="All Records" color="primary" size="small" />
              <Chip label={`${stats.underWithdrawal} Under Withdrawal`} color="warning" size="small" />
              <Chip label={`${stats.safeForSale} Safe`} color="success" size="small" />
            </Box>
          </Box>

          {loading ? (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
              <CircularProgress />
            </Box>
          ) : (
            <Grid container spacing={3}>
              {recentUsage.slice(0, 6).map((usage, index) => (
                <Grid item xs={12} sm={6} key={`${usage.id}-${index}`}>
                  <DrugUsageCard usage={usage} />
                </Grid>
              ))}
            </Grid>
          )}

          {recentUsage.length === 0 && !loading && (
            <Paper sx={{ p: 4, textAlign: 'center', backgroundColor: '#f9fafb' }}>
              <Medication sx={{ fontSize: 60, color: '#0891b250', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No Drug Usage Records
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Record your first drug usage using the form on the left
              </Typography>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
