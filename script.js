const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value.trim() === "") {
        alert("You must write something!!");
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let text = document.createElement("p");
    text.className = "task-text";
    text.textContent = inputBox.value.trim();

    let now = new Date();
    let day = String(now.getDate()).padStart(2, "0");
    let month = String(now.getMonth() + 1).padStart(2, "0");
    let year = String(now.getFullYear()).slice(-2);
    let hours = String(now.getHours()).padStart(2, "0");
    let minutes = String(now.getMinutes()).padStart(2, "0");
    let date = `${day}.${month}.${year}, ${hours}:${minutes}`;

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";

    let small = document.createElement("small");
    small.textContent = date;

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(span);
    li.appendChild(small);
    listContainer.appendChild(li);

    inputBox.value = "";
    saveData();
}

inputBox.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "INPUT" && e.target.type === "checkbox") {
        e.target.parentElement.classList.add("checked");
        e.target.remove();
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
});

listContainer.addEventListener("dblclick", function(e) {
    if (e.target.classList.contains("task-text")) {
        let textElement = e.target;
        let editInput = document.createElement("input");
        editInput.type = "text";
        editInput.className = "edit-input";
        editInput.value = textElement.textContent;

        textElement.replaceWith(editInput);
        editInput.focus();

        editInput.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                if (editInput.value.trim() !== "") {
                    textElement.textContent = editInput.value.trim();
                }
                editInput.replaceWith(textElement);
                saveData();
            }
        });
    }
});

function filterTasks(type, btn) {
    document.querySelectorAll(".filters button").forEach(function(b) {
        b.classList.remove("active");
    });
    btn.classList.add("active");

    listContainer.className = "";
    if (type === "completed") {
        listContainer.classList.add("filter-completed");
    } else if (type === "uncompleted") {
        listContainer.classList.add("filter-uncompleted");
    }
}

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data") || "";
}

showTask();