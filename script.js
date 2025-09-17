const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const dueDateInput = document.getElementById('dueDate');
const priorityInput = document.getElementById('priority');
const taskList = document.getElementById('taskList');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filters button');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let editIndex = -1;
let currentFilter = 'all';

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';
  const searchText = searchInput.value.toLowerCase();

  tasks.forEach((task, index) => {
    if (
      (currentFilter === 'completed' && !task.completed) ||
      (currentFilter === 'incomplete' && task.completed) ||
      (!task.text.toLowerCase().includes(searchText))
    ) {
      return;
    }

    const li = document.createElement('li');
    setTimeout(() => li.classList.add('show'), 10);
    if (task.completed) li.classList.add('completed');

    const span = document.createElement('span');
    span.textContent = task.text;
    span.addEventListener('click', () => toggleComplete(index));

    const due = document.createElement('span');
    due.textContent = task.dueDate ? `📅 ${task.dueDate}` : '';
    due.classList.add('due-date');

    const category = document.createElement('span');
    category.textContent = task.priority;
    category.classList.add('priority', task.priority);

    const actions = document.createElement('div');
    actions.classList.add('actions');

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.classList.add('edit');
    editBtn.onclick = () => startEdit(index);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete');
    deleteBtn.onclick = () => deleteTask(index);

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    const left = document.createElement('div');
    left.appendChild(span);
    left.appendChild(category);
    left.appendChild(due);

    li.appendChild(left);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
  saveTasks();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  const dueDate = dueDateInput.value;
  const priority = priorityInput.value;

  if (text === '') return;

  if (editIndex >= 0) {
    tasks[editIndex].text = text;
    tasks[editIndex].dueDate = dueDate;
    tasks[editIndex].priority = priority;
    editIndex = -1;
  } else {
    tasks.push({ text, completed: false, dueDate, priority });
  }

  input.value = '';
  dueDateInput.value = '';
  priorityInput.value = 'personal';
  renderTasks();
});

function startEdit(index) {
  input.value = tasks[index].text;
  dueDateInput.value = tasks[index].dueDate;
  priorityInput.value = tasks[index].priority;
  editIndex = index;
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

searchInput.addEventListener('input', renderTasks);

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.getAttribute('data-filter');
    renderTasks();
  });
});

renderTasks();