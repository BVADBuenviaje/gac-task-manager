import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Box, Avatar, IconButton, Menu, MenuItem, Divider } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../api';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    if (location.pathname === '/login' || location.pathname === '/') {
        return null;
    }

    let user = null;
    try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            let parsedUser = JSON.parse(storedUser);
            // Catch nested user objects from the login response
            user = parsedUser.user ? parsedUser.user : parsedUser;
        }
    } catch (error) {
        console.error(error);
    }

    const userName = user?.name || 'Team Member';
    const userRole = user?.role || 'Staff';
    
    // Dynamically grab your Herd domain by removing '/api' from the base URL
    const backendUrl = api.defaults.baseURL ? api.defaults.baseURL.replace(/\/api\/?$/, '') : '';
    const avatarUrl = user?.avatar ? `${backendUrl}/storage/${user.avatar}` : '';

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleGoToProfile = () => {
        handleMenuClose();
        navigate('/profile');
    };

    const handleLogout = async () => {
        handleMenuClose();
        try {
            await api.post('/logout');
        } catch (error) {
            console.error(error);
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            navigate('/login');
        }
    };

    return (
        <AppBar position="sticky" elevation={0} sx={{ backgroundColor: '#ffffff', borderBottom: '3px solid #f9a825', zIndex: 1200 }}>
            <Toolbar sx={{ justifyContent: 'space-between' }}>
                <Typography 
                    variant="h6" 
                    onClick={() => navigate(userRole === 'admin' ? '/admin-dashboard' : '/employee-dashboard')}
                    sx={{ fontWeight: 900, letterSpacing: '1px', color: '#1a1a1a', cursor: 'pointer' }}
                >
                    GAC INFINITY <span style={{ color: '#f9a825' }}>HUB</span>
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a', textTransform: 'capitalize' }}>
                        {userName} ({userRole})
                    </Typography>
                    
                    <IconButton
                        onClick={handleMenuOpen}
                        size="small"
                        sx={{ ml: 1, p: 0.5, border: '2px solid transparent', '&:hover': { borderColor: '#f9a825' } }}
                    >
                        <Avatar src={avatarUrl} sx={{ width: 36, height: 36, border: '2px solid #f9a825' }} />
                    </IconButton>

                    <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleMenuClose}
                        onClick={handleMenuClose}
                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                        slotProps={{
                            paper: {
                                elevation: 0,
                                sx: {
                                    overflow: 'visible',
                                    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.15))',
                                    mt: 1.5,
                                    width: 180,
                                    '& .MuiMenuItem-root': {
                                        fontWeight: 600,
                                        fontSize: '0.9rem',
                                        py: 1.2
                                    }
                                },
                            }
                        }}
                    >
                        <MenuItem onClick={handleGoToProfile}>
                            Profile Settings
                        </MenuItem>
                        <Divider />
                        <MenuItem onClick={handleLogout} sx={{ color: '#d32f2f' }}>
                            Logout
                        </MenuItem>
                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;