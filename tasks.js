const input = document.getElementById("input");
const addBtn = document.getElementById("addbtn");
const removeBtn = document.getElementById("remove");
const clearAllBtn = document.getElementById("clearAll");
const taskList = document.getElementById("tasklist");
const searchInput = document.getElementById("searchInput");
const themeBtn = document.getElementById("themeBtn");
const emptyMessage = document.getElementById("emptyMessage");
const totalCountEl = document.getElementById("totalCount");
const completedCountEl = document.getElementById("completedCount");

let allTasks = [];
let filteredTasks = [];

// Load tasks on page load
window.onload = function () {
    loadTheme();
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    allTasks = savedTasks;
    renderTasks(allTasks);
    updateStats();
};

// Add task event listeners
addBtn.onclick = function () {
    addTask();
};

input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Remove last task
removeBtn.onclick = function () {
    if (allTasks.length > 0) {
        allTasks.pop();
        saveTasks();
        renderTasks(allTasks);
        updateStats();
    }
};

// Clear all tasks
clearAllBtn.onclick = function () {
    if (allTasks.length === 0) return;
    
    if (confirm("Are you sure you want to delete all tasks?")) {
        allTasks = [];
        saveTasks();
        renderTasks([]);
        updateStats();
        searchInput.value = "";
    }
};

// Search/Filter tasks
searchInput.addEventListener("input", function () {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === "") {
        renderTasks(allTasks);
    } else {
        filteredTasks = allTasks.filter(task => 
            task.text.toLowerCase().includes(searchTerm)
        );
        renderTasks(filteredTasks);
    }
});

// Theme switcher
themeBtn.onclick = function () {
    document.body.classList.toggle("dark-mode");
    const isDarkMode = document.body.classList.contains("dark-mode");
    localStorage.setItem('darkMode', isDarkMode);
    updateThemeButton();
};

function updateThemeButton() {
    const isDarkMode = document.body.classList.contains("dark-mode");
    themeBtn.textContent = isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
}

function loadTheme() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add("dark-mode");
    }
    updateThemeButton();
}

// Add task function
function addTask() {
    const taskText = input.value.trim();
    if (taskText === "") return;

    const taskObj = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    allTasks.push(taskObj);
    saveTasks();
    renderTasks(allTasks);
    updateStats();
    input.value = "";
    searchInput.value = "";
    input.focus();
}

// Render all tasks
function renderTasks(tasksToRender) {
    taskList.innerHTML = "";

    if (tasksToRender.length === 0) {
        emptyMessage.classList.remove("hidden");
        taskList.classList.add("hidden");
        return;
    }

    emptyMessage.classList.add("hidden");
    taskList.classList.remove("hidden");

    tasksToRender.forEach(task => {
        const li = document.createElement("li");
        li.id = `task-${task.id}`;
        
        if (task.completed) {
            li.classList.add("completed");
        }

        // Task text
        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        // Control buttons
        const controls = document.createElement("div");
        controls.className = "task-controls";

        // Complete button
        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent = task.completed ? "✅" : "☐";
        completeBtn.onclick = function () {
            toggleComplete(task.id);
        };

        // Delete button
        const delBtn = document.createElement("button");
        delBtn.className = "delete-btn";
        delBtn.textContent = "❌";
        delBtn.onclick = function () {
            deleteTask(task.id);
        };

        controls.appendChild(completeBtn);
        controls.appendChild(delBtn);

        li.appendChild(taskText);
        li.appendChild(controls);
        taskList.appendChild(li);
    });
}

// Toggle task completion
function toggleComplete(taskId) {
    const task = allTasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks(
            searchInput.value.trim() === "" ? 
            allTasks : 
            allTasks.filter(t => t.text.toLowerCase().includes(searchInput.value.toLowerCase()))
        );
        updateStats();
    }
}

// Delete specific task
function deleteTask(taskId) {
    const taskElement = document.getElementById(`task-${taskId}`);
    if (taskElement) {
        taskElement.classList.add("removing");
        setTimeout(() => {
            allTasks = allTasks.filter(task => task.id !== taskId);
            saveTasks();
            renderTasks(
                searchInput.value.trim() === "" ? 
                allTasks : 
                allTasks.filter(t => t.text.toLowerCase().includes(searchInput.value.toLowerCase()))
            );
            updateStats();
        }, 300);
    }
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(allTasks));
}

// Update statistics
function updateStats() {
    const total = allTasks.length;
    const completed = allTasks.filter(t => t.completed).length;
    
    totalCountEl.textContent = total;
    completedCountEl.textContent = completed;
}
