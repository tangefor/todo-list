

import React, { useState } from 'react';
import { TextField, Button, List, ListItem, ListItemText, IconButton,
    ListItemSecondaryAction, Paper } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const ToDoList = ({ tasks, addTask, removeTask, editTask }) => {
   
    const [newTask, setNewTask] = useState('');
   
    const [editId, setEditId] = useState(null);
    const [editName, setEditName] = useState('');

    const handleAdd = () => {
        addTask(newTask);
        setNewTask('');
    };

    const handleEditStart = (task) => {
        setEditId(task.id);
        setEditName(task.name);
    };

    const handleEditSave = (taskId) => {
        editTask(taskId, editName);
        setEditId(null);
        setEditName('');
    };

    return (
        <Paper elevation={3} sx={{ p: 2 }}>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <TextField
                    fullWidth
                    label="Add a new task"
                    variant="outlined"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                />
                <Button variant="contained" onClick={handleAdd}>Add</Button>
            </div>
            <List>
                {tasks.map(task => (
                    <ListItem key={task.id} divider>
                        {editId === task.id ? (
                            <>
                                <TextField
                                    fullWidth
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleEditSave(task.id)}
                                />
                                <Button onClick={() => handleEditSave(task.id)}>Save</Button>
                            </>
                        ) : (
                            <>
                                <ListItemText primary={task.name} />
                                <ListItemSecondaryAction>
                                    <IconButton edge="end" aria-label="edit" onClick={() => handleEditStart(task)}>
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton edge="end" aria-label="delete" onClick={() => removeTask(task.id)}>
                                        <DeleteIcon />
                                    </IconButton>
                                </ListItemSecondaryAction>
                            </>
                        )}
                    </ListItem>
                ))}
            </List>
        </Paper>
    );
};

export default ToDoList;