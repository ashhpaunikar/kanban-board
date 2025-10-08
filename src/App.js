import logo from './logo.svg';
import React, {useState} from "react";
import Board from "./Board";
import Control from "./Control";
import './App.css';

const initialCOlumns = ["To Do", "In Progress", "Testing", "Done"];

function App() {
  const [tasks, setTasks] = useState([]);
  const [idCounter, setIdCounter] = useState(1);

  const addtask = (title) => {
    if(!title.trim()) return;

    const newTask = {id: idCounter, title, status: "To Do"};
    setTasks([...tasks, newTask]);
    setIdCounter(idCounter + 1);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const moveTask = (id, direction) => {
    setTasks((prev) => 
      prev.map((task) => {
        if(task.id === id){
          const currentIndex = initialCOlumns.indexOf(task.status);
          const newIndex = 
            direction === 'forward'
            ? Math.min(currentIndex+1, initialCOlumns.length - 1)
            : Math.max(currentIndex -1, 0);
          return {...task, status: initialCOlumns[newIndex]};
        }
        return task;
      })  
    )
  };

  return (
    <>
    <div className="App">
      <h1>Kanban Board</h1>
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
      <Control onAddTask={addtask}/>
      <div className="board-container">
        {initialCOlumns.map((col) => (
          <Board 
            key={col}
            title={col}
            tasks={tasks.filter((t) => t.status === col)}
            onMove={moveTask}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </div>
    </>
  );
}

export default App;
