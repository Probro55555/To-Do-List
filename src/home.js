import { get_length, get_uuid, Todo } from "./todo";
import { add,destroy,details_of_task,edit_details,get_title,get_priority } from "./todo";
import { project_page,display_cards } from "./project-display";
import { Project,add_project,get_length_project, get_project_id, get_project_title} from "./project";
import { queen } from "./todo";




  /* const king = {
        uuid: null, 
        head: null,
        rat: null 
    };  */

/*  const queen = {
        project_uuid: null

}; */
    //add_project("Project-1");

    /* const create = document.querySelector("#create");
    const dialog1 = document.querySelector("#creation");
    const form1 = document.querySelector("#new1");

    create.addEventListener("click",() => {
        dialog1.showModal();
        
    });
    const cancel = document.querySelector("#cancel");
    cancel.addEventListener("click",() => {
        
        dialog1.close();
    });
    let x,y;
    const title = document.querySelector("#title");
    title.addEventListener("input",() => {
         x = title.value;
    });
    const choose = document.querySelector("#choose");
    
    choose.addEventListener("change",() => {
         y = choose.value;
         //console.log(y);
    });
    
    const submit = document.querySelector("#btnsubmit");
    submit.addEventListener("click",(event) => {
        event.preventDefault();
        //const new_object = new Todo();
        //new_object.create_tasks(x,y);
        const z = choose.value;
        add(x,z);
        form1.reset();
        dialog1.close();
        display();
        
    });
    const title1 = document.querySelector("#title1");
        const choose1 = document.querySelector("#choose1");
        const submit1 = document.querySelector("#submit1");
        const dialog3 = document.querySelector(".dialog1");
       
        let f,g;
        title1.addEventListener("input",() => {

                f = title1.value;
                
                
                console.log(f);
            });
            choose1.addEventListener("change",() => {
                g = choose1.value;
                
            });
            submit1.addEventListener("click",(event) => {
                event.preventDefault();
                const final_choose = choose.value;
                
                
                edit_details(title1.value,choose1.value,king.uuid);
                //heading.textContent = f;
                king.head.textContent = title1.value;
                king.rat.textContent = choose1.value;
                //rating.textContent = plassey;
                dialog3.close();
                
                
                
                
               // display(f,final_choose);
            
                
            });   */
     const main = document.querySelector(".main");
    const project = document.querySelector(".project");
    const mine = document.querySelector(".mine");
    const home1 = document.querySelector("#home1");
    home1.addEventListener("click",() => {
        main.classList.remove("hidden");
        project.classList.add("hidden");
        home();

    });

   

    mine.addEventListener("click",() => {
        
        //console.log(queen.project_uuid);
        display_cards();
    }); 


    const projectbtnsubmit = document.querySelector("#probtnsubmit");
    const projectbtncancel = document.querySelector("#probtncancel");
    const project_creation = document.querySelector("#project_creation");
    const create_project = document.querySelector("#create_project");
    const title_project = document.querySelector("#title_project");
    const project_form = document.querySelector("#create_a_project"); 
    
    create_project.addEventListener("click",() => {
        project_creation.showModal();
    });
    let project_title;
    title_project.addEventListener("input",() => {
        project_title = title_project.value;
    });

    projectbtncancel.addEventListener("click",() => {
        project_creation.close();

    });

    projectbtnsubmit.addEventListener("click",(event) => {
        event.preventDefault();
        add_project(project_title);
        project_form.reset();
        project_creation.close();
        display_project();

    });

    

export  function home() {
    const content = document.querySelector(".content");
    //content.classList.add("content");
    //document.body.appendChild(content);

    //const side = document.querySelector(".sidebar");
    //side.classList.add("sidebar");
    //content.appendChild(side);

    //const main = document.querySelector(".main");
    //main.classList.add("main");
    //content.appendChild(main);

    
    
    
    /* const create = document.querySelector("#create");
    const dialog1 = document.querySelector("#creation");

    create.addEventListener("click",() => {
        dialog1.showModal();
        
    });
    const cancel = document.querySelector("#cancel");
    cancel.addEventListener("click",() => {
        
        dialog1.close();
    }); */

    /* const projectbtnsubmit = document.querySelector("#probtnsubmit");
    const projectbtncancel = document.querySelector("#probtncancel");
    const project_creation = document.querySelector("#project_creation");
    const create_project = document.querySelector("#create_project");
    
    create_project.addEventListener("click",() => {
        project_creation.showModal();
    });

    projectbtncancel.addEventListener("click",() => {
        project_creation.close();
    });

    projectbtnsubmit.addEventListener("click",() => {
        

    }); */
    
 
/* const form1 = document.querySelector("#new1"); */


/* let x;
let y; */
   

    /* const title = document.querySelector("#title");
    title.addEventListener("input",() => {
         x = title.value;
    });
    const choose = document.querySelector("#choose");
    
    choose.addEventListener("change",() => {
         y = choose.value;
         //console.log(y);
    });
    
    const submit = document.querySelector("#btnsubmit");
    submit.addEventListener("click",(event) => {
        event.preventDefault();
        //const new_object = new Todo();
        //new_object.create_tasks(x,y);
        const z = choose.value;
        add(x,z);
        form1.reset();
        dialog1.close();
        display();
        
    });
    const title1 = document.querySelector("#title1");
        const choose1 = document.querySelector("#choose1");
        const submit1 = document.querySelector("#submit1");
        const dialog3 = document.querySelector(".dialog1");
       
        let f,g;
        title1.addEventListener("input",() => {

                f = title1.value;
                
                
                console.log(f);
            });
            choose1.addEventListener("change",() => {
                g = choose1.value;
                
            });
            submit1.addEventListener("click",(event) => {
                event.preventDefault();
                const final_choose = choose.value;
                
                
                edit_details(title1.value,choose1.value,king.uuid);
                //heading.textContent = f;
                king.head.textContent = title1.value;
                king.rat.textContent = choose1.value;
                //rating.textContent = plassey;
                dialog3.close();
                
                
                
                
               // display(f,final_choose);
            
                
            });  */
     
}

