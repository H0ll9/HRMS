const API_BASE_URL = 'http://localhost/hrms/api';

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });
  
  const data = await response.json();
  
  if (!data.success) {
    throw new Error(data.message || 'Something went wrong');
  }
  
  return data;
};

export const api = {
  // Authentication
  login: (email, password) => 
    apiCall('/auth/login.php', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  // Dashboard
  getDashboardStats: () => 
    apiCall('/dashboard_api/dashboard_stats.php'),

  // Employees
  getEmployees: () => 
    apiCall('/em_api/get_employees.php'),
  
  addEmployee: (employeeData) => 
    apiCall('/em_api/add_employee.php', {
      method: 'POST',
      body: JSON.stringify(employeeData),
    }),
  
  updateEmployee: (id, employeeData) => 
    apiCall('/em_api/update_employee.php', {
      method: 'PUT',
      body: JSON.stringify({ id, ...employeeData }),
    }),
  
  deactivateEmployee: (id) => 
    apiCall('/em_api/delete_employee.php', {
      method: 'DELETE',
      body: JSON.stringify({ id }),
    }),

  // Leave Management
  getPendingLeaves: () => 
    apiCall('/leave_api/get_pending_leaves.php'),
  
  applyLeave: (leaveData) => 
    apiCall('/leave_api/apply_leave.php', {
      method: 'POST',
      body: JSON.stringify(leaveData),
    }),
  
  approveLeave: (applicationId) => 
    apiCall('/leave_api/approve_leave.php', {
      method: 'PUT',
      body: JSON.stringify({ application_id: applicationId }),
    }),
  
  rejectLeave: (applicationId, remarks = '') => 
    apiCall('/leave_api/reject_leave.php', {
      method: 'PUT',
      body: JSON.stringify({ application_id: applicationId, remarks }),
    }),
  
  getLeaveBalance: (empId) => 
    apiCall(`/leave_api/get_leave_balance.php?emp_id=${empId}`),
  
  getLeaveTypes: () => 
    apiCall('/leave_api/get_leave_types.php'),

  // Attendance 

  markAttendance: (empId) => 
    apiCall('/attendance_api/mark_attendance.php', {
      method: 'POST',
      body: JSON.stringify({ emp_id: empId }),
    }),
  
  getAttendanceReport: (date) => 
    apiCall(`/attendance_api/get_attendance_report.php?date=${date}`),

  updateLeaveBalance: (data) => fetch('http://localhost/hrms/api/leave_api/update_balance.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }, 
    body: JSON.stringify(data)
  }).then(r => r.json()),
  
  getLeaveBalances: (emp_id) => fetch(
  `http://localhost/hrms/api/leave_api/get_leave_balance.php${emp_id ? `?emp_id=${emp_id}` : ''}`,
  { headers: { 'Content-Type': 'application/json' } }
  ).then(r => r.json()),

  seedLeaveBalances: (emp_id) => fetch('http://localhost/hrms/api/leave_api/seed_balances.php', { method: 'POST', body: JSON.stringify({ emp_id }) }).then(r => r.json()),
};
