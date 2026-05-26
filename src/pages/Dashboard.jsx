import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import useLocalStorage from '../hooks/useLocalStorage';

const initialTasks = [
  { id: 1, titre: "Conception de l'ontologie", description: "Rédiger les axiomes de base du domaine.", statut: "A faire" },
  { id: 2, titre: "Maquettage interface", description: "Créer les wireframes Figma.", statut: "En cours" },
  { id: 3, titre: "Tests utilisateur", description: "Effectuer 5 entretiens.", statut: "Termine" },
];

function Dashboard() {
  // ✅ Plus besoin de useState + useEffect séparés !
  const [tasks, setTasks] = useLocalStorage("taskflow_data", initialTasks);

  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  return (
    <div>
      <h2>Tableau des tâches</h2>
      
      <TaskForm onAddTask={handleAddTask} />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;