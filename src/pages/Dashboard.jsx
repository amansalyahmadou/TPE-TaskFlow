import { useState, useEffect } from 'react';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

const API_URL = 'http://localhost:5000/api/tasks';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setTasks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur:', err);
        setLoading(false);
      });
  }, []);

  const handleAddTask = (newTask) => {
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTask)
    })
      .then(res => res.json())
      .then(savedTask => {
        setTasks([...tasks, savedTask]);
      })
      .catch(err => console.error('Erreur ajout:', err));
  };

  if (loading) return <h2>⏳ Chargement des tâches...</h2>;

  return (
    <div>
      <h2>📋 Tableau des tâches</h2>
      <TaskForm onAddTask={handleAddTask} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
        {tasks.map((task) => (
          <TaskCard key={task._id} task={task} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;