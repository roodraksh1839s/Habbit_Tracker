import { getTasks, saveTasks } from './storage.js';

const taskList = document.getElementById('task-list');
const addTaskForm = document.getElementById('add-task-form');
const taskNameInput = document.getElementById('task-name');
const taskColorInput = document.getElementById('task-color');

function renderTasks() {
    const tasks = getTasks();
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="text-muted text-center">No tasks added yet. Add one below!</li>';
        return;
    }

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'flex justify-between items-center card mb-2';
        li.style.borderLeft = `4px solid ${task.color}`;

        li.innerHTML = `
      <div class="flex items-center gap-2">
        <span class="w-4 h-4 rounded-full" style="background-color: ${task.color}"></span>
        <span class="font-medium">${task.name}</span>
      </div>
      <button class="btn btn-danger" data-id="${task.id}">Delete</button>
    `;

        taskList.appendChild(li);
    });

    // Attach event listeners to delete buttons
    document.querySelectorAll('.btn-danger').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            deleteTask(id);
        });
    });
}

function addTask(e) {
    e.preventDefault();
    const name = taskNameInput.value.trim();
    const color = taskColorInput.value;

    if (!name) return;

    const tasks = getTasks();
    const newTask = {
        id: Date.now().toString(),
        name,
        color
    };

    tasks.push(newTask);
    saveTasks(tasks);

    taskNameInput.value = '';
    renderTasks();
}

function deleteTask(id) {
    if (!confirm('Are you sure you want to delete this task?')) return;

    let tasks = getTasks();
    tasks = tasks.filter(t => t.id !== id);
    saveTasks(tasks);
    renderTasks();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
    addTaskForm.addEventListener('submit', addTask);
});
