import "./style/style.css";
import { todo } from "./modules/todo.js";
import { renderProject, renderSidebar } from "./modules/displayController.js";

todo.loadInitialProjects();

renderProject(todo.getProjects()[0]);
renderSidebar(todo);
