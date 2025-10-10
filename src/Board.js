// import React from "react";
// import Task from "./Task";

// export default function Board({title, tasks, onMove, onDelete}) {
//     return(
//         <>
//             <div 
//                 id={title}
//                 className="board"
//                 data-testid={`board-${title.replace(/\s+/g, "").toLowerCase()}`}
//             >
//                 <h2>{title}</h2>
//                 <div>
//                     {/* {tasks.length === 0
//                         ? ( 
//                             <p className="empty">No Task</p>
//                         ) : (
//                             tasks.map((task, index) => (
//                                 <Task 
//                                     key={task.id}
//                                     task={task}
//                                     index={index}
//                                     onMove={onMove}
//                                     onDelete={onDelete}
//                                 />
//                             ))
//                         )
//                     } */}
                   
                       
//                             {tasks.map((task, index) => (
//                                 <Task 
//                                     key={task.id}
//                                     task={task}
//                                     index={index}
//                                     onMove={onMove}
//                                     onDelete={onDelete}
//                                 />
//                             ))}
//                 </div>
//             </div>
//         </>
//     );
// };


//-------- change 1 ------------

// import React from "react";
// import Task from "./Task";

// export default function Board({section, title, tasks, sectionIndex, selected, setSelected}) {
//     const boardId = ["todo","inprogress", "testing", "done"][sectionIndex];

//     return(
//         <>
//             <div 
//                 className="board"
//                 data-testid={`board-${boardId}`}
//             >
//                 <h2>{title}</h2>
//                 <div>
//                     {tasks.length === 0
//                         ? ( 
//                             <p className="empty">No Task</p>
//                         ) : (
//                             tasks.map((task, index) => (
//                                 <Task 
//                                     key={index}
//                                     title={task}
//                                     isSelected={
//                                         selected.section === sectionIndex && selected.index ===  index
//                                     }
//                                     onSelect={() => setSelected({section: sectionIndex, index})}
//                                 />
//                             ))
//                         )
//                     }
//                 </div>
//             </div>
//         </>
//     );
// };

//-------- change 2 -- 09 Sept 2025 ----------
//Class componenet implementation with theme setting

import React, {Component} from "react";
import Task from "./Task";

class Board extends Component {
    render() {
        const {title, tasks, sectionIndex, selected, onSelect} = this.props;
        const boardId = ["todo", "inprogress", "testing", "done"][sectionIndex];

        return (
            <div className="board" data-testid={`board-${boardId}`}>
                <h2>{title}</h2>
                <div>
                    {tasks.length === 0 ? (
                        <p className="empty">No task</p>
                    ): (
                        tasks.map((task,index) => (
                            <Task 
                                key={index}
                                title={task}
                                onSelect={() => onSelect(sectionIndex, index)}
                                isSelected={selected.section === sectionIndex && selected.index === index}
                            />
                        ))
                    )}
                </div>
            </div>
        );
    }
}

export default Board;