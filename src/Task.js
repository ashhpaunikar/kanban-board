// import React from "react";

// export default function Task({task, index, onMove, onDelete}) {
//     return(
//         <>
//             <div id={task.id.toString()} index={index}>
//                 <div
//                     className="task"
//                     data-testid={`task-${task.id}`}
//                 >
//                     <span>{task.title}</span>
//                     <div className="task-buttons">
//                         <button aria-label="move-back" onClick={() => {onMove(task.id, "backward")}}>Move Backward</button>
//                         <button aria-label="move-forward" onClick={() => {onMove(task.id, "forward")}}>Move forward</button>
//                         <button aria-label="delete" onClick={() => {onDelete(task.id)}}>Delete</button>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// }

//-------- change 1 ------------

// import React from "react";

// export default function Task({title, onSelect, isSelected}) {
//     return(
//         <div
//             className={`task ${isSelected ? "selected" : ""}`}
//             data-testid={title}
//             onClick={onSelect}
//         >
//             {title}
//         </div>
//     );
// }

//-------- change 2 -- 09 Sept 2025 ----------
//Class componenet implementation with theme setting

import React, {Component} from "react";

class Task extends Component {
    render() {
        const {title, onSelect, isSelected} = this.props;

        return (
            <div
                className={`task ${isSelected ? "selcted" : ""}`}
                data-testid={title}
                onClick={onSelect}
            >
                {title}
            </div>
        );
    }
}

export default Task;