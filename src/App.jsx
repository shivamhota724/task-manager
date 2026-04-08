import { useState, useEffect } from "react";

function App() {
  const [text, setText] = useState("");
  const [list, setList] = useState(() => {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
});
  const [filter, setFilter] = useState("all");

  const addItem = () => {
    setList([...list, { text: text, completed: false }]);
    setText("");
  };
  const toggleComplete = (index) => {
  const newList = [...list];
  newList[index].completed = !newList[index].completed;
  setList(newList);
};
  const deleteTask = (index) => {
  const newList = list.filter((_, i) => i !== index);
  setList(newList);
};
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(list));
}, [list]);

  return (
  <div style={{ 
    display: "flex", 
    justifyContent: "center", 
    marginTop: "50px" 
  }}>
    <div style={{ width: "400px", textAlign: "center" }}>
      <h1>Task Manager</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task"
        style={{ padding: "8px", width: "70%" }}
      />

      <button onClick={addItem} style={{ padding: "8px" }}>
        Add
      </button>

      <div style={{ marginTop: "10px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {list
          .filter((item) => {
            if (filter === "completed") return item.completed;
            if (filter === "pending") return !item.completed;
            return true;
          })
          .map((item, index) => (
            <li 
              key={index} 
              style={{ 
                display: "flex", 
                justifyContent: "space-between",
                padding: "10px",
                borderBottom: "1px solid #ccc"
              }}
            >
              <span onClick={() => toggleComplete(index)}>
                {item.text} {item.completed ? "✅" : ""}
              </span>

              <button onClick={() => deleteTask(index)}>❌</button>
            </li>
          ))}
      </ul>
    </div>
  </div>
);
}

export default App;