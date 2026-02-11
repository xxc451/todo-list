import { compareAsc } from "date-fns";
import { saveProjects } from "./storage.js";

class Project {
    constructor(name) {
        this.id = crypto.randomUUID();
        this.name = name;
        this._tasks = [];
    }

    get tasks() {
        this._tasks.sort((a, b) => compareAsc(a.dueDate, b.dueDate));
        return this._tasks;
    }

    addTask(task) {
        this._tasks.push(task);
        saveProjects();
    }

    removeTask(task) {
        const index = this._tasks.indexOf(task);
        this._tasks.splice(index, 1);
        saveProjects();
    }
}

export default Project;
