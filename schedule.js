
// ===== ЗАГРУЗКА =====
document.addEventListener("DOMContentLoaded", () => {
  loadUser();

  const savedDay = localStorage.getItem("currentDay") || "mon";
  showDay(savedDay);
});

// ===== ПРОФИЛЬ =====
function loadUser() {
  const photo = localStorage.getItem("studentPhoto");
  const avatar = document.getElementById("avatar");

  if (avatar) {
    avatar.src = (photo && photo !== "default-avatar")
      ? photo
      : "https://i.imgur.com/1X6KQ9Z.png";
  }
}

// ===== ХРАНИЛИЩЕ =====
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===== ДОБАВЛЕНИЕ =====
function addTask() {
  const text = document.getElementById("taskInput").value.trim();
  const day = document.getElementById("daySelect").value;
  const type = document.getElementById("categorySelect").value;
  const deadline = document.getElementById("deadlineInput").value;

  if (!text || !deadline) {
    alert("Введите задачу и дату");
    return;
  }

  // ===== TASKS =====
  const tasks = getTasks();

  const newTask = {
    id: Date.now().toString(),
    subject: text,
    day: day,
    type: type,
    deadline: deadline,
    completed: false
  };

  tasks.push(newTask);
  saveTasks(tasks);

  // ===== SCHEDULE (для private.html) =====
  let schedule = JSON.parse(localStorage.getItem("schedule")) || {};

  if (!schedule[day]) {
    schedule[day] = [];
  }

  schedule[day].push({
    time: deadline,
    subject: text
  });

  localStorage.setItem("schedule", JSON.stringify(schedule));

  // ===== ОЧИСТКА =====
  localStorage.setItem("currentDay", day);

  document.getElementById("taskInput").value = "";
  document.getElementById("deadlineInput").value = "";

  showDay(day);
}

// ===== УДАЛЕНИЕ =====
function deleteTask(id) {
  let tasks = getTasks();

  // находим задачу чтобы удалить и из schedule
  const taskToDelete = tasks.find(t => t.id === id);

  tasks = tasks.filter(t => t.id !== id);
  saveTasks(tasks);

  // ===== УДАЛЯЕМ ИЗ SCHEDULE =====
  let schedule = JSON.parse(localStorage.getItem("schedule")) || {};

  if (taskToDelete && schedule[taskToDelete.day]) {
    schedule[taskToDelete.day] = schedule[taskToDelete.day].filter(
      s => s.subject !== taskToDelete.subject
    );
  }

  localStorage.setItem("schedule", JSON.stringify(schedule));

  const currentDay = localStorage.getItem("currentDay") || "mon";
  showDay(currentDay);
}

// ===== ПОКАЗ =====
function showDay(day) {
  const container = document.getElementById("scheduleContent");
  if (!container) return;

  const tasks = getTasks().filter(t => t.day === day);

  container.innerHTML = "";

  if (tasks.length === 0) {
    container.innerHTML = "<p>No tasks</p>";
    return;
  }

  tasks.forEach(task => {
    const div = document.createElement("div");

    div.style.cssText = `
      padding:10px;
      margin:8px 0;
      border-radius:8px;
      background:${getColor(task.type)};
      color:white;
    `;

    div.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        
        <div>
          ${task.subject} (${task.type})<br>
          📅 ${formatDate(task.deadline)}
        </div>

        <button onclick="deleteTask('${task.id}')">
          Delete
        </button>

      </div>
    `;

    container.appendChild(div);
  });
}

// ===== ЦВЕТА =====
function getColor(type) {
  const colors = {
    study: "#2F80ED",
    exam: "#EB5757",
    project: "#27AE60",
    personal: "#F2C94C"
  };
  return colors[type] || "#999";
}

// ===== ДАТА =====
function formatDate(date) {
  return new Date(date).toLocaleDateString();
}


