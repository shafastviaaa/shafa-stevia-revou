/// Variables to store todo items
let todoList = [];

function validateInpput() {
const todoInput = document.querySelector(".todo-input").value;
const dateInput = document.querySelector(".date-input").value;

if (todoInput === "" || dateInput === "") {
    alert("Please fill in both fields.");
    return false;
}   
console.log("To do:", todoInput);
console.log("Date:", dateInput);
}

function addTask() {

}

function deleteTask() {

}

function filterTodo() {