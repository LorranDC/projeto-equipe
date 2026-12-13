const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const themeToggle = document.getElementById("theme-toggle");

const tasks = [];

function updateCounter() {
  const doneCount = tasks.filter((task) => task.done === true).length;
  taskCounter.textContent = `${doneCount} de ${tasks.length} concluídas`;
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark");
  themeToggle.textContent = isDark ? "Tema Claro" : "Tema Escuro";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

function renderTasks() {
  taskList.innerHTML = "";
  updateCounter();

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.done ? "task-item done" : "task-item";

    const span = document.createElement("span");
    span.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.textContent = task.done ? "Reabrir" : "Concluir";
    toggleBtn.addEventListener("click", () => toggleTask(index));

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remover";
    removeBtn.addEventListener("click", () => removeTask(index));

    actions.appendChild(toggleBtn);
    actions.appendChild(removeBtn);

    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
}

function addTask(text) {
  const trimmed = text.trim();
  if (trimmed == "") {
    return;
  }
  tasks.push({ text: trimmed, done: false });
  renderTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function removeTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

themeToggle.addEventListener("click", toggleTheme);

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});
