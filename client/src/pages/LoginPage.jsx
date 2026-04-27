import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Avatar,
  Paper,
  Container,
  CircularProgress,
  Alert,
  IconButton,
  InputAdornment,
} from '@mui/material';
import {
  Agriculture,
  Visibility,
  VisibilityOff,
  Login,
  Email,
  Lock,
  Security,
} from '@mui/icons-material';

export default function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    console.log('Login attempt:', formData.email, formData.password);

    try {
      // Simulate API call for login
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simple validation (in real app, this would be an API call)
      if (formData.email === 'admin@farmguard.com' && formData.password === 'admin123') {
        console.log('Login successful!');
        
        // Store login state
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', JSON.stringify({
          name: 'Farm Administrator',
          email: formData.email,
          role: 'admin'
        }));
        
        console.log('Login state stored:', localStorage.getItem('isLoggedIn'));
        
        // Force a page reload to ensure the app recognizes the login state
        window.location.href = '/dashboard';
      } else {
        console.log('Login failed: invalid credentials');
        setError('Invalid credentials. Try admin@farmguard.com / admin123');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #db1a1a 0%, #fff6f6 30%, #cc7c42 70%, #c687b 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          top: '10%',
          left: '10%',
          animation: 'float 6s ease-in-out infinite',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.08)',
          top: '70%',
          right: '15%',
          animation: 'float 8s ease-in-out infinite reverse',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.06)',
          bottom: '20%',
          left: '20%',
          animation: 'float 10s ease-in-out infinite',
        }}
      />

      <Container maxWidth="sm">
        <Card
          sx={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: 4,
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <CardContent sx={{ p: 6 }}>
            {/* Header */}
            <Box display="flex" flexDirection="column" alignItems="center" mb={4}>
              <Avatar
                sx={{
                  bgcolor: '#db1a1a',
                  width: 80,
                  height: 80,
                  mb: 2,
                  boxShadow: '0 4px 20px rgba(219, 26, 26, 0.3)',
                }}
              >
                <Agriculture fontSize="large" />
              </Avatar>
            </Box>
            <Typography variant="h4" fontWeight="bold" color="#db1a1a" gutterBottom>
              FarmGuard
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <Box display="flex" flexDirection="column" gap={3}>
                <TextField
                  name="email"
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  fullWidth
                  placeholder="admin@farmguard.com"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email sx={{ color: '#db1a1a' }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '&:hover fieldset': {
                        borderColor: '#db1a1a',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#db1a1a',
                      },
                    },
                  }}
                />

                <TextField
                  name="password"
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  fullWidth
                  placeholder="Enter your password"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: '#db1a1a' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '&:hover fieldset': {
                        borderColor: '#db1a1a',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#db1a1a',
                      },
                    },
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{
                    backgroundColor: '#db1a1a',
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    '&:hover': {
                      backgroundColor: '#ff6b6b',
                    },
                  }}
                  startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Login />}
                >
                  {loading ? 'Signing In...' : 'Sign In'}
                </Button>
              </Box>
            </form>

            {/* Demo Credentials */}
            <Paper
              sx={{
                mt: 4,
                p: 2,
                backgroundColor: '#f0f9ff',
                border: '1px solid #bae6fd',
              }}
            >
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <Security sx={{ color: '#0369a1', fontSize: 20 }} />
                <Typography variant="body2" fontWeight="600" color="#0369a1">
                  Demo Credentials
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                Email: admin@farmguard.com | Password: admin123
              </Typography>
            </Paper>

            {/* Footer */}
            <Box textAlign="center" mt={4}>
              <Typography variant="caption" color="text.secondary">
                © 2024 FarmGuard. Secure farm management system.
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </Box>
  );
}
