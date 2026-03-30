import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Grid, Card, CardContent, Typography, Button, AppBar, Toolbar, Box, Paper } from '@mui/material';
import { FaceRetouchingNatural, People, DirectionsBus, Dashboard as DashboardIcon } from '@mui/icons-material';
import axios from 'axios';

export default function Dashboard() {
  const navigate = useNavigate();
  const [studentCount, setStudentCount] = useState(0);
  const [scanCount, setScanCount] = useState(0);

  useEffect(() => {
    loadStudentCount();
    loadScanCount();
  }, []);

  const loadStudentCount = async () => {
    try {
      const response = await axios.get('/api/students');
      setStudentCount(response.data.length);
    } catch (err) {
      console.error('Error loading student count:', err);
    }
  };

  const loadScanCount = async () => {
    try {
      const response = await axios.get('/api/scans/today');
      setScanCount(response.data);
    } catch (err) {
      console.error('Error loading scan count:', err);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa' }}>
      <AppBar position="static" sx={{ bgcolor: '#1976d2' }}>
        <Toolbar>
          <DirectionsBus sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            School Transport System
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, pb: 4 }}>
        <Paper sx={{ p: 4, mb: 4, borderRadius: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <DashboardIcon sx={{ fontSize: 48, mr: 2 }} />
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                Welcome Back!
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>
                Manage your school transport system efficiently
              </Typography>
            </Box>
          </Box>
        </Paper>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Card 
              sx={{ 
                height: '100%',
                borderRadius: 3,
                boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 32px rgba(0,0,0,0.16)'
                }
              }}
            >
              <CardContent sx={{ textAlign: 'center', py: 5, px: 3 }}>
                <Box 
                  sx={{ 
                    width: 100, 
                    height: 100, 
                    borderRadius: '50%', 
                    bgcolor: '#e3f2fd', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    margin: '0 auto 24px'
                  }}
                >
                  <FaceRetouchingNatural sx={{ fontSize: 60, color: '#1976d2' }} />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                  Face Recognition Scan
                </Typography>
                <Typography color="textSecondary" paragraph sx={{ mb: 3 }}>
                  Scan student faces for real-time attendance tracking and boarding verification
                </Typography>
                <Button 
                  variant="contained" 
                  size="large" 
                  onClick={() => navigate('/scan')}
                  sx={{ 
                    py: 1.5, 
                    px: 4, 
                    borderRadius: 2,
                    fontSize: '1rem',
                    fontWeight: 600,
                    textTransform: 'none'
                  }}
                >
                  Start Face Scan
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card 
              sx={{ 
                height: '100%',
                borderRadius: 3,
                boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 32px rgba(0,0,0,0.16)'
                }
              }}
            >
              <CardContent sx={{ textAlign: 'center', py: 5, px: 3 }}>
                <Box 
                  sx={{ 
                    width: 100, 
                    height: 100, 
                    borderRadius: '50%', 
                    bgcolor: '#fce4ec', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    margin: '0 auto 24px'
                  }}
                >
                  <People sx={{ fontSize: 60, color: '#c2185b' }} />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                  Student Management
                </Typography>
                <Typography color="textSecondary" paragraph sx={{ mb: 3 }}>
                  Register new students, capture face data, and manage student information
                </Typography>
                <Button 
                  variant="contained" 
                  color="secondary" 
                  size="large" 
                  onClick={() => navigate('/students')}
                  sx={{ 
                    py: 1.5, 
                    px: 4, 
                    borderRadius: 2,
                    fontSize: '1rem',
                    fontWeight: 600,
                    textTransform: 'none'
                  }}
                >
                  Manage Students
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Paper sx={{ mt: 4, p: 3, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
            Quick Stats
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#e3f2fd', borderRadius: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#1976d2' }}>
                  {studentCount}
                </Typography>
                <Typography color="textSecondary">Total Students</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#e8f5e9', borderRadius: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#4caf50' }}>
                  {scanCount}
                </Typography>
                <Typography color="textSecondary">Today's Scans</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#fff3e0', borderRadius: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#ff9800' }}>
                  3
                </Typography>
                <Typography color="textSecondary">Active Buses</Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
