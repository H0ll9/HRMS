import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Table, TableHead, TableRow, TableCell, TableBody, Paper, TableContainer, TextField, Alert, Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';

export default function Attendance() {
  const { user } = useAuth();
  const [attendanceData, setAttendanceData] = useState([]);
  const [summary, setSummary] = useState({ total_present: 0, total_absent: 0, total_half_day: 0 });
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [message, setMessage] = useState(null);
  const [markedToday, setMarkedToday] = useState(false);

  useEffect(() => {
    fetchAttendance();
    checkTodayAttendance();
  }, [selectedDate]);

  const fetchAttendance = async () => {
    const data = await api.getAttendanceReport(selectedDate);
    setAttendanceData(data.data);
    setSummary(data.summary);
  };

  const checkTodayAttendance = async () => {
    const today = new Date().toISOString().split('T')[0];
    const data = await api.getAttendanceReport(today);
    const alreadyMarked = data.data.some(record => record.emp_id === user.id);
    setMarkedToday(alreadyMarked);
  };

  const handleMarkAttendance = async () => {
    try {
      await api.markAttendance(user.id);
      setMessage({ type: 'success', text: 'Attendance marked successfully!' });
      fetchAttendance();
      setMarkedToday(true);
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Attendance</Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <TextField label="Select Date" type="date" size="small" InputLabelProps={{ shrink: true }} value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
        {user?.role !== 'admin' && (
          <Button variant="contained" onClick={handleMarkAttendance} disabled={markedToday} startIcon={<CheckCircleIcon />}>
            {markedToday ? 'Already Marked Today' : 'Mark Attendance'}
          </Button>
        )}
      </Box>

      {message && <Alert severity={message.type} sx={{ mb: 2 }}>{message.text}</Alert>}

      {user?.role === 'admin' && (
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <Chip label={`Present: ${summary.total_present}`} color="success" />
          <Chip label={`Absent: ${summary.total_absent}`} color="error" />
          <Chip label={`Half Day: ${summary.total_half_day}`} color="warning" />
        </Box>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Employee</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Check In Time</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {attendanceData.map((record) => (
              <TableRow key={record.id}>
                <TableCell>{record.employee_name}</TableCell>
                <TableCell>{record.date}</TableCell>
                <TableCell>{record.check_in_time || '-'}</TableCell>
                <TableCell>
                  <Chip label={record.status} size="small" color={record.status === 'present' ? 'success' : record.status === 'absent' ? 'error' : 'warning'} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}