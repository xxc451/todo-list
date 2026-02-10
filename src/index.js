import "./style/style.css";
import Project from "./modules/project.js";
import Task from "./modules/task.js";
import Todo from "./modules/todo.js";
import { renderProject, renderSidebar } from "./modules/displayController.js";
import { format } from "date-fns";

const defaultProject = new Project("Default");
for (let i = 0; i < 10; i++) {
    defaultProject.addTask(new Task("Finish TOP", "Need to finish TOP", format(new Date(), "yyyy-MM-dd"), "High"));
}

const todo = new Todo();
todo.addProject(defaultProject);
for (let i = 0; i < 10; i++) {
    todo.addProject(new Project("test"));
}

renderProject(defaultProject);
renderSidebar(todo);