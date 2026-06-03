// import React, { useState, useEffect } from 'react';
// import { Box, Typography, Button, Table, TableHead, TableRow, TableCell, TableBody, Chip, Dialog, DialogTitle, DialogContent, TextField, MenuItem, IconButton, Alert, Paper, TableContainer } from '@mui/material';
// import AddIcon from '@mui/icons-material/Add';
// import CheckIcon from '@mui/icons-material/Check';
// import CloseIcon from '@mui/icons-material/Close';
// import { useAuth } from '../../context/AuthContext';
// import { api } from '../../services/api';

// export default function LeaveRequests() {
//   const { user } = useAuth();
//   const [pendingLeaves, setPendingLeaves] = useState([]);
//   const [leaveTypes, setLeaveTypes] = useState([]);
//   const [openApplyDialog, setOpenApplyDialog] = useState(false);
//   const [formData, setFormData] = useState({ leave_type_id: '', start_date: '', end_date: '', total_days: 0, reason: '' });
//   const [message, setMessage] = useState(null);

//   useEffect(() => {
//     fetchPendingLeaves();
//     fetchLeaveTypes();
//   }, []);

//   const fetchPendingLeaves = async () => {
//     const data = await api.getPendingLeaves();
//     setPendingLeaves(data.data);
//   };

//   const fetchLeaveTypes = async () => {
//     const data = await api.getLeaveTypes();
//     setLeaveTypes(data.data);
//   };

//   const calculateDays = (start, end) => {
//     if (!start || !end) return 0;
//     const startDate = new Date(start);
//     const endDate = new Date(end);
//     const diffTime = Math.abs(endDate - startDate);
//     return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
//   };

//   const handleDateChange = (field, value) => {
//     const newForm = { ...formData, [field]: value };
//     newForm.total_days = calculateDays(newForm.start_date, newForm.end_date);
//     setFormData(newForm);
//   };

//   const handleApplyLeave = async () => {
//     try {
//       await api.applyLeave({ emp_id: user.id, ...formData });
//       setMessage({ type: 'success', text: 'Leave application submitted' });
//       setOpenApplyDialog(false);
//       setFormData({ leave_type_id: '', start_date: '', end_date: '', total_days: 0, reason: '' });
//     } catch (error) {
//       setMessage({ type: 'error', text: error.message });
//     }
//   };

//   const handleApprove = async (id) => {
//     await api.approveLeave(id);
//     fetchPendingLeaves();
//     setMessage({ type: 'success', text: 'Leave approved' });
//   };

//   const handleReject = async (id) => {
//     await api.rejectLeave(id);
//     fetchPendingLeaves();
//     setMessage({ type: 'success', text: 'Leave rejected' });
//   };

//   return (
//     <Box>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
//         <Typography variant="h4">Leave Requests</Typography>
//         <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenApplyDialog(true)}>Apply for Leave</Button>
//       </Box>

//       {message && <Alert severity={message.type} sx={{ mb: 2 }} onClose={() => setMessage(null)}>{message.text}</Alert>}

//       <Typography variant="h6" sx={{ mb: 2 }}>Pending Requests</Typography>
//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Employee</TableCell>
//               <TableCell>Leave Type</TableCell>
//               <TableCell>Dates</TableCell>
//               <TableCell>Days</TableCell>
//               <TableCell>Reason</TableCell>
//               <TableCell align="center">Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {pendingLeaves.map((leave) => (
//               <TableRow key={leave.id}>
//                 <TableCell>{leave.employee_name}</TableCell>
//                 <TableCell>{leave.leave_type}</TableCell>
//                 <TableCell>{leave.start_date} to {leave.end_date}</TableCell>
//                 <TableCell>{leave.total_days}</TableCell>
//                 <TableCell>{leave.reason}</TableCell>
//                 <TableCell align="center">
//                   <IconButton size="small" color="success" onClick={() => handleApprove(leave.id)}><CheckIcon /></IconButton>
//                   <IconButton size="small" color="error" onClick={() => handleReject(leave.id)}><CloseIcon /></IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <Dialog open={openApplyDialog} onClose={() => setOpenApplyDialog(false)} maxWidth="sm" fullWidth>
//         <DialogTitle>Apply for Leave</DialogTitle>
//         <DialogContent>
//           <TextField select label="Leave Type" fullWidth margin="normal" required value={formData.leave_type_id} onChange={(e) => setFormData({ ...formData, leave_type_id: e.target.value })}>
//             {leaveTypes.map((type) => <MenuItem key={type.id} value={type.id}>{type.name}</MenuItem>)}
//           </TextField>
//           <TextField label="Start Date" type="date" fullWidth margin="normal" required InputLabelProps={{ shrink: true }} value={formData.start_date} onChange={(e) => handleDateChange('start_date', e.target.value)} />
//           <TextField label="End Date" type="date" fullWidth margin="normal" required InputLabelProps={{ shrink: true }} value={formData.end_date} onChange={(e) => handleDateChange('end_date', e.target.value)} />
//           <Typography variant="body2" sx={{ mt: 1 }}>Total Days: {formData.total_days}</Typography>
//           <TextField label="Reason" multiline rows={3} fullWidth margin="normal" value={formData.reason} onChange={(e) => setFormData({ ...formData, reason: e.target.value })} />
//           <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleApplyLeave}>Submit Request</Button>
//         </DialogContent>
//       </Dialog>
//     </Box>
//   );
// }

