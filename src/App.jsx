import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  function handle() {
   if (task !== "") {


      setList([...list, task]);
      setTask("");
    }
  }

  function Delete(index) {
    const newList = [...list];
    newList.splice(index, 1);
    setList(newList);
  }

  return (
    <div className="main">
      <h1 className="head">TODO APP</h1>

      <div>
        <input
          type="text"
          placeholder="Enter the task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handle}>Add Task</button>
      </div>

      <ul>
        {list.map((item, index) => (
          <li key={index}>
            {item}
            <button className="delete" onClick={() => Delete(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;





