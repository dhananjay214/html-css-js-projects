// Load tasks on page load
window.onload = loadTasks;

function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  const taskObj = { text: task, completed: false };
  saveTask(taskObj);
  renderTask(taskObj);

  input.value = ""; // clear input
}

function renderTask(taskObj) {
  const li = document.createElement("li");
  li.textContent = taskObj.text;

  if (taskObj.completed) {
    li.classList.add("completed");
  }

  // Toggle completion
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateTask(taskObj.text, li.classList.contains("completed"));
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("delete");
  deleteBtn.onclick = () => {
    li.remove();
    deleteTask(taskObj.text);
  };

  li.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(li);
}

// Save task to localStorage
function saveTask(taskObj) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(taskObj);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(taskObj => renderTask(taskObj));
}

// Update task completion in localStorage
function updateTask(text, completed) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(t => t.text === text ? { ...t, completed } : t);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Delete task from localStorage
function deleteTask(text) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => t.text !== text);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Clear all tasks
function clearAll() {
  localStorage.removeItem("tasks");
  document.getElementById("taskList").innerHTML = "";
}
