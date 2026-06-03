import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, Table, TableHead, TableRow, TableCell, TableBody,
  Paper, TableContainer, Alert, Chip, Dialog, DialogTitle, DialogContent,
  TextField, MenuItem, IconButton, LinearProgress, Tooltip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';

export default function LeaveBalances() {
  const { user } = useAuth();
  const [balances, setBalances] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedEmp, setSelectedEmp] = useState(user.role === 'admin' ? '' : user.id);
  const [message, setMessage] = useState(null);
  const [editDialog, setEditDialog] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    fetchBalances();
    if (user.role === 'admin') fetchEmployees();
  }, [selectedEmp]);

  const fetchBalances = async () => {
  const data = await api.getLeaveBalances(selectedEmp || null);
  setBalances(data.data ?? []);  // ← fallback to empty array
  };

  const fetchEmployees = async () => {
  const data = await api.getEmployees();
  setEmployees(data.data ?? []);  // ← fallback to empty array
  };

  const handleSeedBalances = async () => {
    await api.seedLeaveBalances(selectedEmp || null);
    setMessage({ type: 'success', text: 'Leave balances initialized successfully' });
    fetchBalances();
  };

  const handleEdit = (balance) => {
    setEditData({ ...balance });
    setEditDialog(true);
  };

  const handleSaveEdit = async () => {
  try {
    const result = await api.updateLeaveBalance(editData);
    if (result.success) {
      setMessage({ type: 'success', text: 'Balance updated successfully' });
      setEditDialog(false);
      fetchBalances();
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  } catch (err) {
    setMessage({ type: 'error', text: err.message });
  }
};

  // Group balances by employee name for admin view
  const grouped = balances.reduce((acc, b) => {
    const key = b.employee_name;
    if (!acc[key]) acc[key] = [];
    acc[key].push(b);
    return acc;
  }, {});

  const getUsageColor = (used, total) => {
    if (total === 0) return 'error';
    const pct = (used / total) * 100;
    if (pct >= 90) return 'error';
    if (pct >= 60) return 'warning';
    return 'success';
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4">Leave Balances</Typography>
        {user.role === 'admin' && (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button variant="outlined" startIcon={<RefreshIcon />} onClick={handleSeedBalances}>
              Initialize / Refresh Balances
            </Button>
          </Box>
        )}
      </Box>

      {message && (
        <Alert severity={message.type} sx={{ mb: 2 }} onClose={() => setMessage(null)}>
          {message.text}
        </Alert>
      )}

      {/* Admin: filter by employee */}
      {user.role === 'admin' && (
        <TextField
          select label="Filter by Employee" size="small"
          value={selectedEmp} onChange={(e) => setSelectedEmp(e.target.value)}
          sx={{ mb: 3, minWidth: 220 }}
        >
          <MenuItem value="">All Employees</MenuItem>
          {employees.map((e) => (
            <MenuItem key={e.id} value={e.id}>{e.name}</MenuItem>
          ))}
        </TextField>
      )}

      {/* Employee view — own balances as cards */}
      {user.role !== 'admin' && (
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {balances.map((b) => (
            <Paper key={b.id} sx={{ p: 3, minWidth: 200, flex: '1 1 180px' }}>
              <Typography variant="subtitle2" color="text.secondary">{b.leave_type_name}</Typography>
              <Typography variant="h4" sx={{ my: 1, fontWeight: 700 }}>{b.remaining_days}</Typography>
              <Typography variant="caption" color="text.secondary">days remaining</Typography>
              <LinearProgress
                variant="determinate"
                value={b.total_days > 0 ? ((b.used_days / b.total_days) * 100) : 0}
                color={getUsageColor(b.used_days, b.total_days)}
                sx={{ mt: 1, borderRadius: 1 }}
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
                <Typography variant="caption">Used: {b.used_days}</Typography>
                <Typography variant="caption">Total: {b.total_days}</Typography>
              </Box>
            </Paper>
          ))}
          {balances.length === 0 && (
            <Typography color="text.secondary">No leave balances found. Contact HR.</Typography>
          )}
        </Box>
      )}

      {/* Admin view — table grouped by employee */}
      {user.role === 'admin' && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Employee</TableCell>
                <TableCell>Leave Type</TableCell>
                <TableCell>Total Days</TableCell>
                <TableCell>Used Days</TableCell>
                <TableCell>Remaining</TableCell>
                <TableCell>Usage</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.entries(grouped).map(([empName, empBalances]) =>
                empBalances.map((b, i) => (
                  <TableRow key={b.id}>
                    {i === 0 && (
                      <TableCell rowSpan={empBalances.length} sx={{ fontWeight: 600, verticalAlign: 'top', pt: 2 }}>
                        {empName}
                      </TableCell>
                    )}
                    <TableCell>{b.leave_type}</TableCell>
                    <TableCell>{b.total_days}</TableCell>
                    <TableCell>{b.used_days}</TableCell>
                    <TableCell>
                      <Chip
                        label={b.remaining_days}
                        size="small"
                        color={getUsageColor(b.used_days, b.total_days)}
                      />
                    </TableCell>
                    <TableCell sx={{ minWidth: 120 }}>
                      <Tooltip title={`${b.total_days > 0 ? Math.round((b.used_days / b.total_days) * 100) : 0}% used`}>
                        <LinearProgress
                          variant="determinate"
                          value={b.total_days > 0 ? ((b.used_days / b.total_days) * 100) : 0}
                          color={getUsageColor(b.used_days, b.total_days)}
                          sx={{ borderRadius: 1 }}
                        />
                      </Tooltip>
                    </TableCell>
                    <TableCell align="center">
                      <IconButton size="small" onClick={() => handleEdit(b)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
              {balances.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                    No balances found. Click "Initialize / Refresh Balances" to seed them.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Edit Dialog — admin only */}
      <Dialog open={editDialog} onClose={() => setEditDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Edit Leave Balance</DialogTitle>
        <DialogContent>
          {editData && (
            <>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {editData.employee_name} — {editData.leave_type_name}
              </Typography>
              <TextField
                label="Total Days" type="number" fullWidth margin="normal"
                value={editData.total_days}
                onChange={(e) => setEditData({ ...editData, total_days: parseInt(e.target.value) || 0 })}
              />
              <TextField
                label="Used Days" type="number" fullWidth margin="normal"
                value={editData.used_days}
                onChange={(e) => setEditData({ ...editData, used_days: parseInt(e.target.value) || 0 })}
              />
              <Typography variant="body2" sx={{ mt: 1 }} color={editData.total_days - editData.used_days < 0 ? 'error' : 'text.secondary'}>
                Remaining: {editData.total_days - editData.used_days} days
              </Typography>
              <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleSaveEdit}
                disabled={editData.total_days - editData.used_days < 0}>
                Save Changes
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}