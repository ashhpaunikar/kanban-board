// import React, {useState} from "react";

// export default function Control({onAddTask}) {
//     const [title, setTitle] = useState("");

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         onAddTask(title);
//         setTitle("");
//     };

//     return (
//         <form onSubmit={handleSubmit} className="control">
//             <input 
//                 type="text"
//                 placeholder="Enter task title..."
//                 value={title}
//                 onChange={(e) => setTitle(e.target.value)}
//             />
//             <button type="submit">Add Task</button>
//         </form>
//     );
// };


//-------- change 1 ------------

// import React from "react";

// export default function Control({inputValue, onInputChange, onInputClick, onAddTask, onDelete, onMove}) {

//     return (
//         <div className="control-bar">
//             <input 
//                 type="text"
//                 placeholder="Enter task title..."
//                 value={inputValue}
//                 onChange={(e) => onInputChange(e.target.value)}
//                 onClick={onInputClick}
//             />
//             <button onClick={onAddTask}>Add Task</button>
//             <button onClick={() => onMove("back")} aria-label="move-back">Move Back</button>
//             <button onClick={() => onMove("forward")} aria-label="move-forward">Move Forward</button>
//             <button onClick={onDelete} aria-label="delete">Delete</button>

//         </div>
//     );
// };

//-------- change 2 -- 09 Sept 2025 ----------
//Class componenet implementation with theme setting

import React, { Component } from "react";

class Control extends Component {
    render(){
        const {inputValue, onInputChange, onInputClick, onAddTask, onDelete, onMove, canMoveBack, canMoveForward, onToggleTheme, theme} = this.props;
        return (
            <div className="controls">
                <input 
                    type="text"
                    placeholder="Enter task title...."
                    value={inputValue}
                    onClick={onInputClick}
                    onChange={(e) => onInputChange(e.target.value)}
                />
                <button 
                    onClick={onAddTask}
                >
                    Add Task
                </button>
                <button 
                    onClick={() => onMove("back")}
                    aria-label="Move-back"
                    disabled={!canMoveBack}
                >
                    ◀ Move Back
                </button>
                <button 
                    onClick={() => onMove("forward")}
                    aria-label="Move-forward"
                    disabled={!canMoveForward}
                >
                    Move Forward ▶
                </button>
                <button 
                    onClick={onDelete}
                >
                    Delete
                </button>
                <button 
                    onClick={onToggleTheme}
                    aria-label="Toggle-theme"
                    className="theme-toggle"
                >
                   {theme === "dark" ? "Light" : "Dark"} 
                </button>
            </div>
        );
    }
}

export default Control;