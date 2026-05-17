import React, { useEffect, useState, useRef } from 'react';
import { 
    Box, 
    TextField, 
    Button, 
    Popover, 
    MenuList,
    MenuItem, 
    Checkbox, 
    Typography, 
    Chip, 
    CircularProgress,
    IconButton
} from '@mui/material';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import api from '../api';

const UserSelect = ({ value, onChange }) => {
    const [allUsers, setAllUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUserIds, setSelectedUserIds] = useState([]);
    
    const inputRef = useRef(null);
    const [anchorEl, setAnchorEl] = useState(null);
    const openMenu = Boolean(anchorEl);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await api.get('/users');
                const users = Array.isArray(response.data) ? response.data : (response.data.data || []);
                const sortedUsers = [...users].sort((a, b) => a.name.localeCompare(b.name));
                setAllUsers(sortedUsers);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const handleClickOpen = () => {
        if (inputRef.current) {
            setAnchorEl(inputRef.current);
        }
    };

    const handleCloseMenu = () => {
        setAnchorEl(null);
        setSelectedUserIds([]);
    };

    const availableFilteredUsers = allUsers.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase());
        const isAlreadyAdded = value.some(selected => selected.id === user.id);
        return matchesSearch && !isAlreadyAdded;
    });

    const handleToggleCheckbox = (userId) => {
        setSelectedUserIds(prev => 
            prev.includes(userId) 
                ? prev.filter(id => id !== userId) 
                : [...prev, userId]
        );
    };

    const handleAddStagedUsers = () => {
        const usersToAdd = allUsers.filter(user => selectedUserIds.includes(user.id));
        if (usersToAdd.length > 0) {
            onChange([...value, ...usersToAdd]);
            handleCloseMenu();
            setSearchQuery('');
        }
    };

    const handleRemoveUser = (userIdToRemove) => {
        const updatedList = value.filter(user => user.id !== userIdToRemove);
        onChange(updatedList);
    };

    return (
        <Box sx={{ width: '100%' }}>
            {value.length > 0 && (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                    {value.map((user) => (
                        <Chip
                            key={user.id}
                            label={user.name}
                            onDelete={() => handleRemoveUser(user.id)}
                            color="secondary"
                            sx={{ 
                                fontWeight: 600,
                                width: 'calc(33.333% - 8px)',
                                display: 'inline-flex',
                                justifyContent: 'space-between',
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
            )}

            <TextField
                fullWidth
                variant="outlined"
                label="Assign Employees"
                placeholder="Type to search or click dropdown..."
                value={searchQuery}
                onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (!openMenu) handleClickOpen();
                }}
                slotProps={{
                    input: {
                        ref: inputRef,
                        endAdornment: (
                            <>
                                {loading ? <CircularProgress color="inherit" size={20} /> : null}
                                <IconButton onClick={handleClickOpen} edge="end">
                                    <ArrowDropDownIcon />
                                </IconButton>
                            </>
                        ),
                    },
                }}
            />

            <Popover
                anchorEl={anchorEl}
                open={openMenu}
                onClose={handleCloseMenu}
                disableAutoFocus={true}
                disableEnforceFocus={true}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                }}
                slotProps={{
                    paper: {
                        style: { 
                            maxHeight: 300, 
                            width: anchorEl ? anchorEl.clientWidth : 'auto', 
                            marginTop: '6px',
                            boxShadow: '0px 4px 20px rgba(0,0,0,0.08)',
                            border: '1px solid #e0e0e0',
                            borderRadius: '8px'
                        },
                    },
                }}
            >
                <Box sx={{ maxHeight: 240, overflowY: 'auto' }}>
                    <MenuList disablePadding>
                        {availableFilteredUsers.length === 0 ? (
                            <MenuItem disabled>
                                <Typography variant="body2" color="textSecondary">
                                    No remaining employees match criteria
                                </Typography>
                            </MenuItem>
                        ) : (
                            availableFilteredUsers.map((user) => (
                                <MenuItem 
                                    key={user.id} 
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleToggleCheckbox(user.id);
                                    }}
                                    sx={{ 
                                        display: 'flex', 
                                        justifyContent: 'space-between', 
                                        alignItems: 'center', 
                                        py: 1.2,
                                        px: 2
                                    }}
                                >
                                    <Typography variant="body2" sx={{ fontWeight: 500, color: 'secondary.main' }}>
                                        {user.name}
                                    </Typography>
                                    <Checkbox
                                        checked={selectedUserIds.includes(user.id)}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleToggleCheckbox(user.id);
                                        }}
                                        value={user.id}
                                        size="small"
                                        sx={{ p: 0 }}
                                    />
                                </MenuItem>
                            ))
                        )}
                    </MenuList>
                </Box>

                {availableFilteredUsers.length > 0 && (
                    <Box sx={{ p: 1.5, borderTop: '1px solid #e0e0e0', display: 'flex', justifyContent: 'flex-end', backgroundColor: '#fafafa' }}>
                        <Button 
                            variant="contained" 
                            size="small" 
                            color="primary"
                            disabled={selectedUserIds.length === 0}
                            onClick={handleAddStagedUsers}
                            sx={{ fontWeight: 700, textTransform: 'none', px: 3, borderRadius: 1.5 }}
                        >
                            Add Team Members
                        </Button>
                    </Box>
                )}
            </Popover>
        </Box>
    );
};

export default UserSelect;