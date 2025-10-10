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

//-------- change 1 --08 Sept 2025 ----------

// import React, {useState} from "react";
// import Board from "./Board";
// import Control from "./Control";
// import './App.css';

// const initialData = [
//   ['task 0','task 1','task 2','task 3'],   //To Do
//   ['task 4','task 5','task 6'],            //In Progress
//   ['task 7','task 8'],                     //Testing
//   ['task 9'],                              //Done
// ];

// const sections = ["To Do", "In Progress", "Testing", "Done"];

// function App() {
//   const [boards, setBoards] = useState(initialData);
//   const [selected, setSelected] = useState({section: null, index: null});
//   const [inputValue, setInputValue] = useState('');

//   const handeAddTask = (title) => {
//     if(!inputValue.trim()) return;
//     const newBoards = [...boards];
//     newBoards[0].push(inputValue);
//     setBoards(newBoards);
//     setInputValue("");
//     setSelected({section: null, index: null});
//   };

//   const handleDeleteTask = () => {
//     if(selected.section === null) return;
//     const newBoards = boards.map((tasks, id) =>
//       id === selected.section
//       ? tasks.filter((a, idx) => idx !== selected.index)
//       : tasks
//     );
//     setBoards(newBoards);
//     setSelected({section: null, index: null});
//     setInputValue("");
//   };

//   const handleMove = (direction) => {
//     if(selected.section === null) return;
//     const {section, index} = selected;
//     //prevents invalid moves
//     if(direction === "back" && section === 0){
//       alert("Cannot move back from To Do");
//       return;
//     }
//     if(direction === "forward" && section === 3){
//       alert("Cannot move forward from Done");
//       return;
//     }

//     const newBoards = [...boards];
//     const [task] = newBoards[section].splice(index,1);

//     if(direction === "forward" && section < 3){
//       newBoards[section+1].push(task);
//       setSelected({
//         section: section+1,
//         index: newBoards[section + 1].length - 1,
//       });
//     }
//     if(direction === "back" && section > 0){
//       newBoards[section - 1].push(task);
//       setSelected({
//         section: section - 1,
//         index: newBoards[section - 1].length -1,
//       });
//     }
//     setBoards(newBoards);
//   };

//   const handleSelectTask = (sectionIndex, taskIndex) => {
//     console.log("Selected:", selected);
//     const taskName = boards[sectionIndex][taskIndex];
//     setSelected({section: sectionIndex, index: taskIndex});
//     setInputValue(taskName);
//   };

//   const handleInputChange = (value) => {
//     setInputValue(value);

//     if(selected.section !== null){
//       const newBoards = [...boards];
//       newBoards[selected.section][selected.index] = value;
//       setBoards(newBoards);
//     }
//   };
//   const handleInputClick = () => {
//     if (selected.section !== null) {
//       setSelected({section: null, index: null});
//       setInputValue("");    
//     }   
//   };

//   return (
//     <>
//     <div className="App">
//       <h1>Kanban Board</h1>
//       <Control 
//         inputValue={inputValue}
//         onInputChange={handleInputChange}
//         onInputClick={handleInputClick}
//         onAddTask={handeAddTask}
//         onDelete={handleDeleteTask}
//         onMove={handleMove}
//       />
//       <div className="board-container">
//         {boards.map((tasks, col) => (
//           <Board 
//             key={col}
//             section={sections[col]}
//             tasks={tasks}
//             sectionIndex={col}
//             selected={selected}
//             setSelected={(sel) => handleSelectTask(sel.section, sel.index)}
//           />
//         ))}
//       </div>
//     </div>
//     </>
//   );
// }

// export default App;


//-------- change 2 -- 09 Sept 2025 ----------
//Class componenet implementation with theme setting

