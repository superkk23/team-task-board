/**
 * App Component
 * Root component with TaskProvider
 */

import { TaskProvider } from './context/TaskContext';
import Board from './components/Board';
import './styles/App.css';

function App() {
  return (
    <TaskProvider>
      <div className="app">
        <Board />
      </div>
    </TaskProvider>
  );
}

export default App;
