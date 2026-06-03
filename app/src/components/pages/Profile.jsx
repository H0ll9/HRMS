import React from 'react';
import { Card, CardContent, Typography, Avatar, Box, Divider, Chip } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>My Profile</Typography>
      
      <Card sx={{ maxWidth: 600 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main', fontSize: 32 }}>
              {user.name?.[0]?.toUpperCase()}
            </Avatar>
            <Box sx={{ ml: 3 }}>
              <Typography variant="h5">{user.name}</Typography>
              <Chip label={user.role} size="small" color={user.role === 'admin' ? 'primary' : 'default'} />
            </Box>
          </Box>
          
          <Divider sx={{ my: 2 }} />
          
          <Typography variant="body1"><strong>Email:</strong> {user.email}</Typography>
          <Typography variant="body1" sx={{ mt: 1 }}><strong>Phone:</strong> {user.phone || 'Not provided'}</Typography>
          <Typography variant="body1" sx={{ mt: 1 }}><strong>Department:</strong> {user.department || 'Not assigned'}</Typography>
          <Typography variant="body1" sx={{ mt: 1 }}><strong>Employee ID:</strong> {user.id}</Typography>
          <Typography variant="body1" sx={{ mt: 1 }}><strong>Joined:</strong> {new Date(user.created_at).toLocaleDateString()}</Typography>
        </CardContent>
      </Card>
    </Box>
  );
}