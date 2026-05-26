import { useParams, Link } from 'react-router-dom';  // ← Ajouter Link

function TaskDetail() {
  const { id } = useParams();
  
  const savedTasks = localStorage.getItem("taskflow_data");
  const tasks = savedTasks ? JSON.parse(savedTasks) : [];
  
  const task = tasks.find(t => t.id === parseInt(id));
  
  if (!task) {
    return <h2>Tâche non trouvée</h2>;
  }
  
  return (
    <div style={{ padding: '20px' }}>
      <Link to="/" style={{ display: 'inline-block', marginBottom: '20px' }}>← Retour au tableau</Link>
      
      <h1>Détail de la tâche</h1>
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px', marginTop: '20px' }}>
        <h2>{task.titre}</h2>
        <p><strong>Description :</strong> {task.description}</p>
        <p><strong>Statut :</strong> {task.statut}</p>
        <p><strong>ID :</strong> {task.id}</p>
      </div>
    </div>
  );
}

export default TaskDetail;