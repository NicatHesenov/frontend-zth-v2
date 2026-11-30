// DOM
// DARK/LİGHT MODE
const lightMode = document.querySelector(".fa-sun");
const darkMode = document.querySelector(".fa-moon");
const themeToggleBtn = document.querySelector(".taskManager__header__right");
// FORM
const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const prioritySelect = document.querySelector("#prioritySelect");
const submitBtn = document.querySelector("#submitBtn");
const submitText = document.querySelector("#submitText");
const taskList = document.querySelector("#taskList");
const taskManagerEmpty = document.querySelector(".taskManager__empty");
// count
const totalCount = document.querySelector("#totalCount");
const activeCount = document.querySelector("#activeCount");
const completedCount = document.querySelector("#completedCount");
// FILTER
const searchInput = document.querySelector("#searchInput");
const searchAll = document.querySelector("#searchAll");
const searchActive = document.querySelector("#searchActive");
const searchCompleted = document.querySelector("#searchCompleted");
// toast
const toastContainer = document.querySelector(".toast-container");
// İMPORT/EXPORT
const exportBtn = document.querySelector("#exportBtn");
const importBtn = document.querySelector("#importBtn");
// |||||||||||||||||||||||||||||||||||||||||||||||||||||||
// Localstorage
let theme = localStorage.getItem("theme") || "light";
let toDo = JSON.parse(localStorage.getItem("toDo")) || [];
const saveToLocalStorage = () => {
  localStorage.setItem("toDo", JSON.stringify(toDo));
};
// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
// VARİABLES
const PRIORITY_CONFIG = {
  low: { label: "Aşağı", modifier: "taskManager__item-badge--low" },
  medium: { label: "Orta", modifier: "taskManager__item-badge--medium" },
  high: { label: "Yüksək", modifier: "taskManager__item-badge--high" },
};
let editinTaskİd = null;
let currentFilter = "all";
const filterButtons = [searchAll, searchActive, searchCompleted];
// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
// Function
const applyTheme = (theme) => {
  const isDark = theme === "dark";
  darkMode.classList.toggle("hidden", isDark);
  lightMode.classList.toggle("hidden", !isDark);
  document.body.classList.toggle("dark", isDark);

  localStorage.setItem("theme", theme);
};
const createElement = (task) => {
  // li
  const taskManagerItem = document.createElement("li");
  taskManagerItem.className = "taskManager__item";
  taskManagerItem.dataset.id = task.id;
  if (task.completed) {
    taskManagerItem.classList.add("taskManager__item--completed");
  }
  //   left
  const taskManagerItemLeft = document.createElement("div");
  taskManagerItemLeft.className = "taskManager__item-left";

  const taskManagerItemCheckbox = document.createElement("input");
  taskManagerItemCheckbox.type = "checkbox";
  taskManagerItemCheckbox.className = "taskManager__item-checkbox";
  taskManagerItemCheckbox.checked = task.completed;
  const taskManagerİtemText = document.createElement("span");
  taskManagerİtemText.className = "taskManager__item-text";
  taskManagerİtemText.textContent = task.text;
  //   ||||||||||||||||||||||||||||||||||||||||||||||||||||
  // RIGHT
  const priorityInfo = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const taskManagerItemRight = document.createElement("div");
  taskManagerItemRight.className = "taskManager__item-right";

  const taskManagerİtemBadge = document.createElement("span");
  taskManagerİtemBadge.className = `taskManager__item-badge ${priorityInfo.modifier}`;
  taskManagerİtemBadge.textContent = priorityInfo.label;

  const taskManagerBtnEdit = document.createElement("button");
  taskManagerBtnEdit.type = "button";
  taskManagerBtnEdit.className =
    "taskManager__item-btn taskManager__item-btn--edit";
  taskManagerBtnEdit.title = "Redaktə et";
  const editIcon = document.createElement("i");
  editIcon.className = "fa-solid fa-pen";
  taskManagerBtnEdit.appendChild(editIcon);

  const taskManagerBtnDelet = document.createElement("button");
  taskManagerBtnDelet.type = "button";
  taskManagerBtnDelet.className =
    "taskManager__item-btn taskManager__item-btn--delete";
  taskManagerBtnDelet.title = "Sil";
  const deleteIcon = document.createElement("i");
  deleteIcon.className = "fa-regular fa-trash-can";
  taskManagerBtnDelet.appendChild(deleteIcon);
  // |||||||||||||||||||||||||||||||||||||||||||||||||||
  //   appenchild
  taskList.appendChild(taskManagerItem);
  //   li container
  taskManagerItem.appendChild(taskManagerItemLeft);
  taskManagerItem.appendChild(taskManagerItemRight);
  //   taskManager__item-left
  taskManagerItemLeft.appendChild(taskManagerItemCheckbox);
  taskManagerItemLeft.appendChild(taskManagerİtemText);
  //   taskManager__item-right
  taskManagerItemRight.appendChild(taskManagerİtemBadge);
  taskManagerItemRight.appendChild(taskManagerBtnEdit);
  taskManagerItemRight.appendChild(taskManagerBtnDelet);
};

