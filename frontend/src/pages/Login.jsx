import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Paper } from '@mui/material';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/login', { email, password });
            
            const token = response.data.token;
            const user = response.data.user;
            const role = user.role;

            localStorage.setItem('token', token);
            localStorage.setItem('role', role);

            if (role === 'admin') {
                navigate('/admin-dashboard');
            } else {
                navigate('/employee-dashboard');
            }
        } catch (error) {
            console.error(error);
            alert('Login failed. Check your credentials.');
        }
    };

    return (
        <Box sx={{ 
            minHeight: '100vh', 
            display: 'flex', 
            alignItems: 'center',
            backgroundColor: '#f8f9fa',
            backgroundImage: `radial-gradient(#d1d1d1 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
        }}>
            <Container maxWidth="xs">
                <Paper elevation={0} sx={{ p: 4, border: '1px solid #e0e0e0', borderRadius: 4 }}>
                    <Box display="flex" justifyContent="center" mb={2}>
                        <Typography variant="h5" sx={{ fontWeight: 800 }}>
                            INFINITY<span style={{ color: '#f9a825' }}>HUB</span>
                        </Typography>
                    </Box>
                    
                    <Typography variant="body2" color="textSecondary" align="center" sx={{ mb: 3 }}>
                        Welcome back! Please login to your account.
                    </Typography>

                    <form onSubmit={handleLogin}>
                        <TextField
                            fullWidth 
                            label="Email Address" 
                            margin="normal" 
                            variant="outlined"
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <TextField
                            fullWidth 
                            label="Password" 
                             type="password" 
                            margin="normal" 
                            variant="outlined"
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <Button 
                            fullWidth 
                            variant="contained" 
                            color="primary" 
                            type="submit" 
                            sx={{ mt: 3, py: 1.5, fontSize: '1rem' }}
                        >
                            Login to Dashboard
                        </Button>
                    </form>
                </Paper>
            </Container>
        </Box>
    );
};

export default Login;