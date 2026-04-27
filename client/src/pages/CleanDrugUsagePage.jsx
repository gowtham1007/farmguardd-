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
  Alert,
  CircularProgress,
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
} from '@mui/icons-material';
import api from "../api";

const DrugUsageCard = ({ usage }) => {
  const isSafe = new Date(usage.safe_date) <= new Date();
  
  return (
    <Card sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      borderRadius: 3,
      border: isSafe ? '1px solid rgba(34, 197, 94, 0.2)' : '1px solid rgba(204, 124, 66, 0.2)',
      transition: 'all 0.2s ease',
      '&:hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 8px 25px rgba(219, 26, 26, 0.12)',
      }
    }}>
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Box display="flex" alignItems="center" gap={2} mb={3}>
          <Avatar sx={{ bgcolor: isSafe ? '#22c55e' : '#cc7c42', width: 48, height: 48 }}>
            <Medication />
          </Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" fontWeight="600" color={isSafe ? '#22c55e' : '#cc7c42'}>
              {usage.antibiotic_name}
            </Typography>
            <Typography variant="body2" color="#666666">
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
            <Person fontSize="small" sx={{ color: '#c687b' }} />
            <Typography variant="body2" color="#1a1a1a">
              {usage.farmer_name}
            </Typography>
          </Box>
          
          <Box display="flex" alignItems="center" gap={1}>
            <CalendarToday fontSize="small" sx={{ color: '#0ea5e9' }} />
            <Typography variant="body2" color="#1a1a1a">
              {new Date(usage.given_date).toLocaleDateString()}
            </Typography>
          </Box>
          
          <Box display="flex" alignItems="center" gap={1}>
            <AccessTime fontSize="small" sx={{ color: '#db1a1a' }} />
            <Typography variant="body2" color="#1a1a1a">
              {new Date(usage.safe_date).toLocaleDateString()}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default function CleanDrugUsagePage() {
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
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h4" fontWeight="600" color="#1a1a1a">
            Drug Usage Tracking
          </Typography>
          <Typography variant="body1" color="#666666">
            Monitor antimicrobial usage and withdrawal periods
          </Typography>
        </Box>
        <Avatar sx={{ bgcolor: '#0ea5e9', width: 48, height: 48 }}>
          <Medication />
        </Avatar>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ 
            border: '1px solid rgba(14, 165, 233, 0.2)',
            borderRadius: 3,
            p: 3,
            textAlign: 'center'
          }}>
            <Typography variant="h3" fontWeight="600" color="#0ea5e9">
              {stats.total}
            </Typography>
            <Typography variant="body2" color="#666666">
              Total Records
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ 
            border: '1px solid rgba(204, 124, 66, 0.2)',
            borderRadius: 3,
            p: 3,
            textAlign: 'center'
          }}>
            <Typography variant="h3" fontWeight="600" color="#cc7c42">
              {stats.underWithdrawal}
            </Typography>
            <Typography variant="body2" color="#666666">
              Under Withdrawal
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ 
            border: '1px solid rgba(34, 197, 94, 0.2)',
            borderRadius: 3,
            p: 3,
            textAlign: 'center'
          }}>
            <Typography variant="h3" fontWeight="600" color="#22c55e">
              {stats.safeForSale}
            </Typography>
            <Typography variant="body2" color="#666666">
              Safe for Sale
            </Typography>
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
            border: '1px solid rgba(219, 26, 26, 0.1)',
            borderRadius: 3
          }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom color="#db1a1a" fontWeight="600">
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
                    label="Dose"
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
                      backgroundColor: '#0ea5e9',
                      '&:hover': {
                        backgroundColor: '#38bdf8',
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
            <Typography variant="h6" gutterBottom color="#1a1a1a">
              Recent Drug Usage Records
            </Typography>
            <Divider sx={{ mb: 2 }} />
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
            <Paper sx={{ p: 6, textAlign: 'center', backgroundColor: '#fff6f6' }}>
              <Medication sx={{ fontSize: 60, color: '#0ea5e950', mb: 2 }} />
              <Typography variant="h6" color="#666666" gutterBottom>
                No Drug Usage Records
              </Typography>
              <Typography variant="body2" color="#666666">
                Record your first drug usage using the form on the left
              </Typography>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