const addTask = () => {
  const text = taskInput.value.trim();
  if (!text) {
    showToast("Xəta", "Zəhmət olmasa, tapşırıq mətni daxil edin.", "error");
    return false;
  }
  const newTask = {
    id: Date.now().toString(),
    text,
    priority: prioritySelect.value,
    completed: false,
  };
  toDo.push(newTask);
  saveToLocalStorage();

  taskInput.value = "";
  prioritySelect.value = "medium";
  showToast("Uğurlu", "Tapşırıq əlavə edildi.", "success");
  return true;
};
const updateEmptyState = (visibleCount) => {
  taskManagerEmpty.style.display = visibleCount === 0 ? "flex" : "none";
};
const renderFn = () => {
  updateState();
  const hasSearch = searchInput.value.trim().length > 0;

  if (currentFilter !== "all" || hasSearch) {
    filterTask();
    return;
  }

  taskList.innerHTML = "";
  toDo.forEach((item) => createElement(item));
  updateEmptyState(toDo.length);
};

const updateState = () => {
  const total = toDo.length;
  const completed = toDo.filter((task) => task.completed).length;
  const active = total - completed;

  totalCount.textContent = total;
  activeCount.textContent = active;
  completedCount.textContent = completed;
};
const checkFn = (e) => {
  if (!e.target.classList.contains("taskManager__item-checkbox")) return;
  const taskItem = e.target.closest(".taskManager__item");
  const taskId = taskItem?.dataset.id;
  if (!taskId) return;
  const targetTask = toDo.find((task) => task.id == taskId);
  if (!targetTask) return;
  targetTask.completed = e.target.checked;
  saveToLocalStorage();
  renderFn();
};
const deletFn = (e) => {
  const deletBtn = e.target.closest(".taskManager__item-btn--delete");
  if (!deletBtn) return;
  const taskİtem = deletBtn.closest(".taskManager__item");
  const taskId = taskİtem?.dataset.id;
  if (!taskId) return;
  toDo = toDo.filter((task) => task.id != taskId);
  showToast("Uğurlu", "Tapşırıq silindi", "success");
  saveToLocalStorage();
  renderFn();
};
const editFn = (e) => {
  const editBtn = e.target.closest(".taskManager__item-btn--edit");
  if (!editBtn) return;

  const taskItem = editBtn.closest(".taskManager__item");
  const taskId = taskItem?.dataset.id;
  if (!taskId) return;

  const targetTask = toDo.find((task) => task.id === taskId);
  if (!targetTask) return;

  editinTaskİd = targetTask.id;
  taskInput.value = targetTask.text;
  prioritySelect.value = targetTask.priority;
  if (submitText) submitText.textContent = "Yenilə";
  taskInput.focus();
};

