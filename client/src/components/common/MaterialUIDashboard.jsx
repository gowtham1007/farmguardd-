import React, { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  CircularProgress,
  Chip,
  Button,
} from '@mui/material';
import {
  People,
  Pets,
  Warning,
  CheckCircle,
  TrendingUp,
  Add,
} from '@mui/icons-material';
import api from '../../api';

const StatCard = ({ title, value, icon: Icon, color, subtitle, action }) => (
  <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
    <CardContent>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box>
          <Typography color="textSecondary" gutterBottom variant="h6">
            {title}
          </Typography>
          <Typography variant="h4" component="h2" fontWeight="bold">
            {value}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
              {subtitle}
            </Typography>
          )}
        </Box>
        <Box
          sx={{
            backgroundColor: color,
            borderRadius: 2,
            p: 1.5,
            color: 'white',
          }}
        >
          <Icon fontSize="large" />
        </Box>
      </Box>
      {action && (
        <Box sx={{ mt: 2 }}>
          {action}
        </Box>
      )}
    </CardContent>
  </Card>
);

export default function MaterialUIDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/dashboard/stats");
      setStats(res.data);
    } catch (e) {
      setError(e.response?.data?.error || e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Paper sx={{ p: 3, maxWidth: 500 }}>
          <Typography color="error" variant="h6" gutterBottom>
            Error Loading Dashboard
          </Typography>
          <Typography color="textSecondary">
            {error}
          </Typography>
          <Button 
            variant="contained" 
            onClick={load}
            sx={{ mt: 2 }}
          >
            Try Again
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          FarmGuard Dashboard
        </Typography>
        <Button variant="contained" startIcon={<Add />}>
          Quick Add
        </Button>
      </Box>

      <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
        Monitor your farm's antimicrobial usage and compliance status
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Farmers"
            value={stats?.totalFarmers || 0}
            icon={People}
            color="#1e3a8a"
            subtitle="Registered farms"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Animals"
            value={stats?.totalAnimals || 0}
            icon={Pets}
            color="#3730a3"
            subtitle="Under monitoring"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Under Withdrawal"
            value={stats?.animalsUnderWithdrawal || 0}
            icon={Warning}
            color="#ea580c"
            subtitle="Currently unsafe for sale"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="MRL Violations"
            value={stats?.totalViolations || 0}
            icon={CheckCircle}
            color="#dc2626"
            subtitle="Detected this session"
          />
        </Grid>
      </Grid>

      {/* Quick Actions & Info */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ height: 300 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <TrendingUp sx={{ mr: 1, verticalAlign: 'middle' }} />
                Recent Activity
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Typography variant="body2" color="textSecondary">
                  Dashboard shows real-time statistics for your farm operations.
                </Typography>
                <Box display="flex" gap={1} flexWrap="wrap">
                  <Chip label="Active Monitoring" color="primary" size="small" />
                  <Chip label="Real-time Updates" color="success" size="small" />
                  <Chip label="MRL Compliance" color="warning" size="small" />
                </Box>
                <Typography variant="body2" sx={{ mt: 2 }}>
                  This prototype helps record antimicrobial usage, calculate withdrawal periods, and
                  check residue values against Maximum Residue Limits (MRL).
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 300 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                System Status
              </Typography>
              <Box display="flex" flexDirection="column" gap={2}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2">Database</Typography>
                  <Chip label="Connected" color="success" size="small" />
                </Box>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2">API Server</Typography>
                  <Chip label="Online" color="success" size="small" />
                </Box>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2">Last Update</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {new Date().toLocaleTimeString()}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
