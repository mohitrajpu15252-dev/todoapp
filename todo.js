// let todo = [];

// let req = prompt("Please enter your request :");
// while(true){
//     if(req == "quit"){
//         console.log("Quiting App!");
//         break;
//     }
//     if (req == "list"){
//         console.log("--------------------");
//         for(let i=0; i<todo.length; i++){
//             console.log(i, todo[i]);
//         }
//         console.log("--------------------")
//     } else if(req == "add"){
//         let task = prompt("Please enter the task want to add.");
//         todo.push(task);
//         console.log("task added");
//     } else if(req == "delete"){
//          let idx = prompt("Please enter the task index.");
//          todo.splice(idx, 1);
//          console.log("task deleted");
//     } else {
//         console.log("Wrong request")
//     }
//     req = prompt("Please enter your request :");
// }





let todo = [];

let taskInput = document.querySelector("#taskInput");
let addBtn = document.querySelector("#addBtn");
let taskList = document.querySelector("#taskList");
let taskCount = document.querySelector("#taskCount");

// Add Task

addBtn.addEventListener("click", function() {

    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    todo.push({
        text: task,
        completed: false
    });

    taskInput.value = "";

    showTasks();
});

// Enter Key

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addBtn.click();
    }

});

// Show Tasks

function showTasks() {

    taskList.innerHTML = "";

    taskCount.innerText = `${todo.length} tasks`;

    if (todo.length === 0) {
        taskList.innerHTML =
        '<p class="empty">No tasks yet. Add your first task!</p>';
        return;
    }

    todo.forEach(function(task, index) {

        let li = document.createElement("li");

        li.classList.add("task");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <input type="checkbox"
            ${task.completed ? "checked" : ""}>

            <span>${escapeHTML(task.text)}</span>

            <button class="delete-btn">✕</button>
        `;

        // Complete Task

        let checkbox = li.querySelector("input");

        checkbox.addEventListener("change", function() {

            todo[index].completed = checkbox.checked;

            showTasks();

        });

        // Delete Task

        let deleteBtn = li.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", function() {

            todo.splice(index, 1);

            showTasks();

        });

        taskList.appendChild(li);

    });

}

// Safe text display

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

showTasks();
