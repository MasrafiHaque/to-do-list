let addbutton = document.getElementById("add");
let task = document.getElementById("tasks");

addbutton.addEventListener("click", () => {
    let taskname = document.getElementById("task-name").value;

    task.innerHTML+=`<div class="to-do-list-task">
            <p class="task-name-item">${taskname}</p>
            <i class="fa-solid fa-trash delete-btn"></i>
        </div>`;
});

task.addEventListener("click", (e) => {
    const delBtn = e.target.closest(".delete-btn");

    if(delBtn){
        e.target.parentElement.remove();
    }
});
