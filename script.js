const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Load Tasks
function loadTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="task-text">${task}</span>

            <div class="actions">
                <button class="edit-btn" onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);

    });

}

// Save Tasks
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// Add Task
addTaskBtn.addEventListener("click", function () {

    const task = taskInput.value.trim();

    if (task === "") {

        alert("Please enter a task.");

        return;

    }

    tasks.push(task);

    saveTasks();

    loadTasks();

    taskInput.value = "";

});

// Edit Task
function editTask(index) {

    const updatedTask = prompt("Edit Task", tasks[index]);

    if (updatedTask !== null && updatedTask.trim() !== "") {

        tasks[index] = updatedTask.trim();

        saveTasks();

        loadTasks();

    }

}

// Delete Task
function deleteTask(index) {

    if (confirm("Are you sure you want to delete this task?")) {

        tasks.splice(index, 1);

        saveTasks();

        loadTasks();

    }

}

// Load Existing Tasks
loadTasks();