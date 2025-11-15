let Todo = [] ;
function addTodo() {
    const TodoInput = document.getElementById("todo-input") ;
    const TodoDate = document.getElementById("todo-date") ; 

    if (TodoInput.value === '' || TodoDate.value === '') {
        alert ("please fill in both fields." );

    } else {
        Todo.push({ 
            text : TodoInput.value,
            date : TodoDate.value, 
        }) ;

        TodoInput.value = '';
        TodoDate.value = '';

        renderTodo();
    }


    console.log(Todo);
}

function renderTodo(filtered = null) {
   
         const todoList = document.getElementById ("todo-list") ;
         const listToDisplay = filtered ?? Todo;

         todoList.innerHTML = "";

    if (listToDisplay.length === 0) {
        todoList.innerHTML = `<li class="text-gray-500">No todo available</li>`;
        return;
    }
    todoList.innerHTML = "";
    

   

    listToDisplay.forEach((item) =>  {
         const index = Todo.indexOf(item); 
        todoList.innerHTML += `

         <li class="flex justify-between bg-gray-100 p-3 rounded"> 
            <p> 
                <span class="font-semibold">${item.text}</span>
                <span class="text-sm text-gray-500">(${item.date})</span>
            </p>
             <button onclick="deleteTodo(${index})"
                    class="text-red-500 font-bold"> X
            </button>
         </li> 
         `;

    });


}

function deleteTodo(index) {
    Todo.splice(index, 1);
    renderTodo();
}


function clearTodo() {
    Todo = [];
    renderTodo(); 
}

function filterTodo() {
    const today = new Date().toISOString().split("T")[0];
    const filtered = Todo.filter(t => t.date === today);
    renderTodo(filtered);

}
