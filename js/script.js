const todoForm = document.querySelector('.todo-form');
const todoInput = document.querySelector('.todo-input');
const todoDate = document.querySelector('.todo-date');
const todoList = document.querySelector('.todo-list');
const filterOption = document.querySelector('.filter-todo');
const deleteAllBtn = document.querySelector('.delete-all-btn');

document.addEventListener('DOMContentLoaded', getTodos);
todoForm.addEventListener('submit', addTodo);
todoList.addEventListener('click', handleTodoClick);
filterOption.addEventListener('change', filterTodo);
deleteAllBtn.addEventListener('click', deleteAllTodos);

/**
 * Adds a new todo item when the form is submitted.
  @param {Event} e 
 */
function addTodo(e) {
    e.preventDefault();

    if (todoInput.value.trim() === '' || todoDate.value === '') {
        alert('Please fill out both the task and the date.');
        return;
    }

    const todo = {
        id: Date.now(), 
        text: todoInput.value,
        date: todoDate.value,
        completed: false,
    };

    createTodoElement(todo);

    saveLocalTodo(todo);

    todoInput.value = '';
    todoDate.value = '';
}

/**
 * Creates and appends the HTML for a single todo item to the list.
 * @param {object} todo - 
 */
function createTodoElement(todo) {
    const todoItem = document.createElement('li');
    todoItem.classList.add('todo-item');
    if (todo.completed) {
        todoItem.classList.add('completed');
    }
    todoItem.dataset.id = todo.id; 

    const contentDiv = document.createElement('div');
    contentDiv.classList.add('todo-content');
    todoItem.appendChild(contentDiv);

    const taskText = document.createElement('span');
    taskText.classList.add('task-text');
    taskText.innerText = todo.text;
    contentDiv.appendChild(taskText);

    const dueDate = document.createElement('p');
    dueDate.classList.add('due-date');
    dueDate.innerText = `Due: ${new Date(todo.date).toLocaleDateString()}`;
    contentDiv.appendChild(dueDate);
 
    const actionsDiv = document.createElement('div');
    actionsDiv.classList.add('todo-actions');
    todoItem.appendChild(actionsDiv);

    const completeButton = document.createElement('button');
    completeButton.innerHTML = '<i class="fas fa-check-circle"></i>';
    completeButton.classList.add('complete-btn');
    actionsDiv.appendChild(completeButton);

    const deleteButton = document.createElement('button');
    deleteButton.innerHTML = '<i class="fas fa-trash"></i>';
    deleteButton.classList.add('delete-btn');
    actionsDiv.appendChild(deleteButton);

    todoList.appendChild(todoItem);
}


/**
 * Handles clicks on the complete and delete buttons using event delegation.
 * @param {Event} e 
 */
function handleTodoClick(e) {
    const item = e.target;
    const todo = item.closest('.todo-item');
    if (!todo) return; 

    const todoId = Number(todo.dataset.id);

    if (item.closest('.delete-btn')) {
        todo.remove();
        removeLocalTodo(todoId);
    }

    if (item.closest('.complete-btn')) {
        todo.classList.toggle('completed');
        toggleLocalTodoComplete(todoId);
    }
}

/**
 * Filters todos based on the selected option (All, Completed, Incomplete).
 */
function filterTodo() {
    const todos = todoList.childNodes;
    todos.forEach(function(todo) {
        if (todo.nodeType === Node.ELEMENT_NODE) { 
            switch (filterOption.value) {
                case 'all':
                    todo.style.display = 'flex';
                    break;
                case 'completed':
                    if (todo.classList.contains('completed')) {
                        todo.style.display = 'flex';
                    } else {
                        todo.style.display = 'none';
                    }
                    break;
                case 'incomplete':
                    if (!todo.classList.contains('completed')) {
                        todo.style.display = 'flex';
                    } else {
                        todo.style.display = 'none';
                    }
                    break;
            }
        }
    });
}

/**
 * Deletes all todos from the DOM and local storage.
 */
function deleteAllTodos() {
    while (todoList.firstChild) {
        todoList.removeChild(todoList.firstChild);
    }
    localStorage.removeItem('todos');
}
/**
 * Retrieves todos from local storage.
 * @returns {Array} 
 */
function getTodosFromStorage() {
    let todos;
    if (localStorage.getItem('todos') === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem('todos'));
    }
    return todos;
}

/**
 * Saves a new todo to local storage.
 * @param {object} todo 
 */
function saveLocalTodo(todo) {
    const todos = getTodosFromStorage();
    todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(todos));
}

/**
 * Loads and displays todos from local storage when the page loads.
 */
function getTodos() {
    const todos = getTodosFromStorage();
    todos.forEach(todo => {
        createTodoElement(todo);
    });
}

/**
 * Removes a specific todo from local storage by its ID.
 * @param {number} todoId -
 */
function removeLocalTodo(todoId) {
    const todos = getTodosFromStorage();
    const updatedTodos = todos.filter(todo => todo.id !== todoId);
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
}

/**
 * Toggles the 'completed' status of a todo in local storage.
 * @param {number} todoId 
 */
function toggleLocalTodoComplete(todoId) {
    const todos = getTodosFromStorage();
    const todoIndex = todos.findIndex(todo => todo.id === todoId);
    if (todoIndex > -1) {
        todos[todoIndex].completed = !todos[todoIndex].completed;
    }
    localStorage.setItem('todos', JSON.stringify(todos));
}