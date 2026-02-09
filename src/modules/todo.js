class Todo {
    constructor() {
        this.projects = [];
    }

    addProject(project) {
        this.projects.push(project);
    }

    deleteProject(project) {
        const index = this.projects.indexOf(project);
        this.projects.splice(index, 1);
    }
}

export default Todo;