import Task from "./task.js";
import closeImage from "../img/close.svg";
import Project from "./project.js";
import { format } from "date-fns";
import { saveProjects } from "./storage.js";

const appContainer = document.querySelector(".app-container");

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

function createFormElement(element, id, name, type, value, isRequired) {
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
    if (value) {
        if (element === "textarea") {
            node.defaultValue = value;
        } else {
            node.setAttribute("value", value);
        }
    }
    node.required = isRequired;
    return node;
}

function createDatePrio(task) {
    const container = createDOM("div", "task-date-prio", "");
    const date = createDOM(
        "p",
        "task-date",
        format(task.dueDate, "yyyy-MM-dd"),
    );
    const prio = createDOM("p", "task-prio", `${task.priority} Priority`);
    prio.classList.add(task.priority);
    container.append(date, prio);
    return container;
}

function createTaskDialog(task, project) {
    const dialog = document.createElement("dialog");
    dialog.setAttribute("closedby", "any");

    const dialogHeader = createDOM("div", "dialog-header", "");
    const taskDetail = createDOM("h2", "task-detail", "Task Details");
    const closeButton = createDOM("button", "x-close", "");
    const closeIcon = createDOM("img", "close-icon", "");
    closeIcon.setAttribute("src", closeImage);
    dialogHeader.append(taskDetail, closeButton);
    closeButton.append(closeIcon);

    const taskTitle = createDOM("h3", "dialog-task-title", task.title);
    const taskDatePrio = createDatePrio(task);
    const taskDescription = createDOM(
        "p",
        "dialog-task-desc",
        task.description,
    );
    const deleteTaskButton = createDOM("button", "close", "Delete Task");
    const editTaskButton = createDOM("button", "edit-task", "Edit Task");

    dialog.addEventListener("close", () => {
        dialog.remove();
    });

    deleteTaskButton.addEventListener("click", () => {
        if (confirm("Are you sure?")) {
            project.removeTask(task);
            renderProject(project);
        }
    });

    editTaskButton.addEventListener("click", () => {
        const editTaskDialog = createEditTaskDialog(task, project);
        appContainer.append(editTaskDialog);
        dialog.close();
        editTaskDialog.showModal();
    });

    closeButton.addEventListener("click", () => {
        dialog.close();
    });

    dialog.append(
        dialogHeader,
        taskTitle,
        taskDatePrio,
        taskDescription,
        deleteTaskButton,
        editTaskButton,
    );
    return dialog;
}

function createTaskForm(task) {
    const form = createDOM("form", null, "");
    form.setAttribute("method", "dialog");

    const nameLabel = createLabelElement("task-name", "Title: ");
    const nameInput = createFormElement(
        "input",
        "task-name",
        "task-name",
        "text",
        task?.title,
        true,
    );

    const descLabel = createLabelElement("task-desc", "Description: ");
    const descInput = createFormElement(
        "textarea",
        "task-desc",
        "task-desc",
        null,
        task?.description,
        false,
    );

    const formatDate = task ? format(task.dueDate, "yyyy-MM-dd") : null;
    const dateLabel = createLabelElement("task-date", "Due: ");
    const dateInput = createFormElement(
        "input",
        "task-date",
        "task-date",
        "date",
        formatDate,
        true,
    );

    const prioLabel = createLabelElement("task-priority", "Priority: ");
    const prioSelect = document.createElement("select");
    prioSelect.setAttribute("name", "task-priority");
    prioSelect.setAttribute("id", "task-priority");
    const optionOne = createDOM("option", null, "Low");
    const optionTwo = createDOM("option", null, "Medium");
    const optionThree = createDOM("option", null, "High");

    switch (task?.priority) {
        case "Low":
            optionOne.selected = true;
            break;
        case "Medium":
            optionTwo.selected = true;
            break;
        case "High":
            optionThree.selected = true;
            break;
    }

    const closeButton = createDOM("button", "close", "Close");
    closeButton.setAttribute("type", "button");
    const submitButton = createDOM("button", "submit", "Submit");

    prioSelect.append(optionOne, optionTwo, optionThree);
    form.append(
        nameLabel,
        nameInput,
        descLabel,
        descInput,
        dateLabel,
        dateInput,
        prioLabel,
        prioSelect,
        closeButton,
        submitButton,
    );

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
        if (form.checkValidity()) {
            const formData = new FormData(form);
            const newTask = new Task(
                formData.get("task-name"),
                formData.get("task-desc"),
                formData.get("task-date"),
                formData.get("task-priority"),
            );
            project.addTask(newTask);
            renderProject(project);
        }
    });

    dialog.addEventListener("close", () => {
        dialog.remove();
    });

    return dialog;
}