import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Table, TableHead, TableRow, TableCell, TableBody, Chip, Dialog, DialogTitle, DialogContent, TextField, MenuItem, IconButton, Alert, Paper, TableContainer } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';

export default function LeaveRequests() {
  const { user } = useAuth();
  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [openApplyDialog, setOpenApplyDialog] = useState(false);
  const [formData, setFormData] = useState({ leave_type_id: '', start_date: '', end_date: '', total_days: 0, reason: '' });
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchPendingLeaves();
    fetchLeaveTypes();
  }, []);

  const fetchPendingLeaves = async () => {
    const data = await api.getPendingLeaves();
    setPendingLeaves(data.data);
  };

  const fetchLeaveTypes = async () => {
    const data = await api.getLeaveTypes();
    setLeaveTypes(data.data);
  };

  const calculateDays = (start, end) => {
    if (!start || !end) return 0;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const handleDateChange = (field, value) => {
    const newForm = { ...formData, [field]: value };
    newForm.total_days = calculateDays(newForm.start_date, newForm.end_date);
    setFormData(newForm);
  };

  const handleApplyLeave = async () => {
    try {
      await api.applyLeave({ emp_id: user.id, ...formData });
      setMessage({ type: 'success', text: 'Leave application submitted' });
      setOpenApplyDialog(false);
      setFormData({ leave_type_id: '', start_date: '', end_date: '', total_days: 0, reason: '' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
  };

  const handleApprove = async (id) => {
    await api.approveLeave(id);
    fetchPendingLeaves();
    setMessage({ type: 'success', text: 'Leave approved' });
  };

  const handleReject = async (id) => {
    await api.rejectLeave(id);
    fetchPendingLeaves();
    setMessage({ type: 'success', text: 'Leave rejected' });
  };

  // Helper to check if the current user is an Admin
  const isAdmin = user && user.role === 'admin';

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Leave Requests</Typography>
        {/* PERMISSION CHECK: Only Employees can see the "Apply" button */}
        {!isAdmin && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenApplyDialog(true)}>Apply for Leave</Button>
        )}
      </Box>

      {message && <Alert severity={message.type} sx={{ mb: 2 }} onClose={() => setMessage(null)}>{message.text}</Alert>}

      <Typography variant="h6" sx={{ mb: 2 }}>Pending Requests</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Employee</TableCell>
              <TableCell>Leave Type</TableCell>
              <TableCell>Dates</TableCell>
              <TableCell>Days</TableCell>
              <TableCell>Reason</TableCell>
              <TableCell>Status</TableCell>
              {/* PERMISSION CHECK: Only show Actions header if Admin */}
              {isAdmin && <TableCell align="center">Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {pendingLeaves.map((leave) => (
              (user.id == leave.emp_id || isAdmin) && <TableRow key={leave.id}>
                <TableCell>{leave.employee_name}</TableCell>
                <TableCell>{leave.leave_type}</TableCell>
                <TableCell>{leave.start_date} to {leave.end_date}</TableCell>
                <TableCell>{leave.total_days}</TableCell>
                <TableCell>{leave.reason}</TableCell>
                <TableCell>{leave.status}</TableCell>
                {/* PERMISSION CHECK: Only show Approve/Reject buttons if Admin */}
                {isAdmin && (
                  <TableCell align="center">
                    <IconButton size="small" color="success" onClick={() => handleApprove(leave.id)}><CheckIcon /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleReject(leave.id)}><CloseIcon /></IconButton>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* PERMISSION CHECK: Only render the Dialog logic if the user is NOT an admin */}
      {!isAdmin && (
        <Dialog open={openApplyDialog} onClose={() => setOpenApplyDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Apply for Leave</DialogTitle>
          <DialogContent>
            <TextField select label="Leave Type" fullWidth margin="normal" required value={formData.leave_type_id} onChange={(e) => setFormData({ ...formData, leave_type_id: e.target.value })}>
              {leaveTypes.map((type) => <MenuItem key={type.id} value={type.id}>{type.name}</MenuItem>)}
            </TextField>
            <TextField label="Start Date" type="date" fullWidth margin="normal" required InputLabelProps={{ shrink: true }} value={formData.start_date} onChange={(e) => handleDateChange('start_date', e.target.value)} />
            <TextField label="End Date" type="date" fullWidth margin="normal" required InputLabelProps={{ shrink: true }} value={formData.end_date} onChange={(e) => handleDateChange('end_date', e.target.value)} />
            <Typography variant="body2" sx={{ mt: 1 }}>Total Days: {formData.total_days}</Typography>
            <TextField label="Reason" multiline rows={3} fullWidth margin="normal" value={formData.reason} onChange={(e) => setFormData({ ...formData, reason: e.target.value })} />
            <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleApplyLeave}>Submit Request</Button>
          </DialogContent>
        </Dialog>
      )}
    </Box>
  );
}