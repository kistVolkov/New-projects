const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");

// Add task on button click
addBtn.addEventListener("click", addTask);

// Add task on Enter key
taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    // Create new list item
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    // Checkbox event
    checkbox.addEventListener("change", () => {
        li.classList.toggle("completed");
        updateCounts();
    });

    // Delete task event
    deleteBtn.addEventListener("click", () => {
        taskList.removeChild(li);
        updateCounts();
    });

    // Build the li
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
    updateCounts();
}

// Update task statistics
function updateCounts() {
    const tasks = taskList.children.length;
    const completedTasks = document.querySelectorAll("li.completed").length;

    totalCount.textContent = tasks;
    completedCount.textContent = completedTasks;
}
