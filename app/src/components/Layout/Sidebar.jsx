import React from 'react';
import { NavLink } from 'react-router-dom';
import { List, ListItem, ListItemIcon, ListItemText, ListItemButton } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import AssignmentIcon from '@mui/icons-material/Assignment';
import EventNoteIcon from '@mui/icons-material/EventNote';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const menuItems = [
  { path: '/', label: 'Dashboard', icon: <DashboardIcon /> },
  { path: '/employees', label: 'Employees', icon: <PeopleIcon /> },
  { path: '/leave-requests', label: 'Leave Requests', icon: <AssignmentIcon /> },
  { path: '/leave-balance', label: 'Leave Balance', icon: <EventNoteIcon /> },
  { path: '/attendance', label: 'Attendance', icon: <AccessTimeIcon /> },
  { path: '/profile', label: 'Profile', icon: <AccountCircleIcon /> },
];

export default function Sidebar() {
  return (
    <List>
      {menuItems.map((item) => (
        <ListItem key={item.path} disablePadding>
          <ListItemButton component={NavLink} to={item.path} sx={{ '&.active': { bgcolor: 'action.selected' } }}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}