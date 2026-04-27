import React, { useEffect, useState } from 'react';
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
  Alert,
  CircularProgress,
  Chip,
  Paper,
  Divider,
} from '@mui/material';
import {
  Science,
  CheckCircle,
  Warning,
  Error,
  Pets,
  Medication,
} from '@mui/icons-material';
import api from '../../api';

const ResultCard = ({ result }) => {
  const isViolation = result.violation;
  
  return (
    <Card sx={{ 
      border: isViolation ? '2px solid' : '2px solid',
      borderColor: isViolation ? 'error.main' : 'success.main',
      backgroundColor: isViolation ? 'error.light' : 'success.light',
    }}>
      <CardContent>
        <Box display="flex" alignItems="center" gap={2} mb={2}>
          {isViolation ? (
            <Error color="error" fontSize="large" />
          ) : (
            <CheckCircle color="success" fontSize="large" />
          )}
          <Typography variant="h6" fontWeight="bold" color={isViolation ? 'error.dark' : 'success.dark'}>
            {isViolation ? 'MRL Violation Detected!' : 'MRL Check Passed'}
          </Typography>
        </Box>
        
        <Box display="flex" flexDirection="column" gap={2}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="textSecondary">
              Antibiotic:
            </Typography>
            <Typography variant="body1" fontWeight="medium">
              {result.antibiotic.name}
            </Typography>
          </Box>
          
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="textSecondary">
              Maximum Residue Limit:
            </Typography>
            <Chip 
              label={result.antibiotic.mrl_value} 
              color="primary" 
              size="small" 
              variant="outlined"
            />
          </Box>
          
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="textSecondary">
              Your Test Value:
            </Typography>
            <Chip 
              label={result.residue_value} 
              color={isViolation ? 'error' : 'success'} 
              size="small" 
              variant="filled"
            />
          </Box>
          
          {isViolation && (
            <Alert severity="error" sx={{ mt: 2 }}>
              The residue level exceeds the Maximum Residue Limit. This product is not safe for consumption.
            </Alert>
          )}
          
          {!isViolation && (
            <Alert severity="success" sx={{ mt: 2 }}>
              The residue level is within safe limits. This product is safe for consumption.
            </Alert>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default function MaterialUIMrlCheck() {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ animal_id: "", residue_value: "" });
  const [result, setResult] = useState(null);
  const [checking, setChecking] = useState(false);

  async function load() {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/animals");
      setAnimals(res.data);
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
      setChecking(true);
      setError("");
      setResult(null);

      const res = await api.post("/mrl-check", {
        animal_id: Number(form.animal_id),
        residue_value: Number(form.residue_value),
      });
      
      setResult(res.data);
    } catch (e2) {
      setError(e2.response?.data?.error || e2.message);
    } finally {
      setChecking(false);
    }
  }

  const selectedAnimal = animals.find(a => a.id === Number(form.animal_id));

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
          MRL Compliance Check
        </Typography>
        <Science sx={{ fontSize: 40, color: 'primary.main' }} />
      </Box>

      <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
        Check residue test values against Maximum Residue Limits (MRL) to ensure food safety compliance.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Perform MRL Check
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
                      <MenuItem value="">Choose an animal</MenuItem>
                      {animals.map((animal) => (
                        <MenuItem key={animal.id} value={animal.id}>
                          <Box display="flex" alignItems="center" gap={1}>
                            <Pets fontSize="small" color="action" />
                            #{animal.id} {animal.type} (Farmer: {animal.farmer_name})
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  <TextField
                    label="Residue Test Value"
                    type="number"
                    step="0.0001"
                    value={form.residue_value}
                    onChange={(e) => setForm({ ...form, residue_value: e.target.value })}
                    required
                    fullWidth
                    placeholder="e.g., 0.12"
                    helperText="Enter the measured residue value from your test"
                    inputProps={{ min: 0, step: 0.0001 }}
                  />

                  {selectedAnimal && (
                    <Paper sx={{ p: 2, backgroundColor: 'grey.50' }}>
                      <Typography variant="body2" color="textSecondary" gutterBottom>
                        Selected Animal Details:
                      </Typography>
                      <Box display="flex" flexDirection="column" gap={1}>
                        <Typography variant="body2">
                          <strong>Type:</strong> {selectedAnimal.type}
                        </Typography>
                        <Typography variant="body2">
                          <strong>Farmer:</strong> {selectedAnimal.farmer_name}
                        </Typography>
                        <Typography variant="body2">
                          <strong>Age:</strong> {selectedAnimal.age} years
                        </Typography>
                        <Typography variant="body2">
                          <strong>Weight:</strong> {selectedAnimal.weight} kg
                        </Typography>
                      </Box>
                    </Paper>
                  )}

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={!form.animal_id || !form.residue_value || checking}
                    startIcon={checking ? <CircularProgress size={20} /> : <Science />}
                  >
                    {checking ? 'Checking...' : 'Check MRL Compliance'}
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          {result ? (
            <ResultCard result={result} />
          ) : (
            <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Science sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="textSecondary" gutterBottom>
                  No Results Yet
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Select an animal and enter a residue test value to check MRL compliance.
                </Typography>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>

      {/* Information Cards */}
      <Grid container spacing={3} sx={{ mt: 3 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                What is MRL?
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Maximum Residue Limit (MRL) is the highest concentration of a veterinary drug 
                residue legally permitted in food.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom color="warning">
                Why Check MRL?
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Regular MRL testing ensures food safety, prevents antimicrobial resistance, 
                and maintains consumer confidence.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom color="success">
                Compliance Benefits
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Maintaining MRL compliance protects public health, ensures market access, 
                and builds brand reputation.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
