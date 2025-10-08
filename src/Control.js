import React, {useState} from "react";

export default function Control({onAddTask}) {
    const [title, setTitle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddTask(title);
        setTitle("");
    };

    return (
        <form onSubmit={handleSubmit} className="control">
            <input 
                type="text"
                placeholder="Enter task title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <button type="submit">Add Task</button>
        </form>
    );
};