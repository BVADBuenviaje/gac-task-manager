import React, { useState, useEffect } from 'react';
import { Container, Grid, Box, Typography, Card, CardContent, Chip, Button, ButtonGroup, Paper } from '@mui/material';
import api from '../api';

const EmployeeDashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [user, setUser] = useState(null);

    const fetchUserDataAndTasks = async () => {
        try {
            const userResponse = await api.get('/user');
            const currentUser = userResponse.data;
            setUser(currentUser);

            const tasksResponse = await api.get(`/my-tasks/${currentUser.id}`);
            setTasks(tasksResponse.data);
        } catch (error) {
            console.error("Error fetching employee workspace data:", error);
        }
    };

    useEffect(() => {
        fetchUserDataAndTasks();
    }, []);

    const handleStatusUpdate = async (taskId, newStatus) => {
        try {
            await api.patch(`/tasks/${taskId}/status`, { status: newStatus });
            fetchUserDataAndTasks(); // Refresh the board immediately
        } catch (error) {
            console.error("Error updating task status:", error);
            alert('Failed to update status.');
        }
    };

    const getStatusColor = (status) => {
        if (status === 'completed') return 'success';
        if (status === 'in_progress') return 'warning';
        return 'primary';
    };

    return (
        <Box sx={{ 
            minHeight: '100vh', 
            backgroundColor: '#f8f9fa',
            backgroundImage: `radial-gradient(#d1d1d1 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            py: 6,
            px: 2
        }}>
            <Container maxWidth="lg">
                {/* Header Section */}
                <Box sx={{ mb: 6, borderBottom: '2px solid #e0e0e0', pb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: 'secondary.main', letterSpacing: '-0.5px' }}>
                        MY WORK <span style={{ color: '#f9a825' }}>BOARD</span>
                    </Typography>
                    {user && (
                        <Typography variant="h6" sx={{ fontWeight: 700, color: 'secondary.main' }}>
                            Welcome, <span style={{ color: '#f9a825' }}>{user.name}</span>
                        </Typography>
                    )}
                </Box>

                <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: 'secondary.main' }}>
                    ASSIGNED TASKS
                </Typography>
                
                <Grid container spacing={3}>
                    {tasks.length === 0 ? (
                        <Grid item xs={12}>
                            <Paper elevation={0} sx={{ p: 6, border: '1px dashed #c0c0c0', borderRadius: 4, textAlign: 'center', backgroundColor: 'transparent' }}>
                                <Typography color="textSecondary" sx={{ fontWeight: 500 }}>
                                    No direct assignments mapped to your deployment queue yet.
                                </Typography>
                            </Paper>
                        </Grid>
                    ) : (
                        tasks.map((task) => (
                            <Grid item xs={12} sm={6} md={4} key={task.id}>
                                <Card elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 4, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#ffffff' }}>
                                    <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                                        <Box display="flex" justifyContent="space-between" alignItems="start" mb={2} gap={1}>
                                            <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.1rem', color: 'secondary.main', lineHeight: 1.3 }}>
                                                {task.title}
                                            </Typography>
                                            <Chip 
                                                label={task.status.replace('_', ' ')} 
                                                color={getStatusColor(task.status)} 
                                                size="small" 
                                                sx={{ fontWeight: 800, textTransform: 'uppercase', fontSize: '0.65rem', borderRadius: 1.5 }} 
                                            />
                                        </Box>
                                        
                                        <Typography variant="body2" color="textSecondary" sx={{ mb: 3, lineHeight: 1.6, flexGrow: 1 }}>
                                            {task.description}
                                        </Typography>
                                        
                                        <Box sx={{ mt: 'auto' }}>
                                            <Typography variant="caption" display="block" sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.75rem', mb: 2 }}>
                                                DEADLINE: {task.due_date}
                                            </Typography>
                                            
                                            <Typography variant="caption" display="block" sx={{ mb: 1, fontWeight: 800, color: 'text.secondary', fontSize: '0.7rem', letterSpacing: '0.5px' }}>
                                                UPDATE MATRIX STATUS:
                                            </Typography>
                                            
                                            <ButtonGroup fullWidth size="small" variant="outlined" sx={{ borderRadius: 2 }}>
                                                <Button 
                                                    disabled={task.status === 'pending'}
                                                    onClick={() => handleStatusUpdate(task.id, 'pending')}
                                                    sx={{ fontWeight: 700, textTransform: 'none' }}
                                                >
                                                    Pending
                                                </Button>
                                                <Button 
                                                    disabled={task.status === 'in_progress'}
                                                    onClick={() => handleStatusUpdate(task.id, 'in_progress')}
                                                    sx={{ fontWeight: 700, textTransform: 'none' }}
                                                >
                                                    In Progress
                                                </Button>
                                                <Button 
                                                    disabled={task.status === 'completed'}
                                                    onClick={() => handleStatusUpdate(task.id, 'completed')}
                                                    sx={{ fontWeight: 700, textTransform: 'none' }}
                                                >
                                                    Completed
                                                </Button>
                                            </ButtonGroup>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))
                    )}
                </Grid>
            </Container>
        </Box>
    );
};

export default EmployeeDashboard;