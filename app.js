// Small, dependency-free task manager logic.
function addTask(tasks, title) {
  const cleanTitle = String(title ?? "").trim();
  if (!cleanTitle) return { tasks, error: "Please enter a task." };
  return { tasks: [...tasks, { id: nextId(tasks), title: cleanTitle, completed: false }], error: "" };
}
function nextId(tasks) {
  return tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
}
function deleteTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}
function toggleTask(tasks, id) {
  return tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
}
function searchTasks(tasks, query) {
  const q = String(query ?? "").trim().toLowerCase();
  return tasks.filter(task => task.title.toLowerCase().includes(q));
}

if (typeof module !== "undefined") {
  module.exports = { addTask, deleteTask, toggleTask, searchTasks };
}

if (typeof document !== "undefined") {
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const search = document.getElementById("search-input");
  const list = document.getElementById("task-list");
  const message = document.getElementById("message");
  const empty = document.getElementById("empty-state");
  let tasks = [];

  function render() {
    list.replaceChildren();
    const visibleTasks = searchTasks(tasks, search.value);
    visibleTasks.forEach(task => {
      const li = document.createElement("li");
      li.className = "list-group-item task-row";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "form-check-input";
      checkbox.checked = task.completed;
      checkbox.setAttribute("aria-label", `Complete ${task.title}`);
      checkbox.addEventListener("change", () => { tasks = toggleTask(tasks, task.id); render(); });
      const span = document.createElement("span");
      span.className = `task-text${task.completed ? " completed" : ""}`;
      span.textContent = task.title;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "btn btn-sm btn-outline-danger";
      remove.textContent = "Delete";
      remove.addEventListener("click", () => { tasks = deleteTask(tasks, task.id); render(); });
      li.append(checkbox, span, remove);
      list.append(li);
    });
    empty.hidden = visibleTasks.length > 0;
    empty.textContent = tasks.length ? "No matching tasks." : "No tasks yet. Add your first task!";
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const result = addTask(tasks, input.value);
    tasks = result.tasks;
    message.textContent = result.error;
    if (!result.error) input.value = "";
    render();
  });
  search.addEventListener("input", render);
  render();
}
