import React, { useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  CircularProgress,
} from '@mui/material';
import {
  People,
  Pets,
  Warning,
  CheckCircle,
  TrendingUp,
  Timeline,
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { useFetch } from '../hooks/useApi';
import { DashboardSkeleton } from '../components/common/SkeletonLoader';
import LoadingSpinner from '../components/common/LoadingSpinner';

const StatCard = ({ title, value, icon: Icon, color, subtitle }) => (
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
    </CardContent>
  </Card>
);

const COLORS = ['#1e3a8a', '#3730a3', '#16a34a', '#ea580c'];

export default function EnhancedDashboard() {
  const { data: stats, loading, error, refetch } = useFetch('/dashboard/stats', {
    errorMessage: 'Failed to load dashboard statistics',
  });

  // Mock data for charts - in real implementation, this would come from API
  const withdrawalTrendData = [
    { month: 'Jan', withdrawals: 12, violations: 2 },
    { month: 'Feb', withdrawals: 15, violations: 1 },
    { month: 'Mar', withdrawals: 18, violations: 3 },
    { month: 'Apr', withdrawals: 14, violations: 0 },
    { month: 'May', withdrawals: 20, violations: 2 },
    { month: 'Jun', withdrawals: 16, violations: 1 },
  ];

  const animalTypeData = [
    { name: 'Cows', value: 45, color: '#1e3a8a' },
    { name: 'Goats', value: 30, color: '#3730a3' },
    { name: 'Sheep', value: 15, color: '#16a34a' },
    { name: 'Others', value: 10, color: '#ea580c' },
  ];

  const antibioticUsageData = [
    { name: 'Oxytetracycline', usage: 35 },
    { name: 'Penicillin G', usage: 28 },
    { name: 'Streptomycin', usage: 20 },
    { name: 'Enrofloxacin', usage: 12 },
    { name: 'Sulfadimidine', usage: 5 },
  ];

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Typography color="error" variant="h6">
          {error}
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        FarmGuard Dashboard
      </Typography>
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

      {/* Charts Section */}
      <Grid container spacing={3}>
        {/* Withdrawal Trend Chart */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ height: 400 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <Timeline sx={{ mr: 1, verticalAlign: 'middle' }} />
                Withdrawal Period Trends
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={withdrawalTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="withdrawals" 
                    stroke="#1e3a8a" 
                    strokeWidth={2}
                    name="Total Withdrawals"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="violations" 
                    stroke="#dc2626" 
                    strokeWidth={2}
                    name="Violations"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Animal Type Distribution */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: 400 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <Pets sx={{ mr: 1, verticalAlign: 'middle' }} />
                Animal Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={animalTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {animalTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <Box display="flex" flexWrap="wrap" gap={1} mt={2}>
                {animalTypeData.map((item) => (
                  <Box key={item.name} display="flex" alignItems="center" gap={0.5}>
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        backgroundColor: item.color,
                        borderRadius: '50%',
                      }}
                    />
                    <Typography variant="caption">{item.name}</Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Antibiotic Usage Chart */}
        <Grid item xs={12}>
          <Card sx={{ height: 350 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <TrendingUp sx={{ mr: 1, verticalAlign: 'middle' }} />
                Top Antibiotics Usage
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={antibioticUsageData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="usage" fill="#3730a3" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
