const addTodoBtn=document.getElementById("add-todo-btn")
const todoInput=document.getElementById("todo-input")
const todoList=document.getElementById("todo-list")

addTodoBtn.addEventListener("click",function(){
    const todoText=todoInput.value.trim()
    if (todoText!==" "){
        const li=document.createElement("li")
        li.innerHTML=`${todoText}<button class="delete">Delete</button>
        <button class= "update">update</button>`

        todoList.appendChild(li)
        todoInput.value=" ";

        const deleteBtn=li.querySelector(".delete")
        const updateBtn=li.querySelector(".update")
        const textSpan=li.childNodes[0]

        updateBtn.addEventListener("click",function(){
            
                let newValue=prompt("inter new value:",textSpan.textContent)
                if(newValue!==null && newValue.trim()!==""){
                    textSpan.textContent=newValue
                }
            }
        )



        deleteBtn.addEventListener("click",function(){
            todoList.removeChild(li)

            
             
            
        })
        
    }

})