/*  export function display() {
       
    
    
    let length_of = get_length();
    console.log(length_of);
    //let k = length_of - 1;
    const cards = document.querySelector(".cards");
    cards.innerHTML = "";
        const title = document.querySelector("#title1");
        const choose = document.querySelector("#choose1");
        const submit = document.querySelector("#submit1");
        const dialog1 = document.querySelector(".dialog1");
       
      
   
    for (let i = 0; i < length_of; i ++) {
        
        
        
        const details = document.createElement("div");
        details.classList.add("details");
        const heading = document.createElement("h1");
        heading.classList.add("heading");
        const rating = document.createElement("h3");
        rating.classList.add("rating");
        const remove = document.createElement("button");
        const edit = document.createElement("button");
        edit.classList.add(".edit");
        edit.textContent = "Edit";
        
        remove.textContent = "Delete";
        remove.classList.add("destroy");
        remove.value = get_uuid(i);
        edit.value = get_uuid(i);
        
        
        
    

        remove.addEventListener("click",() => {
            destroy(remove.value);
            details.remove();
        });

        edit.addEventListener("click",(event) => {
            
            event.preventDefault();
           
            console.log(edit.value);
            
            const form2 = document.querySelector(".form2");
         
            king.uuid = edit.value;
            king.head = heading;
            king.rat = rating; 
            dialog1.showModal();
           
            title.value = get_title(king.uuid);
            
            choose.value = get_priority(king.uuid);
            
           

            
            

            
        });
      
        
        
            let heading_value = get_uuid(i);
        heading.textContent = get_title(heading_value);
        
         
         let rating_value = get_uuid(i);
        rating.textContent = get_priority(rating_value);

       
        
        
    
        
        details.appendChild(heading);
        details.appendChild(rating);
        details.appendChild(remove);
        details.appendChild(edit);
        cards.appendChild(details);
        
    }
    
} 
 */
export function display_project() {
    
    mine.innerHTML = "";
   const cards = document.querySelector(".cards");
   cards.innerHTML = "";
    
    const sidebar = document.querySelector(".sidebar");
    let no_of_projects = get_length_project();
    console.log(no_of_projects);
    
    for (let i = 0; i < no_of_projects; i++) {
        const project_bar = document.createElement("div");
        project_bar.value = get_project_id(i);
        project_bar.textContent = get_project_title(project_bar.value);
        //console.log(project_bar.value);
        project_bar.style.color = "white";
        project_bar.classList.add("below_mine");
        
        
        mine.appendChild(project_bar);

        project_bar.addEventListener("click",() => {
            //console.log(project_bar.value);
            queen.project_uuid = project_bar.value;
            queen.name4 = project_bar.textContent;
        });

         


    }
    display_project_cards();
}

export function display_project_cards() {
const cards = document.querySelector(".cards");
cards.innerHTML = "";
    for (let i = 0; i <get_length_project(); i++) {
        const details = document.createElement("div");
        const heading = document.createElement("h1");
        details.classList.add("details");
        heading.classList.add("heading"); 
        details.value = get_project_id(i);
        let heading_value = get_project_id(i);
        heading.textContent = get_project_title(heading_value);
        
        details.appendChild(heading);
        cards.appendChild(details); 

        details.addEventListener("click",() => {
            queen.project_uuid = details.value;
            display_cards();
        });
    }
}

// Hydrate state
Project.projects = JSON.parse(localStorage.getItem("projects")) || [];
Todo.tasks = JSON.parse(localStorage.getItem("tasks")) || [];
Todo.titles = JSON.parse(localStorage.getItem("titles")) || [];

// Render on load
display_project();   // fills project sidebar
//display_cards();     // shows todos of currently selected project (if any)







 




