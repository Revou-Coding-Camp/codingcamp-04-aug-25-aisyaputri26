

let todoList = [];


function validateForm() {
    const todoInput = document.getElementById("todo_input").value.trim();
    const dateInput = document.getElementById("date_input").value;

    //cek kalo inputan kosong
    if (todoInput === "" || dateInput === "") {
        alert("Please enter a todo item and select a date.");
    }

    else {
        //add the todo to the list
        addTodo(todoInput, dateInput);

        //clear the input fields
        document.getElementById("todo_input").value = "";
        document.getElementById("date_input").value = "";
    }

}   

function addTodo(todo, date) {
    //create todo item object
    const todoItem = {
        task: todo,
        date: date
    };

    //add the todo item to the list array
    todoList.push(todoItem);
    //display the updated todo list
    displayTodos();
    //log the updated todo list to the console
    console.log("Todo added:", todoList);
}

function displayTodos() {
    
    // get the todo list element from the DOM
    
    const todoListElement = document.getElementById("todo_table_body");
    todoListElement.innerHTML = ""; // Clear the list before displaying

    //loop through the todoList array and create list items
    todoList.forEach((item, index) => {
       const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.task}</td>
      <td>${item.date}</td>
      <td>${item.status}</td>
      <td>
        <button class="bg-green-500 text-white p-1 rounded toggle-btn" data-index="${index}">${item.status === 'complete' ? 'Mark Incomplete' : 'Mark Complete'}</button>
        <button class="bg-red-500 text-white p-1 rounded delete-btn" data-index="${index}">Delete</button>
      </td>
    `;
    todoListElement.appendChild(row);
    });

    // Re-attach event listeners to dynamically added buttons
  document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', () => {
      const index = button.getAttribute('data-index');
      toggleStatus(index);
    });
  });

  document.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', () => {
      const index = button.getAttribute('data-index');
      deleteTodo(index);
    });
  });
}

function clearTodos() {
    // Clear the todo list array
    todoList = [];
    // Clear the displayed todo list
    displayTodos();
}

function deleteTodo(index) {
    // Remove the todo item from the array
    todoList.splice(index, 1);
    // Update the displayed todo list
    displayTodos();
}   

function toggleStatus(index) {
  todoList[index].status = todoList[index].status === 'complete' ? 'incomplete' : 'complete';
  displayTodos();
}