


import React, { useState, useEffect } from 'react';
import { Container, Typography, Box } from '@mui/material';
import ToDoList from './ToDoList'; 
const App = () => {
   
    const [tasks, setTasks] = useState(() => {
       
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

   
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

   
    const addTask = (taskName) => {
        if (taskName.trim()) {
            setTasks([...tasks, { id: Date.now(), name: taskName, completed: false }]);
        }
    };

  
    const removeTask = (taskId) => {
        setTasks(tasks.filter(task => task.id !== taskId));
    };

   
    const editTask = (taskId, newName) => {
        setTasks(tasks.map(task => 
            task.id === taskId ? { ...task, name: newName } : task
        ));
    };

    return (
        <Container maxWidth="sm">
            <Box sx={{ my: 4 }}>
                <Typography variant="h3" component="h1" gutterBottom align="center">
                   My ToDo List 
                </Typography>
                <ToDoList 
                    tasks={tasks} 
                    addTask={addTask} 
                    removeTask={removeTask} 
                    editTask={editTask} 
                />
            </Box>
        </Container>
    );
};

export default App;