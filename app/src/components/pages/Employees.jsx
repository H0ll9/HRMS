// import React, { useState, useEffect } from 'react';
// import {
//   Box, Typography, Button, Table, TableHead, TableRow, TableCell, TableBody,
//   IconButton, Dialog, DialogTitle, DialogContent, TextField, MenuItem,
//   Alert, Chip, TableContainer, Paper
// } from '@mui/material';
// import AddIcon from '@mui/icons-material/Add';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import { api } from '../../services/api';

// export default function Employees() {
//   let count = 0;
//   const [employees, setEmployees] = useState([]);
//   const [openDialog, setOpenDialog] = useState(false);
//   const [editingEmployee, setEditingEmployee] = useState(null);
//   const [formData, setFormData] = useState({ name: '', email: '', phone: '', department: '', role: 'employee' });
//   const [message, setMessage] = useState(null);

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     const data = await api.getEmployees();
//     setEmployees(data.data);
//   };

//   const handleSave = async () => {
//     try {
//       if (editingEmployee) {
//         await api.updateEmployee(editingEmployee.id, formData);
//         setMessage({ type: 'success', text: 'Employee updated successfully' });
//       } else {
//         await api.addEmployee(formData);
//         setMessage({ type: 'success', text: 'Employee added successfully' });
//       }
//       fetchEmployees();
//       handleCloseDialog();
//     } catch (error) {
//       setMessage({ type: 'error', text: error.message });
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to deactivate this employee?')) {
//       await api.deactivateEmployee(id);
//       fetchEmployees();
//       setMessage({ type: 'success', text: 'Employee deactivated' });
//     }
//   };

//   const handleCloseDialog = () => {
//     setOpenDialog(false);
//     setEditingEmployee(null);
//     setFormData({ name: '', email: '', phone: '', department: '', role: 'employee' });
//   };

//   const handleEdit = (emp) => {
//     setEditingEmployee(emp);
//     setFormData(emp);
//     setOpenDialog(true);
//   };

//   return (
//     <Box>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
//         <Typography variant="h4">Employees</Typography>
//         <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenDialog(true)}>Add Employee</Button>
//       </Box>

//       {message && <Alert severity={message.type} sx={{ mb: 2 }} onClose={() => setMessage(null)}>{message.text}</Alert>}

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>ID</TableCell>
//               <TableCell>Name</TableCell>
//               <TableCell>Email</TableCell>
//               <TableCell>Department</TableCell>
//               <TableCell>Role</TableCell>
//               <TableCell>Status</TableCell>
//               <TableCell align="center">Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {employees.map((emp) => (
//               <TableRow key={emp.id}>
//                 <TableCell>{count+=1}</TableCell>
//                 <TableCell>{emp.name}</TableCell>
//                 <TableCell>{emp.email}</TableCell>
//                 <TableCell>{emp.department || '-'}</TableCell>
//                 <TableCell><Chip label={emp.role} size="small" color={emp.role === 'admin' ? 'primary' : 'default'} /></TableCell>
//                 <TableCell><Chip label={emp.status} size="small" color={emp.status === 'active' ? 'success' : 'error'} /></TableCell>
//                 <TableCell align="center">
//                   <IconButton size="small" onClick={() => handleEdit(emp)}><EditIcon fontSize="small" /></IconButton>
//                   <IconButton size="small" color="error" onClick={() => handleDelete(emp.id)}><DeleteIcon fontSize="small" /></IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
//         <DialogTitle>{editingEmployee ? 'Edit Employee' : 'Add New Employee'}</DialogTitle>
//         <DialogContent>
//           <TextField label="Full Name" fullWidth margin="normal" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
//           <TextField label="Email" type="email" fullWidth margin="normal" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
//           <TextField label="Phone" fullWidth margin="normal" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
//           <TextField label="Department" fullWidth margin="normal" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} />
//           <TextField select label="Role" fullWidth margin="normal" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
//             <MenuItem value="employee">Employee</MenuItem>
//             <MenuItem value="admin">Admin</MenuItem>
//           </TextField>
//           {!editingEmployee && <TextField label="Password" type="password" fullWidth margin="normal" defaultValue="password123" helperText="Default: password123" />}
//           <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleSave}>{editingEmployee ? 'Update' : 'Save'}</Button>
//         </DialogContent>
//       </Dialog>
//     </Box>
//   );
// }

