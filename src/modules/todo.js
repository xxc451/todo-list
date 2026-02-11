import Project from "./project.js";
import { loadProjects, saveProjects } from "./storage.js";

export const todo = (() => {
    let projects;

    function loadInitialProjects() {
        projects = loadProjects();
        console.log(projects);
        if (projects.length === 0) {
            console.log("test");
            addProject(new Project("Default"));
        }
    }

    function getProjects() {
        return projects;
    }

    function addProject(project) {
        projects.push(project);
        saveProjects();
    }

    function deleteProject(project) {
        const index = projects.indexOf(project);
        projects.splice(index, 1);
        saveProjects();
    }

    return { getProjects, addProject, deleteProject, loadInitialProjects, };
})();