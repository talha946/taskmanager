const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const addBtn = document.getElementById('addBtn');
const clearAll = document.getElementById('clearAll');
const taskCount = document.getElementById('taskCount');

function updateCount() {
    taskCount.textContent = `${taskList.children.length} Task(s)`;
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) {
        alert('Please enter a task.');
        return;
    }

    const li = document.createElement('li');
    li.textContent = text;

    li.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        li.remove();
        updateCount();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = '';
    updateCount();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

clearAll.addEventListener('click', () => {
    if (confirm('Are you sure you want to delete all tasks?')) {
        taskList.innerHTML = '';
        updateCount();
    }
});
