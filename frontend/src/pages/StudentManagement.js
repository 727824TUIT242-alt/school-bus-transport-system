import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Paper, Typography, Button, AppBar, Toolbar, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Box, Alert, Chip, Grid, Card, CardContent, IconButton } from '@mui/material';
import { ArrowBack, Add, Person, CameraAlt, CheckCircle, School, Delete } from '@mui/icons-material';
import Webcam from 'react-webcam';
import * as faceapi from 'face-api.js';
import axios from 'axios';

export default function StudentManagement() {
  const navigate = useNavigate();
  const webcamRef = useRef(null);
  const [students, setStudents] = useState([]);
  const [open, setOpen] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [faceDescriptor, setFaceDescriptor] = useState(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    studentCode: '',
    firstName: '',
    lastName: '',
    grade: '',
    parentName: '',
    parentPhone: '',
    parentEmail: ''
  });

  useEffect(() => {
    loadModels();
    loadStudents();
  }, []);

  const loadModels = async () => {
    try {
      const MODEL_URL = process.env.PUBLIC_URL + '/models';
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
      ]);
      setModelsLoaded(true);
    } catch (err) {
      console.error('Error loading models:', err);
      setModelsLoaded(true);
    }
  };

  const loadStudents = async () => {
    try {
      const response = await axios.get('/api/students');
      setStudents(response.data);
      setError('');
    } catch (err) {
      console.error('Load students error:', err);
      setStudents([]);
    }
  };

  const captureAndDetectFace = async () => {
    if (!webcamRef.current || !modelsLoaded) return;

    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) return;

    const img = await faceapi.fetchImage(imageSrc);
    const detection = await faceapi
      .detectSingleFace(img, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (detection) {
      setFaceDescriptor(Array.from(detection.descriptor));
      setShowCamera(false);
      setError('');
    } else {
      setError('No face detected. Please try again.');
    }
  };

  const handleSubmit = async () => {
    try {
      if (!faceDescriptor) {
        setError('Please capture face before submitting');
        return;
      }

      if (!formData.studentCode || !formData.firstName || !formData.lastName || !formData.grade) {
        setError('Please fill all required fields');
        return;
      }

      const studentData = {
        ...formData,
        faceDescriptor: JSON.stringify(faceDescriptor)
      };

      await axios.post('/api/students', studentData);

      setOpen(false);
      setShowCamera(false);
      setFaceDescriptor(null);
      setFormData({ studentCode: '', firstName: '', lastName: '', grade: '', parentName: '', parentPhone: '', parentEmail: '' });
      setError('');
      loadStudents();
    } catch (err) {
      console.error('Submit error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to add student');
    }
  };

  const handleOpenDialog = () => {
    setOpen(true);
    setFaceDescriptor(null);
    setError('');
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        console.log('Deleting student with ID:', id);
        const response = await axios.delete(`/api/students/${id}`);
        console.log('Delete response:', response);
        setError('');
        loadStudents();
      } catch (err) {
        console.error('Delete error:', err);
        console.error('Error response:', err.response);
        setError(err.response?.data?.message || 'Failed to delete student');
      }
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa' }}>
      <AppBar position="static" sx={{ bgcolor: '#1976d2' }}>
        <Toolbar>
          <Button color="inherit" onClick={() => navigate('/dashboard')} startIcon={<ArrowBack />}>Back</Button>
          <School sx={{ ml: 2, mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Student Management</Typography>
          <Button color="inherit" onClick={handleOpenDialog} startIcon={<Add />} variant="outlined" sx={{ borderColor: 'white' }}>
            Add Student
          </Button>
        </Toolbar>
      </AppBar>
      
      <Container maxWidth="lg" sx={{ mt: 4, pb: 4 }}>
        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}
        
        <Card sx={{ mb: 3, borderRadius: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Total Students: <Chip label={students.length} color="primary" />
            </Typography>
          </CardContent>
        </Card>

        <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
          <Table>
            <TableHead sx={{ bgcolor: '#1976d2' }}>
              <TableRow>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Student Code</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Grade</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Parent Phone</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Face Status</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((student, index) => (
                <TableRow key={student.id} sx={{ '&:hover': { bgcolor: '#f5f5f5' }, bgcolor: index % 2 === 0 ? 'white' : '#fafafa' }}>
                  <TableCell><Chip label={student.studentCode} size="small" /></TableCell>
                  <TableCell sx={{ fontWeight: 500 }}>{student.firstName} {student.lastName}</TableCell>
                  <TableCell>{student.grade}</TableCell>
                  <TableCell>{student.parentPhone}</TableCell>
                  <TableCell>
                    {student.faceDescriptor ? (
                      <Chip icon={<CheckCircle />} label="Registered" color="success" size="small" />
                    ) : (
                      <Chip label="Not Registered" color="default" size="small" />
                    )}
                  </TableCell>
                  <TableCell>
                    <IconButton 
                      color="error" 
                      onClick={() => handleDelete(student.id)}
                      size="small"
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 2 } }}>
        <DialogTitle sx={{ bgcolor: '#1976d2', color: 'white', display: 'flex', alignItems: 'center' }}>
          <Add sx={{ mr: 1 }} />
          Add New Student
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          {!showCamera ? (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Student Code" value={formData.studentCode} onChange={(e) => setFormData({...formData, studentCode: e.target.value})} required />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Grade" value={formData.grade} onChange={(e) => setFormData({...formData, grade: e.target.value})} required />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="First Name" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} required />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Last Name" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} required />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Parent Name" value={formData.parentName} onChange={(e) => setFormData({...formData, parentName: e.target.value})} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Parent Phone" value={formData.parentPhone} onChange={(e) => setFormData({...formData, parentPhone: e.target.value})} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Parent Email" type="email" value={formData.parentEmail} onChange={(e) => setFormData({...formData, parentEmail: e.target.value})} />
              </Grid>
              <Grid item xs={12}>
                <Paper sx={{ p: 3, textAlign: 'center', bgcolor: faceDescriptor ? '#e8f5e9' : '#f5f5f5', borderRadius: 2 }}>
                  <CameraAlt sx={{ fontSize: 48, color: faceDescriptor ? '#4caf50' : '#999', mb: 2 }} />
                  <Button 
                    variant="contained" 
                    startIcon={<CameraAlt />}
                    onClick={() => setShowCamera(true)}
                    disabled={!modelsLoaded}
                    sx={{ mb: 1 }}
                  >
                    {faceDescriptor ? 'Recapture Face' : 'Capture Face'}
                  </Button>
                  {faceDescriptor && (
                    <Typography color="success.main" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                      <CheckCircle sx={{ mr: 0.5 }} /> Face captured successfully
                    </Typography>
                  )}
                </Paper>
              </Grid>
            </Grid>
          ) : (
            <Box sx={{ textAlign: 'center' }}>
              <Paper sx={{ p: 2, bgcolor: '#000', borderRadius: 2, mb: 2 }}>
                <Webcam
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  width="100%"
                  style={{ borderRadius: 8 }}
                />
              </Paper>
              <Button variant="contained" onClick={captureAndDetectFace} sx={{ mr: 2 }} startIcon={<CameraAlt />}>
                Capture
              </Button>
              <Button variant="outlined" onClick={() => setShowCamera(false)}>Cancel</Button>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2, bgcolor: '#f5f5f5' }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" disabled={!faceDescriptor} startIcon={<Add />}>
            Add Student
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