const updateTask = () => {
  const newTask = taskInput.value.trim();
  if (!newTask) {
    showToast("Xəta", "Zəhmət olmasa, tapşırıq mətni daxil edin.", "error");
    return false;
  }
  const targetTask = toDo.find((task) => task.id === editinTaskİd);
  if (!targetTask) return false;

  targetTask.text = newTask;
  targetTask.priority = prioritySelect.value;

  editinTaskİd = null;
  if (submitText) submitText.textContent = "Əlavə et";
  taskInput.value = "";
  prioritySelect.value = "medium";
  saveToLocalStorage();
  showToast("Məlumat", "Filter yeniləndi.", "info");
  return true;
};
const filterTask = () => {
  const searchInputVal = searchInput.value.trim().toLowerCase();

  const filteredTask = toDo.filter((item) => {
    const matchesFilter =
      currentFilter === "active"
        ? !item.completed
        : currentFilter === "completed"
          ? item.completed
          : true;
    const matchesSearch = item.text.toLowerCase().includes(searchInputVal);
    return matchesFilter && matchesSearch;
  });

  taskList.innerHTML = "";
  filteredTask.forEach((item) => createElement(item));
  updateEmptyState(filteredTask.length);
};
const handleFilterClick = (filterName, clickedBtn) => {
  currentFilter = filterName;
  filterButtons.forEach((btn) => {
    btn.classList.toggle(
      "taskManager__controls-group--active",
      btn === clickedBtn,
    );
  });
  filterTask();
};
const showToast = (title, message, type = "info", duration = 3000) => {
  if (!toastContainer) return;

  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;

  toast.innerHTML = `
    <div>
      <h4>${title}</h4>
      <p>${message}</p>
    </div>
    <i class="fa-solid fa-xmark" aria-label="Bağla"></i>
  `;

  const removeToast = () => {
    toast.remove();
  };

  toast.querySelector(".fa-xmark").addEventListener("click", removeToast);
  toastContainer.appendChild(toast);

  setTimeout(removeToast, duration);
};
const exportTasks = () => {
  if (!toDo.length) {
    showToast("Xəbərdarlıq", "Export etmək üçün tapşırıq yoxdur.", "error");
    return;
  }

  const dataStr = JSON.stringify(toDo, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "tasks.json";
  link.click();

  URL.revokeObjectURL(url);
  showToast("Export", "Tapşırıqlar tasks.json faylı kimi yükləndi.", "success");
};
const importTasks = (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = (event) => {
    try {
      const parsedData = JSON.parse(event.target.result);

      if (!Array.isArray(parsedData)) {
        showToast(
          "Xəta",
          "Fayl düzgün tapşırıq siyahısı formatında deyil.",
          "error",
        );
        return;
      }

      const validTasks = parsedData
        .filter(
          (item) =>
            item && typeof item.text === "string" && item.text.trim() !== "",
        )
        .map((item, index) => ({
          id: item.id ? String(item.id) : `${Date.now()}-${index}`,
          text: item.text.trim(),
          priority: ["low", "medium", "high"].includes(item.priority)
            ? item.priority
            : "medium",
          completed: Boolean(item.completed),
        }));

      if (!validTasks.length) {
        showToast("Xəta", "Faylda etibarlı tapşırıq tapılmadı.", "error");
        return;
      }

      toDo = validTasks;
      saveToLocalStorage();
      renderFn();
      showToast(
        "Import",
        `${validTasks.length} tapşırıq uğurla yükləndi.`,
        "success",
      );
    } catch {
      showToast(
        "Xəta",
        "JSON faylı oxuna bilmədi. Fayl zədələnmiş ola bilər.",
        "error",
      );
    } finally {
      importInput.value = "";
    }
  };

  reader.readAsText(file);
};

// |||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
// EVENTS
themeToggleBtn.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  applyTheme(theme);
});
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (editinTaskİd) {
    updateTask();
  } else {
    addTask();
  }
  renderFn();
});
taskList.addEventListener("change", checkFn);
taskList.addEventListener("click", editFn);
taskList.addEventListener("click", deletFn);
searchAll.addEventListener("click", () => handleFilterClick("all", searchAll));
searchActive.addEventListener("click", () =>
  handleFilterClick("active", searchActive),
);
searchCompleted.addEventListener("click", () =>
  handleFilterClick("completed", searchCompleted),
);
searchInput.addEventListener("input", filterTask);
exportBtn?.addEventListener("click", exportTasks);
importBtn?.addEventListener("click", () => importInput?.click());
importInput?.addEventListener("change", importTasks);
// |||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
// FUNCTION CALL
applyTheme(theme);
renderFn();
