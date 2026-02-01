//Todo.tasks = JSON.parse(localStorage.getItem("tasks")) || [];
//Todo.titles = JSON.parse(localStorage.getItem("titles")) || [];


export class Todo {
    constructor(title,priority,uuid,project_name,date) {
        this.title = title;
        this.priority = priority;
        this.uuid = uuid;
        this.project_name = project_name;
        this.date = date;
        
    }
    
static tasks = [];
static titles = [];


    create_tasks(title,priority,project_names,date) {
        let task_id = self.crypto.randomUUID();
        const new_task = new Todo(title,priority,task_id,project_names,date);
        Todo.tasks.push(new_task);
        localStorage.setItem("tasks", JSON.stringify(Todo.tasks));

        console.log(Todo.tasks);
    }

    delete_tasks(task_id) {
        for (let i=0;i<Todo.tasks.length;i++) {
            if (Todo.tasks[i].uuid == task_id) {
                Todo.tasks.splice(i,1);
                localStorage.setItem("tasks", JSON.stringify(Todo.tasks));
                console.log(Todo.tasks);
                break;
            } 
           
            
        }
    }

    delete_tasks_titles(title_id) {
        for (let i = 0; i < Todo.titles.length; i++) {
            if (Todo.titles[i] == title_id) {
                Todo.titles.splice(i,1);
                 //localStorage.setItem("titles", JSON.stringify(Todo.titles));
                console.log(Todo.titles);
                break;
            }
        }
    }
    
    
    
    
    length_of() {
        
        return Todo.tasks.length;
    }

    length_of_titles() {
        
        return Todo.titles.length;
    }

    uuid_get(i) {
        
        let number1 = i;
        return Todo.tasks[number1].uuid;

    }

    uuid_get_titles(i) {
        
        return Todo.titles[i];
    }

    index_of(i) {
        
        for (let j = 0; j < Todo.tasks.length; j++) {
            if (i == Todo.tasks[j].uuid) {
                return j;
                
            }
            
        }

    }
    give_details(i) {
        
        return Todo.tasks[i].title;
    }
    
    edit(begin,importance,identification) {
        for (let i = 0; i < Todo.tasks.length;i++) {
            if (Todo.tasks[i].uuid == identification) {
                Todo.tasks[i].title = begin;
                Todo.tasks[i].priority = importance;
                localStorage.setItem("tasks", JSON.stringify(Todo.tasks));
                console.log(Todo.tasks);
                break;
            }
        }
    }




    title_read(i) {
        
        for (let j = 0; j < Todo.tasks.length;j++) {
            if (Todo.tasks[j].uuid == i) {
                return Todo.tasks[j].title;
            }
        }
        //return Todo.tasks[i].title;
    }

    reads_title(i) {
        Todo.titles.length = 0;
        for (let j = 0; j < Todo.tasks.length;j++) {
            if (Todo.tasks[j].project_name == i) {
                Todo.titles.push(Todo.tasks[j].uuid);
                //localStorage.setItem("titles", JSON.stringify(Todo.titles));
            }
        }
        console.log(Todo.titles);
    }


    priority_read(i) {
        
        for (let j = 0; j < Todo.tasks.length;j++) {
            if (Todo.tasks[j].uuid == i) {
                return Todo.tasks[j].priority;
            }
        }
        //return Todo.tasks[i].priority;
    }

    date_read(i) {
        
        for (let j = 0; j < Todo.tasks.length; j++) {
            if (Todo.tasks[j].uuid == i) {
                return Todo.tasks[j].date;
            }
        }
    }


}

Todo.tasks = JSON.parse(localStorage.getItem("tasks")) || [];

export function add(x,y,z,a) {

    const new_object = new Todo();
    new_object.create_tasks(x,y,z,a);
}
export function get_length() {
    const new_objects = new Todo();
    return new_objects.length_of();
    
}

export function destroy(code) {

    const new_object = new Todo();
    new_object.delete_tasks(code);
}

export function destroy_titles(code) {
    const new_object = new Todo();
    new_object.delete_tasks_titles(code);
}


export function get_uuid(i) {
    const new_objects = new Todo();
    return new_objects.uuid_get(i);
}

export function get_uuid_titles(i) {
    const new_object = new Todo();
    return new_object.uuid_get_titles(i);
}

export function details_of_task(aadhar) {
    const new_object = new Todo();
    let a =  new_object.index_of(aadhar);
    let b = new_object.give_details(a);
    return b;
    


}

export function edit_details(title,priority,iden) {
    const new_object = new Todo();
    new_object.edit(title,priority,iden);
}
export function get_title(i) {
    const new_object = new Todo();
    return new_object.title_read(i);
}
export function get_priority(i) {
    const new_object = new Todo();
    return new_object.priority_read(i);
}

export function get_date(i) {
    const new_object = new Todo();
    return new_object.date_read(i);
}


export function display_by_title(i) {
    const new_object = new Todo();
    new_object.reads_title(i);
}

export function get_length_titles() {
    const new_object = new Todo();
    return new_object.length_of_titles();
}





export const king = {
    
    uuid: null,
    head: null,
    rat : null
};



export const queen = {
    project_uuid: null,
    name4: null

};
