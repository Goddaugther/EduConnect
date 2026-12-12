// EduConnect: mobile navigation, resource filtering, study planner and feedback validation.
document.addEventListener("DOMContentLoaded", () => {
  // 1. Responsive navigation menu
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });
  }

  // 2. Search and filter resource cards (works on Home and Resources pages)
  const searchInput = document.getElementById("resourceSearch");
  const subjectFilter = document.getElementById("subjectFilter");
  const resourceCards = [...document.querySelectorAll(".resource-card")];
  const resultCount = document.getElementById("resultCount");
  const emptyState = document.getElementById("emptyState");

  function filterResources() {
    if (!resourceCards.length) return;
    const query = (searchInput?.value || "").trim().toLowerCase();
    const subject = subjectFilter?.value || "all";
    let visible = 0;
    resourceCards.forEach(card => {
      const text = `${card.dataset.search || ""} ${card.textContent}`.toLowerCase();
      const matchesText = text.includes(query);
      const matchesSubject = subject === "all" || card.dataset.subject === subject;
      const show = matchesText && matchesSubject;
      card.hidden = !show;
      if (show) visible++;
    });
    if (resultCount) resultCount.textContent = `Showing ${visible} of ${resourceCards.length} resources`;
    if (emptyState) emptyState.hidden = visible !== 0;
  }
  searchInput?.addEventListener("input", filterResources);
  subjectFilter?.addEventListener("change", filterResources);
  filterResources();

  // 3. Study planner: save tasks in this browser using localStorage
  const taskForm = document.getElementById("taskForm");
  const taskList = document.getElementById("taskList");
  const taskTotal = document.getElementById("taskTotal");
  const clearCompleted = document.getElementById("clearCompleted");
  const storageKey = "educonnect-tasks";
  let tasks = [];
  try { tasks = JSON.parse(localStorage.getItem(storageKey) || "[]"); }
  catch { tasks = []; }

  function saveTasks() {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  }
  function renderTasks() {
    if (!taskList) return;
    taskList.innerHTML = "";
    if (taskTotal) taskTotal.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;
    if (!tasks.length) {
      const empty = document.createElement("li");
      empty.className = "task-empty";
      empty.textContent = "Your study tasks will appear here.";
      taskList.appendChild(empty);
      return;
    }
    tasks.forEach(task => {
      const li = document.createElement("li");
      li.className = `task-item${task.done ? " done" : ""}`;
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-check";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", `Mark ${task.title} as complete`);
      checkbox.addEventListener("change", () => {
        task.done = checkbox.checked; saveTasks(); renderTasks();
      });
      const textWrap = document.createElement("span");
      textWrap.className = "task-item-text";
      const title = document.createElement("strong");
      title.textContent = task.title;
      const date = document.createElement("small");
      date.textContent = task.date;
      textWrap.append(title, date);
      const remove = document.createElement("button");
      remove.type = "button"; remove.className = "delete-task";
      remove.textContent = "Delete";
      remove.setAttribute("aria-label", `Delete ${task.title}`);
      remove.addEventListener("click", () => {
        tasks = tasks.filter(item => item.id !== task.id); saveTasks(); renderTasks();
      });
      li.append(checkbox, textWrap, remove);
      taskList.appendChild(li);
    });
  }
  if (taskForm) {
    const dateInput = document.getElementById("taskDate");
    if (dateInput && !dateInput.value) dateInput.value = new Date().toISOString().slice(0, 10);
    taskForm.addEventListener("submit", event => {
      event.preventDefault();
      const title = document.getElementById("taskTitle").value.trim();
      const date = dateInput.value;
      if (title.length < 3 || !date) return;
      tasks.push({ id: Date.now(), title, date, done: false });
      saveTasks(); renderTasks(); taskForm.reset();
      dateInput.value = new Date().toISOString().slice(0, 10);
    });
    clearCompleted?.addEventListener("click", () => {
      tasks = tasks.filter(task => !task.done); saveTasks(); renderTasks();
    });
    renderTasks();
  }

  // 4. Feedback form validation and confirmation (front-end demo only)
  const feedbackForm = document.getElementById("feedbackForm");
  const feedbackStatus = document.getElementById("feedbackStatus");
  feedbackForm?.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("visitorName").value.trim();
    const email = document.getElementById("visitorEmail").value.trim();
    const message = document.getElementById("feedbackMessage").value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (name.length < 2 || !validEmail || message.length < 10) {
      feedbackStatus.textContent = "Please enter a valid name, email address and message (at least 10 characters).";
      feedbackStatus.className = "form-status error";
      return;
    }
    feedbackStatus.textContent = `Thank you, ${name}. Your feedback passed the form validation demo. No data was sent to a server.`;
    feedbackStatus.className = "form-status success";
    feedbackForm.reset();
  });
});
