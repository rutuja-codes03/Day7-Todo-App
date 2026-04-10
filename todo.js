let inp = document.getElementById("input");
let btn = document.getElementById("btn");
let ul = document.getElementById("tasklist");
let errorMsg = document.getElementById("errorMsg");
let counterText = document.querySelector("body > p:last-of-type");

let tasks = [];

// LOAD TASKS FROM LOCALSTORAGE
window.onload = function () {
    let saved = localStorage.getItem("tasks");
    if (saved) {
        tasks = JSON.parse(saved);
        tasks.forEach(t => createTask(t.text, t.completed));
    }
    updateCounter();
};

// SAVE TO LOCALSTORAGE
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
//Create task
function createTask(text, completed = false) {
    let item = document.createElement("li");
    // TASK TEXT
    let taskText = document.createElement("span");
    taskText.innerText = text;
    if (completed) taskText.classList.add("done");

    // COMPLETE TASK TOGGLE
    taskText.addEventListener("click", function () {
        taskText.classList.toggle("done");

        let t = tasks.find(task => task.text === text);
        t.completed = !t.completed;

        saveTasks();
        updateCounter();
    });
    // DELETE BUTTON
    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete");

    delBtn.addEventListener("click", function () {
        item.remove();

        tasks = tasks.filter(task => task.text !== text);

        saveTasks();
        updateCounter();
    });

    // ADD elements
    item.appendChild(taskText);
    item.appendChild(delBtn);
    ul.appendChild(item);
}

// ADD BUTTON CLICK
btn.addEventListener("click", function () {
    // VALIDATION
    if (inp.value.trim() === "") {
        errorMsg.innerText = "Task cannot be empty";
        return;
    }
    errorMsg.innerText = "";

    let text = inp.value;

    // ADD TO ARRAY
    tasks.push({ text: text, completed: false });
    saveTasks();

    // CREATE ELEMENT IN UI
    createTask(text);

    inp.value = ""; // CLEAR INPUT
    updateCounter();
});

// UPDATE TASK COUNTER
function updateCounter() {
    let remaining = tasks.filter(t => !t.completed).length;
    counterText.innerText = `${remaining} tasks remaining`;
}