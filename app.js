const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const themeToggle = document.getElementById("theme-toggle");
const formError = document.getElementById("form-error");
const filterGroup = document.getElementById("filter-group");

const STORAGE_KEYS = {
  tasks: "projeto-equipe-tasks",
  theme: "projeto-equipe-theme",
};

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.tasks);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const tasks = loadTasks();
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
}

function updateCounter() {
  const doneCount = tasks.filter((task) => task.done === true).length;
  taskCounter.textContent = `${doneCount} de ${tasks.length} concluídas`;
}

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Tema Claro" : "Tema Escuro";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

function toggleTheme() {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem(STORAGE_KEYS.theme, isDark ? "dark" : "light");
}

function getFilteredTasks() {
  const indexedTasks = tasks.map((task, index) => ({ task, index }));
  if (currentFilter === "pending") {
    return indexedTasks.filter(({ task }) => !task.done);
  }
  if (currentFilter === "done") {
    return indexedTasks.filter(({ task }) => task.done);
  }
  return indexedTasks;
}

function renderTasks() {
  taskList.innerHTML = "";
  updateCounter();

  const filteredTasks = getFilteredTasks();
  filteredTasks.forEach(({ task, index }) => {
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
  const trimmed = String(text ?? "").trim();
  if (!trimmed) {
    return false;
  }
  tasks.push({ text: trimmed, done: false });
  saveTasks();
  renderTasks();
  return true;
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

function removeTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

themeToggle.addEventListener("click", toggleTheme);

filterGroup.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) {
    return;
  }
  currentFilter = button.dataset.filter;
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const isActive = btn === button;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
  renderTasks();
});

taskInput.addEventListener("input", () => {
  if (formError.textContent) {
    formError.textContent = "";
  }
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const added = addTask(taskInput.value);
  if (!added) {
    formError.textContent = "Digite uma tarefa válida antes de adicionar.";
    taskInput.focus();
    return;
  }
  formError.textContent = "";
  taskInput.value = "";
  taskInput.focus();
});

applyTheme(localStorage.getItem(STORAGE_KEYS.theme) === "dark");
renderTasks();
