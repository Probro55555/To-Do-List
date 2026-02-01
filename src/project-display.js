import { get_length_project,get_project_id,get_project_title,destroy_project, Project } from "./project";
import { get_length_titles, queen } from "./todo";
import { king } from "./todo";
import { home,display_project } from "./home";
import { add,destroy,get_length,get_uuid,get_title,details_of_task,edit_details,display_by_title,get_uuid_titles,get_priority,destroy_titles,get_date } from "./todo";
import { format } from "date-fns";






const joker = {
    which: null,
    uuid2: null
};
    const cancel3 = document.querySelector("#cancel1");
      const title3 = document.querySelector("#title1");
        const choose3 = document.querySelector("#choose1");
        const submit3 = document.querySelector("#submit1");
        const dialog3 = document.querySelector(".dialog1"); 
        let f,g;

    cancel3.addEventListener("click",() => {
        dialog3.close();
    });

        title3.addEventListener("input",() => {

                f = title3.value;
                
                
                console.log(f);
            });
            choose3.addEventListener("change",() => {
                g = choose3.value;
                
            });
            submit3.addEventListener("click",(event) => {
                event.preventDefault();
                const final_choose = choose3.value;
                
                
                edit_details(title3.value,choose3.value,king.uuid);
                //heading.textContent = f;
                king.head.textContent = title3.value;
                king.rat.textContent = choose3.value;
                //rating.textContent = plassey;
                dialog3.close();
                
                
                
                
               // display(f,final_choose);
            
                
            });  






export function project_page() {

    const main = document.querySelector(".main");
    const project = document.querySelector(".project");
    main.classList.add("hidden");
    project.classList.remove("hidden");

    let project_id = queen.project_uuid;
    //console.log(project_id);
    
   // return project_id;
    
    //display_cards();
    
   
 
}

  export function display_cards() {
    project_page();
    let project_id = queen.project_uuid;
    let length_project = get_length_project();
    const project = document.querySelector(".project");
    const main = document.querySelector(".main");
    if (!project.classList.contains("hidden")) {
        project.innerHTML = "";
     //for (let i = 0; i < length_project; i ++) { 
        const details1 = document.createElement("div");
        details1.classList.add("details1");
        const heading1 = document.createElement("h1");
        const create_project_buttons = document.createElement("div");
        const delete1 = document.createElement("button");
        delete1.textContent = "Delete";
        delete1.classList.add("delete1");
        heading1.classList.add("heading1");
        heading1.textContent = get_project_title(project_id);
        details1.appendChild(heading1);
        //details1.appendChild(delete1);
        project.appendChild(details1);
        const create_todo_button = document.createElement("button");
        create_project_buttons.appendChild(delete1);
        create_project_buttons.appendChild(create_todo_button);
        create_todo_button.classList.add("create_todo");
        create_todo_button.textContent = "Add"; 
        create_project_buttons.classList.add("create_project_buttons");
        details1.appendChild(create_project_buttons);

        
        delete1.addEventListener("click",() => {
            //console.log(queen.project_uuid);
            destroy_project(queen.project_uuid);
           // console.log(Project.projects);
            details1.remove();
            project.classList.add("hidden");
            main.classList.remove("hidden");
            display_project();

            
        });
     const dialog1 = document.querySelector("#creation");
        create_todo_button.addEventListener("click",() => {
            joker.which = heading1.textContent;
            dialog1.showModal();
        });
    
    
        display_todos();

}
}  

 export function display_todos() {
    //console.log(queen.name4);
    display_by_title(queen.name4);
    const project = document.querySelector(".project");
    const cards2 = document.createElement("div");
    cards2.classList.add("cards2");
    project.appendChild(cards2);

    //cards2.innerHTML = "";
        const title3 = document.querySelector("#title1");
        const choose3 = document.querySelector("#choose1");
        const submit3 = document.querySelector("#submit1");
        const dialog3 = document.querySelector(".dialog1"); 
    for (let i = 0; i < get_length_titles(); i++ ) {
        const details = document.createElement("div");
        details.classList.add("details3");
        const heading = document.createElement("h1");
        heading.classList.add("heading3");
        const rating = document.createElement("h3");
        rating.classList.add("rating3");
        const dates = document.createElement("h3");
        dates.classList.add("dates3");

        const remove = document.createElement("button");
        const edit = document.createElement("button");
        edit.classList.add(".edit3");
        edit.textContent = "Edit";
        
        remove.textContent = "Delete";
        remove.classList.add("destroy3");
        remove.value = get_uuid_titles(i);
        edit.value = get_uuid_titles(i);


         remove.addEventListener("click",() => {
            destroy(remove.value);
            destroy_titles(remove.value);
            details.remove();
        });

        edit.addEventListener("click",() => {
            
            //event.preventDefault();
           
            console.log(edit.value);
            
            const form2 = document.querySelector(".form2");
         
            king.uuid = edit.value;
            king.head = heading;
            king.rat = rating; 
            dialog3.showModal();
           
            title3.value = get_title(king.uuid);
            
            choose3.value = get_priority(king.uuid);
            
           

            
            

            
        });



            let heading_value = get_uuid_titles(i);
        heading.textContent = get_title(heading_value);
        
         
         let rating_value = get_uuid_titles(i);
        rating.textContent = get_priority(rating_value);

        let dates_value = get_uuid_titles(i);
        let not_final_date = get_date(dates_value);
        //const new_date = new Date();
        dates.textContent = format(not_final_date, "dd/MM/yyyy");

       
        
        
    
        
        details.appendChild(heading);
        details.appendChild(rating);
        details.appendChild(dates);
        details.appendChild(remove);
        details.appendChild(edit);
        cards2.appendChild(details);
        

    
    
    }




}
 

const input_date = document.querySelector('input[type="date"]'); 
const today = new Date().toISOString().split("T")[0]; 
input_date.min = today;




const dialog1 = document.querySelector("#creation");
const form1 = document.querySelector("#new1");
const cancel = document.querySelector("#cancel");
const date1 = document.querySelector("#date");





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

    date1.addEventListener("input",() => {
        console.log(date1.value);
    });
    
    const submit = document.querySelector("#btnsubmit");
    submit.addEventListener("click",(event) => {
        event.preventDefault();
        const z = choose.value;
        add(x,z,joker.which,date1.value);
        form1.reset();
        dialog1.close();
        display_cards();
        //display_todos();
        

        
        
    }); 