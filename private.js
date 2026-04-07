// ===== ЗАГРУЗКА =====
document.addEventListener("DOMContentLoaded", () => {

  loadUser();
  loadTodaySchedule();
  setActiveNav();

});

// ===== USER DATA =====
function loadUser() {
  let name = localStorage.getItem("studentName");
  let surname = localStorage.getItem("studentSurname");
  let age = localStorage.getItem("studentAge");
  let grade = localStorage.getItem("studentClass");
  let photo = localStorage.getItem("studentPhoto");

  if (name) {
    document.getElementById("name").innerText = name + " " + (surname || "");
  }

  if (age) {
    document.getElementById("age").innerText = age;
  }

  if (grade) {
    document.getElementById("grade").innerText = grade;
  }

  if (photo) {
    let big = document.getElementById("avatar");
    if (big) big.src = photo;

    let small = document.getElementById("avatarSmall");
    if (small) small.src = photo;
  }
}

// ===== TASKS =====
function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") return;

  const task = document.createElement("div");
  task.className = "task";

  task.innerHTML = `
    <span onclick="toggleTask(this)">⬜ ${text}</span>
    <button onclick="deleteItem(this)">❌</button>
  `;

  document.getElementById("taskList").appendChild(task);
  input.value = "";
}

function toggleTask(el) {
  if (el.innerHTML.includes("⬜")) {
    el.innerHTML = el.innerHTML.replace("⬜", "✔");
    el.style.color = "green";
  } else {
    el.innerHTML = el.innerHTML.replace("✔", "⬜");
    el.style.color = "black";
  }
}

function deleteItem(btn) {
  btn.parentElement.remove();
}

// ===== NOTES =====
function addNote() {
  const text = document.getElementById("noteInput").value.trim();
  const color = document.getElementById("colorSelect").value;

  if (text === "") return;

  const note = document.createElement("div");
  note.className = "note " + color;

  note.innerHTML = `
    ${text}
    <br>
    <button onclick="deleteItem(this)">❌</button>
  `;

  document.getElementById("notesList").appendChild(note);

  document.getElementById("noteInput").value = "";
}

// ===== НАВИГАЦИЯ ACTIVE =====
function setActiveNav() {
  const links = document.querySelectorAll("nav a");
  const currentPage = window.location.pathname.split("/").pop();

  links.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
}

// ===== РАСПИСАНИЕ =====

// получить всё расписание
function getSchedule() {
  return JSON.parse(localStorage.getItem("schedule")) || {};
}

// какой сегодня день
function getTodayKey() {
  const days = ["sun","mon","tue","wed","thu","fri","sat"];
  return days[new Date().getDay()];
}

// показать расписание
function loadTodaySchedule() {
  const container = document.getElementById("todaySchedule");
  if (!container) return;

  const schedule = getSchedule();
  const today = getTodayKey();

  const lessons = schedule[today] || [];

  container.innerHTML = "";

  if (lessons.length === 0) {
    container.innerHTML = "<p>No lessons</p>";
    return;
  }

  lessons.forEach(lesson => {
    const div = document.createElement("div");
    div.className = "item";
    div.textContent = `${lesson.time} — ${lesson.subject}`;
    container.appendChild(div);
  });
}



document.addEventListener("DOMContentLoaded", () => {
  loadTodaySchedule();
});

function getSchedule() {
  return JSON.parse(localStorage.getItem("schedule")) || {};
}

// день сегодня
function getTodayKey() {
  const days = ["sun","mon","tue","wed","thu","fri","sat"];
  return days[new Date().getDay()];
}

function loadTodaySchedule() {
  const container = document.getElementById("todaySchedule");
  if (!container) return;

  const schedule = getSchedule();
  const today = getTodayKey();

  let lessons = schedule[today];

  // 💥 ЕСЛИ НЕТ НА СЕГОДНЯ — показать вообще всё
  if (!lessons || lessons.length === 0) {
    container.innerHTML = "<p>No lessons today 😎</p>";

    // показать всё расписание ниже
    for (let day in schedule) {
      const title = document.createElement("h3");
      title.textContent = day.toUpperCase();
      container.appendChild(title);

      schedule[day].forEach(lesson => {
        const div = document.createElement("div");
        div.className = "item";
        div.textContent = `${lesson.time} — ${lesson.subject}`;
        container.appendChild(div);
      });
    }

    return;
  }

  // если есть уроки сегодня
  container.innerHTML = "";

  lessons.forEach(lesson => {
    const div = document.createElement("div");
    div.className = "item";
    div.textContent = `${lesson.time} — ${lesson.subject}`;
    container.appendChild(div);
  });
}