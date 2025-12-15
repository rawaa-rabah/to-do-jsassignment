// File: js/app.js
// Student: Rawaa Rabah (12325320)
// This file is intentionally incomplete.
// Your task is to implement the required behaviour using JavaScript and the Fetch API.


// configuration

const STUDENT_ID = "12325320";
const API_KEY = "nYs43u5f1oGK9";
const API_BASE = "https://portal.almasar101.com/assignment/api";


// dom element

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const statusDiv = document.getElementById("status");
const list = document.getElementById("task-list");


// Status helper (Recommended)

function setStatus(message, isError = false) {
  if (!statusDiv) return;
  statusDiv.textContent = message || "";
  statusDiv.style.color = isError ? "#d9363e" : "#666";
}


// Load task on page load (GET API)

document.addEventListener("DOMContentLoaded", async () => {
  setStatus("Loading tasks...");

  try {
    const url = `${API_BASE}/get.php?stdid=${encodeURIComponent(STUDENT_ID)}&key=${encodeURIComponent(API_KEY)}`;
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("Failed to load tasks");
    }

    const data = await res.json();

    if (data.success && data.tasks) {
      list.innerHTML = '';
      data.tasks.forEach(task => {
        appendTaskToList(task);
      });
      setStatus(`Loaded ${data.tasks.length} task(s)`);
    } else {
      setStatus("No tasks found");
    }

  } catch (err) {
    console.error(err);
    setStatus("Failed to load tasks: " + err.message, true);
  }
});


// Add a new task (POST API)

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();  // 
    const title = input.value.trim();
    if (!title) {
      setStatus("Please enter a task title", true);
      return;
    }

    setStatus("Adding task...");

    try {
      const url = `${API_BASE}/add.php?stdid=${encodeURIComponent(STUDENT_ID)}&key=${encodeURIComponent(API_KEY)}`;

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
      });

      if (!res.ok) {
        throw new Error("Failed to add task");
      }

      const data = await res.json();

      if (data.success) {
        appendTaskToList(data.task);
        input.value = "";
        input.focus(); 
        setStatus("Task added successfully!");
      } else {
        setStatus("Error adding task: " + (data.message || "Unknown error"), true);
      }

    } catch (err) {
      console.error(err);
      setStatus("Failed to add task: " + err.message, true);
    }
  });
}


// Render task items

function appendTaskToList(task) {
  const li = document.createElement("li");
  li.className = "task-item";
  li.dataset.id = task.id; //
  const span = document.createElement("span");
  span.className = "task-title"; //
  span.textContent = task.title;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "task-delete"; //
  deleteBtn.textContent = "Delete";

  
  

  deleteBtn.addEventListener("click", () => {
    deleteTask(task.id, li);
  });

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "task-actions";
  actionsDiv.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(actionsDiv);
  list.appendChild(li);
}


// Delete a task (GET API/ DELETE)

async function deleteTask(id, liElement) {
  if (!confirm("Delete this task?")) return;

  try {
    const url = `${API_BASE}/delete.php?stdid=${encodeURIComponent(STUDENT_ID)}&key=${encodeURIComponent(API_KEY)}&id=${encodeURIComponent(id)}`;
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("Failed to delete task");
    }

    const data = await res.json();

    if (data.success) {
      liElement.remove();
      setStatus("Task deleted successfully!");
    } else {
      setStatus("Error deleting task: " + (data.message || "Unknown error"), true);
    }

  } catch (err) {
    console.error(err);
    setStatus("Failed to delete task: " + err.message, true);
  }
}