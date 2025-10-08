// import logo from './logo.svg';
// import React, {useState} from "react";
// import Board from "./Board";
// import Control from "./Control";
// import './App.css';

// const initialCOlumns = ["To Do", "In Progress", "Testing", "Done"];

// function App() {
//   const [tasks, setTasks] = useState([]);
//   const [idCounter, setIdCounter] = useState(1);

//   const addtask = (title) => {
//     if(!title.trim()) return;

//     const newTask = {id: idCounter, title, status: "To Do"};
//     setTasks([...tasks, newTask]);
//     setIdCounter(idCounter + 1);
//   };

//   const deleteTask = (id) => {
//     setTasks(tasks.filter((t) => t.id !== id));
//   };

//   const moveTask = (id, direction) => {
//     setTasks((prev) => 
//       prev.map((task) => {
//         if(task.id === id){
//           const currentIndex = initialCOlumns.indexOf(task.status);
//           const newIndex = 
//             direction === 'forward'
//             ? Math.min(currentIndex+1, initialCOlumns.length - 1)
//             : Math.max(currentIndex -1, 0);
//           return {...task, status: initialCOlumns[newIndex]};
//         }
//         return task;
//       })  
//     )
//   };

//   return (
//     <>
//     <div className="App">
//       <h1>Kanban Board</h1>
//       {/* <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header> */}
//       <Control onAddTask={addtask}/>
//       <div className="board-container">
//         {initialCOlumns.map((col) => (
//           <Board 
//             key={col}
//             title={col}
//             tasks={tasks.filter((t) => t.status === col)}
//             onMove={moveTask}
//             onDelete={deleteTask}
//           />
//         ))}
//       </div>
//     </div>
//     </>
//   );
// }

// export default App;

//-------- change 1 ------------

import React, {useState} from "react";
import Board from "./Board";
import Control from "./Control";
import './App.css';

const initialData = [
  ['task 0','task 1','task 2','task 3'],   //To Do
  ['task 4','task 5','task 6'],            //In Progress
  ['task 7','task 8'],                     //Testing
  ['task 9'],                              //Done
];

const sections = ["To Do", "In Progress", "Testing", "Done"];

function App() {
  const [boards, setBoards] = useState(initialData);
  const [selected, setSelected] = useState({section: null, index: null});
  const [inputValue, setInputValue] = useState('');

  const handeAddTask = (title) => {
    if(!inputValue.trim()) return;
    const newBoards = [...boards];
    newBoards[0].push(inputValue);
    setBoards(newBoards);
    setInputValue("");
    setSelected({section: null, index: null});
  };

  const handleDeleteTask = () => {
    if(selected.section === null) return;
    const newBoards = boards.map((tasks, id) =>
      id === selected.section
      ? tasks.filter((a, idx) => idx !== selected.index)
      : tasks
    );
    setBoards(newBoards);
    setSelected({section: null, index: null});
    setInputValue("");
  };

  const handleMove = (direction) => {
    if(selected.section === null) return;
    const {section, index} = selected;
    //prevents invalid moves
    if(direction === "back" && section === 0){
      alert("Cannot move back from To Do");
      return;
    }
    if(direction === "forward" && section === 3){
      alert("Cannot move forward from Done");
      return;
    }

    const newBoards = [...boards];
    const [task] = newBoards[section].splice(index,1);

    if(direction === "forward" && section < 3){
      newBoards[section+1].push(task);
      setSelected({
        section: section+1,
        index: newBoards[section + 1].length - 1,
      });
    }
    if(direction === "back" && section > 0){
      newBoards[section - 1].push(task);
      setSelected({
        section: section - 1,
        index: newBoards[section - 1].length -1,
      });
    }
    setBoards(newBoards);
  };

  const handleSelectTask = (sectionIndex, taskIndex) => {
    console.log("Selected:", selected);
    const taskName = boards[sectionIndex][taskIndex];
    setSelected({section: sectionIndex, index: taskIndex});
    setInputValue(taskName);
  };

  const handleInputChange = (value) => {
    setInputValue(value);

    if(selected.section !== null){
      const newBoards = [...boards];
      newBoards[selected.section][selected.index] = value;
      setBoards(newBoards);
    }
  };
  const handleInputClick = () => {
    if (selected.section !== null) {
      setSelected({section: null, index: null});
      setInputValue("");    
    }   
  };

  return (
    <>
    <div className="App">
      <h1>Kanban Board</h1>
      <Control 
        inputValue={inputValue}
        onInputChange={handleInputChange}
        onInputClick={handleInputClick}
        onAddTask={handeAddTask}
        onDelete={handleDeleteTask}
        onMove={handleMove}
      />
      <div className="board-container">
        {boards.map((tasks, col) => (
          <Board 
            key={col}
            section={sections[col]}
            tasks={tasks}
            sectionIndex={col}
            selected={selected}
            setSelected={(sel) => handleSelectTask(sel.section, sel.index)}
          />
        ))}
      </div>
    </div>
    </>
  );
}

export default App;
