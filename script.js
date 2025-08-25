// Get elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const taskList = document.getElementById("taskList");

// Add Task
addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.className = "list-group-item";

  // Task text span
  const span = document.createElement("span");
  span.textContent = taskText;
  span.style.cursor = "pointer";

  // Toggle completion when clicked
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "btn btn-sm btn-outline-danger";

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  // Append to list
  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
});

// Delete All Tasks
deleteAllBtn.addEventListener("click", () => {
  taskList.innerHTML = "";
});

