import { Link } from 'react-router-dom';

function TaskCard({ task }) {
  return (
    <Link to={`/task/${task.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '15px',
        margin: '5px',
        backgroundColor: '#f9f9f9',
        cursor: 'pointer',
        transition: 'transform 0.2s',
        ':hover': {
          transform: 'scale(1.02)'
        }
      }}>
        <h3>{task.titre}</h3>
        <p>{task.description}</p>
        <p><strong>Statut :</strong> {task.statut}</p>
      </div>
    </Link>
  );
}

export default TaskCard;