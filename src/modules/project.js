import { compareAsc } from "date-fns";

class Project {
    constructor(name) {
        this.id = crypto.randomUUID();
        this.name = name;
        this._tasks = [];
    }

    get tasks() {
        this._tasks.sort((a ,b) => compareAsc(a.dueDate, b.dueDate));
        return this._tasks;
    }

    addTask(task) {
        this._tasks.push(task);
    }

    removeTask(task) {
        const index = this._tasks.indexOf(task);
        this._tasks.splice(index, 1);
    }
}

export default Project;