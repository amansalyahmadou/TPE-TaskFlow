import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api/tasks';

function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then(res => res.json())
      .then(data => {
        setTask(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2>⏳ Chargement...</h2>;
  if (!task) return <h2>❌ Tâche non trouvée</h2>;

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/">← Retour au tableau</Link>
      <h1>📌 {task.titre}</h1>
      <p><strong>Description :</strong> {task.description}</p>
      <p><strong>Statut :</strong> {task.statut}</p>
      <p><strong>ID MongoDB :</strong> {task._id}</p>
      <p><strong>Créé le :</strong> {new Date(task.createdAt).toLocaleDateString()}</p>
    </div>
  );
}

export default TaskDetail;