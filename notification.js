
// ===== ЭЛЕМЕНТЫ =====
const okBtn = document.getElementById("okBtn");
const closeBtn = document.getElementById("closeBtn");

const taskNameEl = document.getElementById("taskName");
const deadlineEl = document.getElementById("deadlineDate");
const timeLeftEl = document.getElementById("timeLeft");

// ===== БЛИЖАЙШИЙ ДЕДЛАЙН =====
function getNearestDeadline() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const now = new Date();

  const future = tasks.filter(t => new Date(t.deadline) > now);

  if (future.length === 0) return null;

  future.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  return future[0];
}

// ===== ТАЙМЕР =====
function getTimeLeft(deadline) {
  const diff = new Date(deadline) - new Date();

  if (diff <= 0) return "Просрочено";

  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff / 60000) % 60);

  return `${h} ч ${m} мин`;
}

// ===== ПОКАЗ =====
function showReminder() {
  const task = getNearestDeadline();

  if (!task) {
    taskNameEl.textContent = "Нет задач";
    deadlineEl.textContent = "-";
    timeLeftEl.textContent = "-";
    return;
  }

  taskNameEl.textContent = task.subject;
  deadlineEl.textContent = new Date(task.deadline).toLocaleString();
}

// ===== ОБНОВЛЕНИЕ ТАЙМЕРА =====
function updateTimer() {
  const task = getNearestDeadline();
  if (!task) return;

  timeLeftEl.textContent = getTimeLeft(task.deadline);
}

// ===== НАЗАД =====
function goBack() {
  if (document.referrer) {
    window.location.href = document.referrer;
  } else {
    window.history.back();
  }
}

// ===== СОБЫТИЯ =====
okBtn.addEventListener("click", goBack);
closeBtn.addEventListener("click", goBack);

// ===== СТАРТ =====
document.addEventListener("DOMContentLoaded", () => {
  showReminder();
  updateTimer();
  setInterval(updateTimer, 1000);
});