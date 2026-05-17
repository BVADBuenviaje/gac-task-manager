import React, { useState, useEffect } from 'react';
import { Container, Box, Typography, TextField, Button, Paper, Card, CardContent, Chip, Grid, IconButton } from '@mui/material';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import UserSelect from '../components/UserSelect';
import api from '../api';

const AdminDashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [assignedUsers, setAssignedUsers] = useState([]);

    const fetchTasks = async () => {
        try {
            const response = await api.get('/tasks');
            const taskData = Array.isArray(response.data) ? response.data : (response.data.data || []);
            setTasks(taskData);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            const userIds = assignedUsers.map(user => user.id);
            await api.post('/tasks', {
                title,
                description,
                due_date: dueDate,
                user_ids: userIds
            });
            
            setTitle('');
            setDescription('');
            setDueDate('');
            setAssignedUsers([]);
            fetchTasks();
        } catch (error) {
            console.error(error);
            alert('Failed to create task.');
        }
    };

    const handleDeleteTask = async (taskId) => {
        if (window.confirm("Are you sure you want to permanently delete this task? This action cannot be undone.")) {
            try {
                await api.delete(`/tasks/${taskId}`);
                fetchTasks();
            } catch (error) {
                console.error(error);
                alert("Failed to delete the task.");
            }
        }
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
            <Container maxWidth="xl">
                <Box sx={{ mb: 6, borderBottom: '2px solid #e0e0e0', pb: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: 'secondary.main', letterSpacing: '-0.5px' }}>
                        ADMIN WORKLOAD <span style={{ color: '#f9a825' }}>MANAGER</span>
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: 4, alignItems: 'flex-start' }}>
                    <Box sx={{ flex: '0 0 400px', width: { xs: '100%', lg: '400px' } }}>
                        <Paper elevation={0} sx={{ p: 4, border: '1px solid #e0e0e0', borderRadius: 4, backgroundColor: '#ffffff' }}>
                            <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: 'secondary.main' }}>
                                CREATE NEW TASK
                            </Typography>
                            
                            <Box component="form" onSubmit={handleCreateTask} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                                <TextField
                                    fullWidth 
                                    label="Task Title" 
                                    variant="outlined" 
                                    required
                                    value={title} 
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                                
                                <TextField
                                    fullWidth 
                                    label="Description" 
                                    variant="outlined" 
                                    multiline 
                                    rows={4} 
                                    required
                                    value={description} 
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                                
                                <TextField
                                    fullWidth 
                                    type="date" 
                                    variant="outlined" 
                                    required
                                    label="Due Date"
                                    slotProps={{ inputLabel: { shrink: true } }}
                                    value={dueDate} 
                                    onChange={(e) => setDueDate(e.target.value)}
                                />
                                
                                <Box>
                                    <UserSelect value={assignedUsers} onChange={setAssignedUsers} />
                                </Box>
                                
                                <Button 
                                    fullWidth 
                                    variant="contained" 
                                    color="primary" 
                                    type="submit"
                                    sx={{ py: 1.8, fontSize: '1rem', fontWeight: 700, mt: 1, borderRadius: 2 }}
                                >
                                    Deploy Task
                                </Button>
                            </Box>
                        </Paper>
                    </Box>

                    <Box sx={{ flex: '1 1 auto', minWidth: 0, width: '100%' }}>
                        <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: 'secondary.main' }}>
                            ACTIVE TRACKING RADAR
                        </Typography>
                        
                        {tasks.length === 0 ? (
                            <Paper elevation={0} sx={{ p: 6, border: '1px dashed #c0c0c0', borderRadius: 4, textAlign: 'center', backgroundColor: 'transparent' }}>
                                <Typography color="textSecondary" sx={{ fontWeight: 500 }}>
                                    No active tracking metrics found. Deploy a task to initialize the matrix grid.
                                </Typography>
                            </Paper>
                        ) : (
                            <Grid container spacing={3}>
                                {tasks.map((task) => (
                                    <Grid item xs={12} md={6} xl={4} key={task.id}>
                                        <Card elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 4, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', backgroundColor: '#ffffff', position: 'relative' }}>
                                            <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                                                <Box display="flex" justifyContent="space-between" alignItems="start" mb={2} sx={{ pr: 4 }}>
                                                    <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.15rem', color: 'secondary.main', lineHeight: 1.3 }}>
                                                        {task.title}
                                                    </Typography>
                                                    <Chip 
                                                        label={task.status} 
                                                        color="primary" 
                                                        size="small" 
                                                        sx={{ fontWeight: 800, textTransform: 'uppercase', fontSize: '0.65rem', borderRadius: 1.5, ml: 1, flexShrink: 0 }} 
                                                    />
                                                </Box>

                                                <IconButton 
                                                    onClick={() => handleDeleteTask(task.id)}
                                                    sx={{ position: 'absolute', top: 16, right: 16, color: '#d32f2f', '&:hover': { backgroundColor: '#ffebee' } }}
                                                    size="small"
                                                >
                                                    <DeleteOutlinedIcon fontSize="small" />
                                                </IconButton>
                                                
                                                <Typography variant="body2" color="textSecondary" sx={{ mb: 3, lineHeight: 1.6, flexGrow: 1 }}>
                                                    {task.description}
                                                </Typography>
                                                
                                                <Box display="flex" flexDirection="column" gap={1.5}>
                                                    <Typography variant="caption" sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.75rem', letterSpacing: '0.5px' }}>
                                                        DEADLINE: {task.due_date}
                                                    </Typography>
                                                    
                                                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1 }}>
                                                        {task.users?.map((user) => (
                                                            <Chip 
                                                                key={user.id} 
                                                                label={user.name} 
                                                                size="small" 
                                                                variant="outlined" 
                                                                sx={{ 
                                                                    fontSize: '0.7rem', 
                                                                    fontWeight: 600, 
                                                                    color: 'secondary.main', 
                                                                    borderColor: '#d0d0d0',
                                                                    width: '100%',
                                                                    display: 'inline-flex',
                                                                    justifyContent: 'center',
                                                                    '& .MuiChip-label': {
                                                                        display: 'block',
                                                                        overflow: 'hidden',
                                                                        textOverflow: 'ellipsis',
                                                                        whiteSpace: 'nowrap',
                                                                        maxWidth: '100%'
                                                                    }
                                                                }} 
                                                            />
                                                        ))}
                                                    </Box>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                ))}
                            </Grid>
                        )}
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default AdminDashboard;