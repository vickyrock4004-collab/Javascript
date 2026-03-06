const todoList = [];

function addTodo() {
  const inputElement = document.querySelector('.js-name-input');
  const todoName = inputElement.value;

  todoList.push(todoName)
  console.log(todoList);

  inputElement.value = ''; 
}
