import { Todo } from "./todo";
/* Project.projects = JSON.parse(localStorage.getItem("projects")) || []; */


export class Project {
    constructor(title,uuid1) {
        this.title = title;
        this.uuid1 = uuid1;
    }

    static projects = [];

    create_projects(title) {
        let project_id = self.crypto.randomUUID();
        const new_project = new Project(title,project_id);
        Project.projects.push(new_project);
        localStorage.setItem("projects", JSON.stringify(Project.projects));

        console.log(Project.projects);
    }

    delete_project(project_id) {
        for (let i=0;i<Project.projects.length;i++) {
            if (Project.projects[i].uuid1 == project_id) {
                Project.projects.splice(i,1);
                localStorage.setItem("projects", JSON.stringify(Project.projects));
                localStorage.setItem("tasks", JSON.stringify(Todo.tasks));

                console.log(Project.projects);
                break;
            } 
           
            
        }
    }


    length_of_project() {
        
        return Project.projects.length;
    }
    project_uuid(i) {
        
        return Project.projects[i].uuid1;
    }
    project_title(i) {
        
        for (let j = 0; j< Project.projects.length; j++) {
            if (Project.projects[j].uuid1 == i) {
                return Project.projects[j].title;
            }
        }
    }
}
Project.projects = JSON.parse(localStorage.getItem("projects")) || [];



export function add_project(x) {
    const new_object = new Project();
    new_object.create_projects(x);
}

export function get_length_project() {
    const new_object = new Project();
    return new_object.length_of_project();
}

export function get_project_id(i) {
    const new_object = new Project();
    return new_object.project_uuid(i);
}

export function get_project_title(i) {
    const new_object = new Project();
    return new_object.project_title(i);
}

export function store_id(i) {
    let id = i;
    return id;
}
export function get_known_id() {
    let i = store_id
}

export function destroy_project(i) {
    const new_object = new Project();
    new_object.delete_project(i);


}


/* export const queen = {
        project_uuid: null

}; */