import React, { Component } from "react";
import Board from "./Board";
import Control from "./Control";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    const savedTheme = localStorage.getItem("theme");
    const preferDark = window.matchMedia("(prefer-color-scheme: dark)").matches;
    this.state = {
      theme: savedTheme || (preferDark ? "dark" : "light"),
      boards: [
        ["task 0","task 1","task 2","task 3"],
        ["task 4","task 5","task 6"],
        ["task 7","task 8"],
        ["task 9"],
      ],
      selected: {section: null, index: null},
      inputValue: "",
    };
  }

  componentDidMount(){
    document.body.setAttribute("data-theme", this.state.theme);
  }

  componentDidUpdate(_, prevState) {
    if(prevState.theme !== this.state.theme){
      document.body.setAttribute("data-theme", this.state.theme);
      localStorage.setItem("theme", this.state.theme);
    }
  }

  toggleTheme = () => {
    this.setState((prev) => ({
      theme: prev.theme === "light" ? "dark" : "light",
    }));
  };

  handleSelectTask = (sectionIndex, taskIndex) => {
    const selectedTask = this.state.boards[sectionIndex][taskIndex];
    this.setState({
      selected: {section: sectionIndex, index: taskIndex},
      inputValue: selectedTask,
    });
  };

  handleInputChange = (value) => {
    const {selected, boards} = this.state;
    this.setState({inputValue:value});

    if(selected.section !== null){
      const newBoards = [...boards];
      newBoards[selected.section][selected.index] = value;
      this.setState({boards: newBoards});
    }
  };

  handleInputClick = () => {
    this.setState({
      selected: {section: null, index: null},
      inputValue: "",
    })
  };

  handleAddTask = () => {
    const {inputValue, boards} = this.state;
    if(!inputValue.trim()) return;

    const newBoards = [...boards];
    newBoards[0].push(inputValue);
    this.setState({
      boards: newBoards,
      inputValue: "",
    });
  };

  handleDelete = () => {
    const {selected, boards} = this.state;
    if(selected.section === null) return;

    const newBoards = [...boards];
    newBoards[selected.section].splice(selected.index, 1);
    this.setState({
      boards: newBoards,
      selected: {section: null, index: null},
      inputValue: "",
    });
  };

  handleMove = (direction) => {
    const{selected, boards} = this.state;
    if(selected.section === null) return;

    const {section, index} = selected;

    if(direction === "back" && section === 0){
      alert("Cannot move back from TO DO....");
      return;
    }
    if(direction === "forward"  && section === 3){
      alert("Cannot move forward from Done....");
      return;
    }

    const newBoards = [...boards];
    const [task] = newBoards[section].splice(index, 1);

    let newSection = section;
    if(direction === 'back') newSection = section -1;
    if(direction === 'forward') newSection = section +1;

    newBoards[newSection].push(task);

    this.setState({
      boards: newBoards,
      selected: {
        section: newSection,
        index: newBoards[newSection].length - 1,
      },
    });
  };

  render() {
    const {boards, selected, inputValue, theme} = this.state;
    const canMoveBack = selected.section !== null && selected.section > 0;
    const canMoveForward = selected.section !== null && selected.section < 3;

    return(
      <div className={`app ${theme}`}>
        <h1>Kanban Board</h1>
        <Control 
          inputValue={inputValue}
          onInputClick={this.handleInputClick}
          onInputChange={this.handleInputChange}
          onAddTask={this.handleAddTask}
          onDelete={this.handleDelete}
          onMove={this.handleMove}
          canMoveBack={canMoveBack}
          canMoveForward={canMoveForward}
          onToggleTheme={this.toggleTheme}
          theme={theme}
        />
        <div className="board-container">
        {["To Do", "In Progress", "Testing", "Done"].map((title, i) => (
          <Board 
            key={title}
            title={title}
            tasks={boards[i]}
            selected={selected}
            onSelect={this.handleSelectTask}
            sectionIndex={i}
          />
        ))}
        </div>
      </div>
    );
  }
}

export default App;
