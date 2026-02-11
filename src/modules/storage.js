import Project from "./project.js";
import Task from "./task.js";
import { todo } from "./todo.js";

function storageAvailable(type) {
    let storage;
    try {
        storage = window[type];
        const x = "__storage_test__";
        storage.setItem(x, x);
        storage.removeItem(x);
        return true;
    } catch (e) {
        return (
            e instanceof DOMException &&
            e.name === "QuotaExceededError" &&
            // acknowledge QuotaExceededError only if there's something already stored
            storage &&
            storage.length !== 0
        );
    }
}

const isAvailable = storageAvailable("localStorage");

function saveProjects() {
    if (isAvailable) {
        localStorage.setItem("projects", JSON.stringify(todo.getProjects()));
    }
}

function loadProjects() {
    if (isAvailable) {
        const projectJSON = localStorage.getItem("projects");
        if (!projectJSON || projectJSON === "undefined") {
            return [];
        }

        const projects = JSON.parse(projectJSON).map((p) => {
            const project = new Project(p.name);
            p._tasks.forEach((task) => {
                project.addTask(
                    new Task(
                        task.title,
                        task.description,
                        task.dueDate,
                        task.priority,
                        task.isDone,
                    ),
                );
            });
            return project;
        });

        return projects;
    }
}

export { saveProjects, loadProjects };
