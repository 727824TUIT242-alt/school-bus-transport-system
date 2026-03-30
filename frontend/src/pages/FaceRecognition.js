import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Paper, Typography, Button, Box, Alert, AppBar, Toolbar, CircularProgress, Select, MenuItem, FormControl, InputLabel, Card, CardContent, Chip, Grid } from '@mui/material';
import { ArrowBack, CameraAlt, CheckCircle, DirectionsBus, Schedule } from '@mui/icons-material';
import Webcam from 'react-webcam';
import * as faceapi from 'face-api.js';
import emailjs from '@emailjs/browser';
import axios from 'axios';

export default function FaceRecognition() {
  const navigate = useNavigate();
  const webcamRef = useRef(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busNumber, setBusNumber] = useState('');
  const [scanType, setScanType] = useState('BOARD_PICKUP');
  const [students, setStudents] = useState([]);

  useEffect(() => {
    loadModels();
    loadStudents();
    emailjs.init('HbHVvgWVZANQGReVK'); // Replace with your EmailJS public key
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
      setError('Failed to load face recognition models. Please refresh the page.');
    }
  };

  const loadStudents = async () => {
    try {
      const response = await axios.get('/api/students');
      setStudents(response.data.filter(s => s.faceDescriptor));
    } catch (err) {
      console.error('Error loading students:', err);
    }
  };

  const handleScan = async () => {
    if (!busNumber) {
      setError('Please select bus number');
      return;
    }
    setScanning(true);
    setError('');
    setResult(null);

    try {
      const imageSrc = webcamRef.current.getScreenshot();
      if (!imageSrc) {
        setError('Failed to capture image');
        setScanning(false);
        return;
      }

      const img = await faceapi.fetchImage(imageSrc);
      const detections = await faceapi
        .detectAllFaces(img, new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.5 }))
        .withFaceLandmarks()
        .withFaceDescriptors();

      if (!detections || detections.length === 0) {
        setError('No face detected. Please position your face clearly in the camera.');
        setScanning(false);
        return;
      }

      const scannedDescriptor = detections[0].descriptor;
      let bestMatch = null;
      let bestDistance = 0.6;

      for (const student of students) {
        const storedDescriptor = JSON.parse(student.faceDescriptor);
        const distance = faceapi.euclideanDistance(scannedDescriptor, storedDescriptor);
        
        if (distance < bestDistance) {
          bestDistance = distance;
          bestMatch = student;
        }
      }

      if (bestMatch) {
        const scanData = {
          studentId: bestMatch.id,
          busNumber: busNumber,
          scanType: scanType,
          confidence: (1 - bestDistance) * 100
        };

        await axios.post('/api/scan', scanData);

        // Send email to parent with location
        if (bestMatch.parentEmail) {
          navigator.geolocation.getCurrentPosition(async (position) => {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            try {
              await emailjs.send(
                'service_t4qhbdd',
                'template_599k10q',
                {
                  parent_name: bestMatch.parentName || 'Parent',
                  student_name: `${bestMatch.firstName} ${bestMatch.lastName}`,
                  student_code: bestMatch.studentCode,
                  bus_number: busNumber,
                  scan_type: scanType,
                  scan_time: new Date().toLocaleString(),
                  latitude: latitude,
                  longitude: longitude,
                  to_email: bestMatch.parentEmail
                }
              );
              console.log('Email sent successfully');
            } catch (emailError) {
              console.error('Email send failed:', emailError);
            }
          });
        }

        setResult({
          studentName: `${bestMatch.firstName} ${bestMatch.lastName}`,
          studentCode: bestMatch.studentCode,
          busNumber: busNumber,
          scanType: scanType,
          scanTime: new Date().toLocaleTimeString(),
          confidence: 1 - bestDistance,
          validationMessage: 'Student boarded successfully! Parent notified.'
        });
      } else {
        setError('Student not recognized. Please try again or register first.');
      }
      
      setScanning(false);
    } catch (err) {
      console.error('Scan error:', err);
      setError('Face recognition failed. Please try again.');
      setScanning(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa' }}>
      <AppBar position="static" sx={{ bgcolor: '#1976d2' }}>
        <Toolbar>
          <Button color="inherit" onClick={() => navigate('/dashboard')} startIcon={<ArrowBack />}>Back</Button>
          <CameraAlt sx={{ ml: 2, mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Face Recognition Scan</Typography>
        </Toolbar>
      </AppBar>
      
      <Container maxWidth="lg" sx={{ mt: 4, pb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <CameraAlt sx={{ mr: 1, color: '#1976d2' }} />
                Live Camera Feed
              </Typography>
              
              <Box sx={{ position: 'relative', mb: 3, textAlign: 'center', bgcolor: '#000', borderRadius: 2, overflow: 'hidden' }}>
                {!modelsLoaded ? (
                  <Box sx={{ p: 8, color: 'white' }}>
                    <CircularProgress sx={{ color: '#1976d2' }} />
                    <Typography sx={{ mt: 2 }}>Loading face recognition models...</Typography>
                  </Box>
                ) : (
                  <Webcam
                    ref={webcamRef}
                    screenshotFormat="image/jpeg"
                    style={{ width: '100%', display: 'block' }}
                  />
                )}
              </Box>

              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handleScan}
                disabled={scanning || !modelsLoaded || !busNumber}
                startIcon={scanning ? <CircularProgress size={20} color="inherit" /> : <CameraAlt />}
                sx={{ py: 1.5, fontSize: '1.1rem', borderRadius: 2 }}
              >
                {scanning ? 'Scanning Face...' : 'Scan Face'}
              </Button>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <DirectionsBus sx={{ mr: 1, color: '#1976d2' }} />
                Scan Details
              </Typography>
              
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Bus Number</InputLabel>
                <Select value={busNumber} onChange={(e) => setBusNumber(e.target.value)} sx={{ borderRadius: 2 }}>
                  <MenuItem value="BUS-001">BUS-001</MenuItem>
                  <MenuItem value="BUS-002">BUS-002</MenuItem>
                  <MenuItem value="BUS-003">BUS-003</MenuItem>
                </Select>
              </FormControl>
              
              <FormControl fullWidth>
                <InputLabel>Scan Type</InputLabel>
                <Select value={scanType} onChange={(e) => setScanType(e.target.value)} sx={{ borderRadius: 2 }}>
                  <MenuItem value="BOARD_PICKUP">🚌 Pickup Boarding</MenuItem>
                  <MenuItem value="ARRIVE_CAMPUS">🏫 Campus Arrival</MenuItem>
                  <MenuItem value="BOARD_RETURN">🚌 Return Boarding</MenuItem>
                  <MenuItem value="ARRIVE_DROP">🏠 Drop Arrival</MenuItem>
                </Select>
              </FormControl>
            </Paper>

            {result && (
              <Card sx={{ bgcolor: '#e8f5e9', borderRadius: 2, border: '2px solid #4caf50' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <CheckCircle sx={{ color: '#4caf50', fontSize: 40, mr: 1 }} />
                    <Typography variant="h6" sx={{ color: '#2e7d32' }}>Success!</Typography>
                  </Box>
                  
                  <Typography variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
                    {result.studentName}
                  </Typography>
                  <Chip label={result.studentCode} size="small" sx={{ mb: 2 }} />
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Schedule sx={{ fontSize: 18, mr: 1, color: '#666' }} />
                    <Typography variant="body2" color="text.secondary">{result.scanTime}</Typography>
                  </Box>
                  
                  <Typography variant="body2" sx={{ mt: 2, color: '#2e7d32' }}>
                    {result.validationMessage}
                  </Typography>
                  
                  <Box sx={{ mt: 2, p: 1, bgcolor: 'white', borderRadius: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      Confidence: <strong>{(result.confidence * 100).toFixed(1)}%</strong>
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            )}

            {error && (
              <Alert severity="error" sx={{ borderRadius: 2 }}>
                {error}
              </Alert>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
