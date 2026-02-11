import { saveProjects } from "./storage.js";

class Task {
    constructor(title, description, dueDate, priority, isDone) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.isDone = true === isDone; 
    }

    update(title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        saveProjects();
    }
}

export default Task;