function createEditTaskDialog(task, project) {
    const dialog = createDOM("dialog", null, "");
    dialog.setAttribute("closedby", "any");
    const formTitle = createDOM("h2", "form-title", "Edit Task");
    const form = createTaskForm(task);

    const closeButton = form.querySelector(".close");
    const submitButton = form.querySelector(".submit");

    closeButton.addEventListener("click", () => {
        dialog.close();
    });

    submitButton.addEventListener("click", () => {
        if (form.checkValidity()) {
            const formData = new FormData(form);
            task.update(
                formData.get("task-name"),
                formData.get("task-desc"),
                formData.get("task-date"),
                formData.get("task-priority"),
            );
            renderProject(project);
        }
    });

    dialog.addEventListener("close", () => {
        dialog.remove();
    });

    dialog.append(formTitle, form);

    return dialog;
}

function createAddProjectDialog(todo) {
    const dialog = createDOM("dialog", null, "");
    dialog.setAttribute("closedby", "any");
    const formTitle = createDOM("h2", "form-title", "Create Project");

    const form = createDOM("form", null, "");
    form.setAttribute("method", "dialog");
    const nameLabel = createLabelElement("project-name", "Project Name: ");
    const nameInput = createFormElement(
        "input",
        "project-name",
        "project-name",
        "text",
        null,
    );
    const closeButton = createDOM("button", "close", "Close");
    closeButton.setAttribute("type", "button");
    const submitButton = createDOM("button", "submit", "Submit");

    form.append(nameLabel, nameInput, closeButton, submitButton);

    dialog.append(formTitle, form);

    closeButton.addEventListener("click", () => {
        dialog.close();
    });

    submitButton.addEventListener("click", () => {
        const formData = new FormData(form);
        const newProject = new Project(formData.get("project-name"));
        todo.addProject(newProject);
        const projectRow = createProjectRow(todo, newProject, false);
        const addButton = document.querySelector(".sidebar > button");
        addButton.before(projectRow);
    });

    dialog.addEventListener("close", () => {
        dialog.remove();
    });

    return dialog;
}

function createProjectRow(todo, project, isDefault) {
    const projectRow = createDOM("div", "project-row", project.name);

    projectRow.addEventListener("click", () => {
        const currSelected = document.querySelector(".selected");
        currSelected.classList.remove("selected");
        projectRow.classList.add("selected");
        renderProject(project);
    });

    if (isDefault) {
        projectRow.classList.add("selected");
    } else {
        const deleteButton = createDOM("button", "project-delete", "");
        const closeIcon = createDOM("img", "project-close", "");
        closeIcon.setAttribute("src", closeImage);
        deleteButton.append(closeIcon);
        projectRow.append(deleteButton);

        deleteButton.addEventListener("click", (e) => {
            e.stopPropagation();
            if (confirm("Are you sure?")) {
                todo.deleteProject(project);
                if (projectRow.classList.contains("selected")) {
                    renderSidebar(todo);
                    renderProject(todo.getProjects()[0]);
                } else {
                    projectRow.remove();
                }
            }
        });
    }

    return projectRow;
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
        const checkBox = createFormElement(
            "input",
            "checkbox",
            null,
            "checkbox",
            null,
        );
        const taskName = createDOM("h4", "task-name", task.title);
        const taskDatePrio = createDatePrio(task);

        if (task.isDone) {
            checkBox.checked = true;
            taskName.classList.add("strike");
        }

        taskCard.addEventListener("click", () => {
            const taskDialog = createTaskDialog(task, project);
            taskContainer.append(taskDialog);
            taskDialog.showModal();
        });

        checkBox.addEventListener("click", (e) => {
            e.stopPropagation();
        });

        checkBox.addEventListener("change", () => {
            task.isDone = checkBox.checked;
            if (task.isDone) {
                taskName.classList.add("strike");
            } else {
                taskName.classList.remove("strike");
            }
            saveProjects();
        });

        taskCard.append(checkBox, taskName, taskDatePrio);
        taskGrid.append(taskCard);
    }

    addTaskButton.addEventListener("click", () => {
        const addTaskDialog = createAddTaskDialog(project);
        main.append(addTaskDialog);
        addTaskDialog.showModal();
    });

    taskContainer.append(taskTitle, taskGrid);
    headerContainer.append(projectName, addTaskButton);
    main.append(headerContainer, taskContainer);
}

function renderSidebar(todo) {
    const sideBar = document.querySelector(".sidebar");

    sideBar.textContent = "";

    const title = createDOM("h1", "title", "Todo");

    sideBar.append(title);

    for (let i = 0; i < todo.getProjects().length; i++) {
        const project = todo.getProjects()[i];
        const projectRow = createProjectRow(todo, project, i === 0);

        projectRow.addEventListener("click", () => {
            const currSelected = document.querySelector(".selected");
            currSelected.classList.remove("selected");
            projectRow.classList.add("selected");
            renderProject(project);
        });

        sideBar.append(projectRow);
    }
    const addProjectButton = createDOM("button", "add-task", "New Project");
    addProjectButton.addEventListener("click", () => {
        const dialog = createAddProjectDialog(todo);
        sideBar.append(dialog);
        dialog.showModal();
    });
    sideBar.append(addProjectButton);
}

export { renderProject, renderSidebar };
