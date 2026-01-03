let count = 0;

const taskCount = document.getElementById("taskscount");


const submit = document.getElementById("submit");
const name = document.getElementById("name");
const type = document.getElementById("type");
const date = document.getElementById("date");

const note = document.getElementById("note");

const taskList = document.getElementById("task-list");
const tasks = []

submit.addEventListener("click", function(){
    console.log("submit handled")
    count++
    taskCount.textContent = count

    tasks.push({
        name: name.value,
        type: type.value,
        date: date.value,
        note: note.value
    })
    console.log(tasks[tasks.length - 1].name + " - " + tasks[tasks.length - 1].type + " - " + tasks[tasks.length - 1].date);
    renderTasks();
    

})

function renderTasks() {
    taskList.innerHTML = "";  

    tasks.forEach(function(task) {
        const li = document.createElement("li");
        li.textContent = `${task.name} | ${task.type} | ${task.date.slice(task.date.indexOf("T")+1)} | ${note.value}`;
        taskList.appendChild(li);
    });
}
