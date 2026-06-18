let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask() {
    const taskInput = document.getElementById("taskInput");

    if (taskInput.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: taskInput.value,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
}

function displayTasks() {
    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <strong>${task.text}</strong>

            <div class="action-buttons">
                <button onclick="toggleTask(${index})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button onclick="editTask(${index})">
                    Edit
                </button>

                <button onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    displayTasks();
}

function editTask(index) {
    const newTask = prompt(
        "Edit Task",
        tasks[index].text
    );

    if (newTask !== null && newTask.trim() !== "") {
        tasks[index].text = newTask;

        saveTasks();
        displayTasks();
    }
}

function deleteTask(index) {

    if (confirm("Delete this task?")) {
        tasks.splice(index, 1);

        saveTasks();
        displayTasks();
    }
}

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}