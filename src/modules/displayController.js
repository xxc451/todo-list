import Task from "./task.js";

function createDOM(element, nodeClass, text) {
    const node = document.createElement(element);
    if (nodeClass) {
        node.classList.add(nodeClass);
    }

    node.textContent = text;
    return node;
}

function createLabelElement(forId, text) {
    const element = document.createElement("label");
    element.setAttribute("for", forId);
    element.textContent = text;
    return element;
}

function createFormElement(element, id, name, type) {
    const node = document.createElement(element);
    if (id) {
        node.setAttribute("id", id);
    }
    if (name) {
        node.setAttribute("name", name);
    }
    if (type) {
        node.setAttribute("type", type);
    }
    return node;
}

function createTaskDialog(task) {
    const dialog = document.createElement("dialog");
    dialog.setAttribute("closedby", "any");
    const taskDetail = createDOM("h2", "task-detail", "Task Details");
    const taskTitle = createDOM("h3", "dialog-task-title", task.title);
    const taskDate = createDOM("p", "task-date", task.dueDate);
    const taskPriority = createDOM("p", "dialog-task-prio", task.priority);
    const taskDescription = createDOM("p", "dialog-task-desc", task.description);

    dialog.addEventListener("close", () => {
        dialog.remove();
    });

    dialog.append(taskDetail, taskTitle, taskDate, taskPriority, taskDescription);
    return dialog;
}

function createTaskForm() {
    const form = createDOM("form", null, "");
    form.setAttribute("method", "dialog");

    const nameLabel = createLabelElement("task-name", "Title: ")
    const nameInput = createFormElement("input", "task-name", "task-name", "text");

    const descLabel = createLabelElement("task-desc", "Description: ");
    const descInput = createFormElement("textarea", "task-desc", "task-desc", null);

    const dateLabel = createLabelElement("task-date", "Due: ");
    const dateInput = createFormElement("input", "task-date", "task-date", "date");

    const prioLabel = createLabelElement("task-priority", "Priority: ");
    const prioSelect = document.createElement("select");
    prioSelect.setAttribute("name", "task-priority");
    prioSelect.setAttribute("id", "task-priority");
    const optionOne = createDOM("option", null, "Low");
    const optionTwo = createDOM("option", null, "Medium");
    const optionThree = createDOM("option", null, "High");

    const closeButton = createDOM("button", "close", "Close");
    closeButton.setAttribute("type", "button");
    const submitButton = createDOM("button", "submit", "Submit");

    prioSelect.append(optionOne, optionTwo, optionThree);
    form.append(nameLabel, nameInput, descLabel, descInput, dateLabel, dateInput, prioLabel, prioSelect, closeButton, submitButton);

    return form;
}

function createAddTaskDialog(project) {
    const dialog = createDOM("dialog", null, "");
    dialog.setAttribute("closedby", "any");
    const formTitle = createDOM("h2", "form-title", "Create Task");
    const form = createTaskForm();

    dialog.append(formTitle, form);

    const closeButton = form.querySelector(".close");
    const submitButton = form.querySelector(".submit");

    closeButton.addEventListener("click", () => {
        dialog.close();
    });

    submitButton.addEventListener("click", () => {
        const formData = new FormData(form);
        const newTask = new Task(formData.get("task-name"), formData.get("task-desc"), formData.get("task-date"), formData.get("task-priority"));
        project.addTask(newTask);
        renderProject(project);
    });

    dialog.addEventListener("close", () => {
        dialog.remove();
    });

    return dialog;
}

function renderProject(project) {
    const main = document.querySelector("main");

    main.textContent = "";

    const headerContainer = createDOM("div", "header-container", "");
    const projectName = createDOM("h2", "project-name", project.name);
    const addTaskButton = createDOM("button", "add-task", "Add Task");
    const taskContainer = createDOM("div", "task-container", "");
    const taskTitle = createDOM("h3", "task-title", "Your Tasks");
    const taskGrid = createDOM("div", "task-grid", "");

    for (const task of project.tasks) {
        const taskCard = createDOM("div", "task-card", "");
        const taskName = createDOM("h4", "task-name", task.title);
        const taskDate = createDOM("p", "task-date", task.dueDate);
        
        taskCard.addEventListener("click", () => {
            const taskDialog = createTaskDialog(task);
            taskContainer.append(taskDialog);
            taskDialog.showModal();
        });

        taskCard.append(taskName, taskDate);
        taskGrid.append(taskCard);
    }

    addTaskButton.addEventListener("click", () => {
        const addTaskDialog = createAddTaskDialog(project);
        main.append(addTaskDialog);
        addTaskDialog.showModal();
    });

    taskContainer.append(taskTitle,taskGrid);
    headerContainer.append(projectName, addTaskButton);
    main.append(headerContainer, taskContainer);
}

function renderSidebar(todo) {
    const sideBar = document.querySelector(".sidebar");
    const title = createDOM("h1", "title", "Todo");
    const viewAll = createDOM("div", "project-row", "All Tasks");

    sideBar.append(title, viewAll);

    for (const project of todo.projects) {
        const projectRow = createDOM("div", "project-row", project.name);
        sideBar.append(projectRow);
    }
}

export {
    renderProject,
    renderSidebar,
}