import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, Table, TableHead, TableRow, TableCell, TableBody,
  IconButton, Dialog, DialogTitle, DialogContent, TextField, MenuItem,
  Alert, Chip, TableContainer, Paper
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { api } from '../../services/api';
// Import useAuth to check permissions
import { useAuth } from '../../context/AuthContext';

export default function Employees() {
  const { user } = useAuth(); // Get current user
  let count = 0;
  const [employees, setEmployees] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', department: '', role: 'employee' });
  const [message, setMessage] = useState(null);

  // Check if user is admin
  const isAdmin = user && user.role === 'admin';

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const data = await api.getEmployees();
    setEmployees(data.data);
  };

  const handleSave = async () => {
    try {
      if (editingEmployee) {
        await api.updateEmployee(editingEmployee.id, formData);
        setMessage({ type: 'success', text: 'Employee updated successfully' });
      } else {
        await api.addEmployee(formData);
        setMessage({ type: 'success', text: 'Employee added successfully' });
      }
      fetchEmployees();
      handleCloseDialog();
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to deactivate this employee?')) {
      await api.deactivateEmployee(id);
      fetchEmployees();
      setMessage({ type: 'success', text: 'Employee deactivated' });
    }
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingEmployee(null);
    setFormData({ name: '', email: '', phone: '', department: '', role: 'employee' });
  };

  const handleEdit = (emp) => {
    setEditingEmployee(emp);
    setFormData(emp);
    setOpenDialog(true);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Employees</Typography>
        {/* PERMISSION CHECK: Only Admins can see the Add button */}
        {isAdmin && (
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenDialog(true)}>Add Employee</Button>
        )}
      </Box>

      {message && <Alert severity={message.type} sx={{ mb: 2 }} onClose={() => setMessage(null)}>{message.text}</Alert>}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Status</TableCell>
              {/* PERMISSION CHECK: Only show Actions column header if Admin */}
              {isAdmin && <TableCell align="center">Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map((emp) => (
              <TableRow key={emp.id}>
                <TableCell>{count+=1}</TableCell>
                <TableCell>{emp.name}</TableCell>
                <TableCell>{emp.email}</TableCell>
                <TableCell>{emp.department || '-'}</TableCell>
                <TableCell><Chip label={emp.role} size="small" color={emp.role === 'admin' ? 'primary' : 'default'} /></TableCell>
                <TableCell><Chip label={emp.status} size="small" color={emp.status === 'active' ? 'success' : 'error'} /></TableCell>
                {/* PERMISSION CHECK: Only show Edit/Delete buttons if Admin */}
                {isAdmin && (
                  <TableCell align="center">
                    <IconButton size="small" onClick={() => handleEdit(emp)}><EditIcon fontSize="small" /></IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(emp.id)}><DeleteIcon fontSize="small" /></IconButton>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>


      {isAdmin && (
        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>{editingEmployee ? 'Edit Employee' : 'Add New Employee'}</DialogTitle>
          <DialogContent>
            <TextField label="Full Name" fullWidth margin="normal" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <TextField label="Email" type="email" fullWidth margin="normal" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            <TextField label="Phone" fullWidth margin="normal" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
            <TextField label="Department" fullWidth margin="normal" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} />
            {/* PERMISSION CHECK: Even in edit mode, only Admins can change roles */}
            <TextField select label="Role" fullWidth margin="normal" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
              <MenuItem value="employee">Employee</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </TextField>
            {!editingEmployee && <TextField label="Password" type="password" fullWidth margin="normal" defaultValue="password123" helperText="Default: password123" />}
            <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleSave}>{editingEmployee ? 'Update' : 'Save'}</Button>
          </DialogContent>
        </Dialog>
      )}
    </Box>
  );
}