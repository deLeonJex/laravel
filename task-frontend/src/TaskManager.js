import React, { useState, useEffect } from "react";
import axios from "axios";

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:8000/api/tasks";

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(API_URL, { title });
      setTasks([...tasks, response.data]);
      setTitle("");
    } catch (error) {
      alert("Error saving task. Check if Laravel is running!");
    } finally {
      setLoading(false);
    }
  };

  // Inline Styles for a Professional Look
  const styles = {
    container: {
      maxWidth: "500px",
      margin: "50px auto",
      padding: "30px",
      borderRadius: "12px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
      backgroundColor: "#fff",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    header: {
      textAlign: "center",
      color: "#2d3748",
      marginBottom: "20px",
    },
    form: {
      display: "flex",
      gap: "10px",
      marginBottom: "25px",
    },
    input: {
      flex: 1,
      padding: "12px",
      borderRadius: "6px",
      border: "1px solid #cbd5e0",
      fontSize: "16px",
      outline: "none",
    },
    button: {
      padding: "12px 20px",
      backgroundColor: "#4a90e2",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "600",
      transition: "background 0.2s",
    },
    list: {
      listStyle: "none",
      padding: 0,
    },
    listItem: {
      display: "flex",
      flexDirection: "column",
      padding: "15px",
      borderBottom: "1px solid #edf2f7",
      transition: "background 0.2s",
    },
    taskTitle: {
      fontSize: "17px",
      color: "#1a202c",
      fontWeight: "500",
    },
    taskMeta: {
      fontSize: "12px",
      color: "#a0aec0",
      marginTop: "4px",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Task Manager</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task..."
        />
        <button
          style={{
            ...styles.button,
            backgroundColor: loading ? "#a0aec0" : "#4a90e2",
          }}
          type="submit"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Task"}
        </button>
      </form>

      <ul style={styles.list}>
        {tasks.length === 0 ? (
          <p style={{ textAlign: "center", color: "#a0aec0" }}>
            No tasks yet. Add one above!
          </p>
        ) : (
          tasks.map((task) => (
            <li key={task.id} style={styles.listItem}>
              <span style={styles.taskTitle}>{task.title}</span>
              <span style={styles.taskMeta}>
                ID: {task.id} • {new Date(task.created_at).toLocaleDateString()}
              </span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default TaskManager;
