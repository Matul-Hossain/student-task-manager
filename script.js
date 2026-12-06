// ===== Student Task Manager - Lab 4 (JavaScript) =====

// Get the elements we need from the page
const taskInput = document.getElementById("taskInput");
const addBtn    = document.getElementById("addBtn");
const taskList  = document.getElementById("taskList");
const message   = document.getElementById("message");
const counter   = document.getElementById("counter");

// Show a success or error message under the input box
function showMessage(text, type) {
  message.textContent = text;
  message.className = "message " + type;          // "message error" or "message success"
}

// Build one task <li> element (textContent is used so typed text is never run as HTML)
function createTaskElement(text) {
  const li = document.createElement("li");
  li.className = "task";

  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  label.appendChild(checkbox);
  label.appendChild(document.createTextNode(" "));
  label.appendChild(span);
  li.appendChild(label);
  return li;
}

// Add a new task (with empty-input validation)
function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {                              // validation: block empty tasks
    showMessage("Please enter a task before clicking Add Task.", "error");
    taskInput.classList.add("input-error");
    taskInput.focus();
    return;
  }

  taskList.appendChild(createTaskElement(text));
  taskInput.value = "";
  taskInput.classList.remove("input-error");
  showMessage("Task added successfully!", "success");
  updateCounter();
}

// Mark a task as completed (or pending again) when its checkbox changes
function toggleTaskCompleted(checkbox) {
  const li = checkbox.closest(".task");
  li.classList.toggle("completed", checkbox.checked);
  updateCounter();
}

// Update the "tasks remaining" line
function updateCounter() {
  const total = taskList.querySelectorAll(".task").length;
  const done  = taskList.querySelectorAll(".task.completed").length;
  counter.textContent = (total - done) + " of " + total + " tasks remaining";
}

// ----- Event listeners -----
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

taskInput.addEventListener("input", function () {   // clear the error as soon as user types
  taskInput.classList.remove("input-error");
  if (message.classList.contains("error")) {
    showMessage("", "");
  }
});

// One listener handles every checkbox, including tasks added later
taskList.addEventListener("change", function (event) {
  if (event.target.type === "checkbox") {
    toggleTaskCompleted(event.target);
  }
});

updateCounter();                                    // show the count when the page loads
