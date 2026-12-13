// STEP 3: JavaScript to add, toggle and delete tasks

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const message = document.getElementById("message");
const count = document.getElementById("count");
const clearBtn = document.getElementById("clear-btn");

// Each task looks like: { id: 1, text: "Buy milk", done: false }
let tasks = loadTasks();
let nextId = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;

// ---------- Saving and loading (the list is kept after refreshing) ----------
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem("todo-tasks"));
    if (!Array.isArray(saved)) return [];
    return saved.filter((task) => task && typeof task.text === "string" && Number.isInteger(task.id));
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem("todo-tasks", JSON.stringify(tasks));
  } catch (error) {
    // Saving is optional, so the app keeps working if it is not allowed
  }
}

// ---------- Showing messages ----------
function showMessage(text, isError) {
  message.textContent = text;
  message.classList.toggle("error", Boolean(isError));
}

// ---------- Drawing the list on the page ----------
function render(focusId) {
  list.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = task.done ? "task done" : "task";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = "task-" + task.id;
    checkbox.checked = task.done;
    checkbox.dataset.id = task.id;

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = task.text;          // textContent keeps typed HTML as plain text

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.dataset.id = task.id;
    deleteBtn.textContent = "\u00D7";
    deleteBtn.setAttribute("aria-label", "Delete task: " + task.text);

    item.append(checkbox, label, deleteBtn);
    list.appendChild(item);
  });

  const left = tasks.filter((task) => !task.done).length;
  const hasDone = tasks.some((task) => task.done);
  count.textContent = left + (left === 1 ? " task left" : " tasks left");
  emptyMessage.hidden = tasks.length > 0;
  clearBtn.disabled = !hasDone;

  if (focusId) {
    const box = document.getElementById("task-" + focusId);
    if (box) box.focus();
  }
}

// ---------- ADD a task ----------
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (text === "") {
    showMessage("Please type a task first.", true);
    input.focus();
    return;
  }

  tasks.push({ id: nextId++, text: text, done: false });
  saveTasks();
  render();
  showMessage("Task added: " + text, false);
  input.value = "";
  input.focus();
});

// ---------- TOGGLE a task (done / not done) ----------
list.addEventListener("change", (event) => {
  if (!event.target.matches('input[type="checkbox"]')) return;

  const id = Number(event.target.dataset.id);
  const task = tasks.find((item) => item.id === id);
  if (!task) return;

  task.done = event.target.checked;
  saveTasks();
  render(id);
  showMessage(task.done ? "Marked as done: " + task.text : "Marked as not done: " + task.text, false);
});

// ---------- DELETE a task ----------
list.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-btn");
  if (!button) return;

  const id = Number(button.dataset.id);
  const index = tasks.findIndex((item) => item.id === id);
  if (index === -1) return;

  const removed = tasks.splice(index, 1)[0];
  saveTasks();

  // Move focus to the next task, or back to the input when the list is empty
  const next = tasks[index] || tasks[index - 1];
  render(next ? next.id : null);
  if (!next) input.focus();
  showMessage("Task deleted: " + removed.text, false);
});

// ---------- CLEAR all completed tasks ----------
clearBtn.addEventListener("click", () => {
  const before = tasks.length;
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  render();
  showMessage((before - tasks.length) + " completed task(s) cleared.", false);
  input.focus();
});

// Show the saved tasks when the page opens
render();