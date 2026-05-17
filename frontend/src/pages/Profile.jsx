import React, { useState, useEffect } from 'react';
import { Container, Box, Typography, TextField, Button, Paper, Avatar } from '@mui/material';
import api from '../api';

const Profile = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [joinedAt, setJoinedAt] = useState('');
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState('');

    const loadUserData = async () => {
        try {
            // Fetch the guaranteed fresh user data from the backend
            const response = await api.get('/user');
            const userData = response.data;

            // Sync the local storage so the Navbar also updates
            localStorage.setItem('user', JSON.stringify(userData));

            setName(userData.name || '');
            
            if (userData.created_at) {
                const date = new Date(userData.created_at);
                setJoinedAt(date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }));
            } else {
                setJoinedAt('Date not available');
            }

            if (userData.avatar) {
                // Dynamically grab your Herd domain
                const backendUrl = api.defaults.baseURL ? api.defaults.baseURL.replace(/\/api\/?$/, '') : '';
                setAvatarPreview(`${backendUrl}/storage/${userData.avatar}`);
            } else {
                setAvatarPreview('');
            }
        } catch (error) {
            console.error('Failed to fetch user data:', error);
        }
    };

    useEffect(() => {
        loadUserData();
    }, []);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatarFile(file);
            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setPassword('');
        setAvatarFile(null);
        loadUserData(); // Reset fields back to backend state
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('name', name);
        if (password) {
            formData.append('password', password);
        }
        if (avatarFile) {
            formData.append('avatar', avatarFile);
        }

        try {
            const response = await api.post('/profile', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            
            localStorage.setItem('user', JSON.stringify(response.data.user));
            alert('Profile updated successfully!');
            setPassword('');
            setIsEditing(false);
            window.location.reload();
        } catch (error) {
            console.error(error);
            alert('Failed to update profile.');
        }
    };

    return (
        <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fa', py: 6, px: 2 }}>
            <Container maxWidth="sm">
                <Paper elevation={0} sx={{ p: 4, border: '1px solid #e0e0e0', borderRadius: 4, backgroundColor: '#ffffff', textAlign: 'center' }}>
                    <Typography variant="h5" sx={{ fontWeight: 800, mb: 4, color: 'secondary.main' }}>
                        MY PROFILE
                    </Typography>
                    
                    <Box component="form" onSubmit={handleUpdateProfile} sx={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center' }}>
                        
                        <Avatar 
                            src={avatarPreview} 
                            sx={{ width: 120, height: 120, mb: 2, border: '3px solid #f9a825' }}
                        />
                        
                        {isEditing && (
                            <Button variant="outlined" component="label" sx={{ fontWeight: 700 }}>
                                Upload New Avatar
                                <input type="file" hidden accept="image/*" onChange={handleFileChange} />
                            </Button>
                        )}

                        <TextField
                            fullWidth 
                            label="Full Name" 
                            variant="outlined" 
                            required
                            value={name} 
                            onChange={(e) => setName(e.target.value)}
                            slotProps={{ inputLabel: { shrink: true }, input: { readOnly: !isEditing } }}
                            sx={{ backgroundColor: isEditing ? '#ffffff' : '#f5f5f5' }}
                        />
                        
                        <TextField
                            fullWidth 
                            label="Joined At" 
                            variant="outlined" 
                            value={joinedAt} 
                            slotProps={{ inputLabel: { shrink: true }, input: { readOnly: true } }}
                            sx={{ backgroundColor: '#f5f5f5' }}
                        />
                        
                        {isEditing && (
                            <TextField
                                fullWidth 
                                label="New Password" 
                                variant="outlined" 
                                type="password"
                                placeholder="Leave blank to keep current password"
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)}
                                slotProps={{ inputLabel: { shrink: true } }}
                            />
                        )}
                        
                        {!isEditing ? (
                            <Button 
                                fullWidth 
                                variant="contained" 
                                color="primary" 
                                onClick={(e) => {
                                    e.preventDefault();
                                    setIsEditing(true);
                                }}
                                sx={{ py: 1.5, fontSize: '1rem', fontWeight: 700, mt: 2, borderRadius: 2 }}
                            >
                                Edit Profile
                            </Button>
                        ) : (
                            <Box sx={{ display: 'flex', gap: 2, width: '100%', mt: 2 }}>
                                <Button 
                                    fullWidth 
                                    variant="outlined" 
                                    color="inherit" 
                                    onClick={handleCancel}
                                    sx={{ py: 1.5, fontSize: '1rem', fontWeight: 700, borderRadius: 2 }}
                                >
                                    Cancel
                                </Button>
                                <Button 
                                    fullWidth 
                                    variant="contained" 
                                    color="primary" 
                                    type="submit"
                                    sx={{ py: 1.5, fontSize: '1rem', fontWeight: 700, borderRadius: 2 }}
                                >
                                    Save Changes
                                </Button>
                            </Box>
                        )}
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

export default Profile;