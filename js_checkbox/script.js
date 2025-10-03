let input = document.getElementById('input_to_list');
let parentElement = document.getElementById('task_list');
window.addEventListener('DOMContentLoaded', () => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    savedTasks.forEach(task => renderTask(task.text, task.completed));
});
function toDoList() {
    const taskText = input.value.trim();
    if (taskText === '') return;
    renderTask(taskText, false);
    saveTask(taskText, false);
    input.value = '';
}
function renderTask(text, completed) {
    const taskContainer = document.createElement('div');
    taskContainer.classList.add('task-container');
    const newDiv = document.createElement('p');
    newDiv.textContent = text;
    newDiv.classList.add('task-text');
    if (completed) newDiv.classList.add('completed');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task-checkbox');
    checkbox.checked = completed;
    checkbox.addEventListener('change', function () {
        newDiv.classList.toggle('completed', checkbox.checked);
        updateStorage();
    });
    const editButton = document.createElement('button');
    editButton.textContent = 'Редактировать';
    editButton.classList.add('task-edit');
    editButton.addEventListener('click', function () {
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.value = newDiv.textContent;
        editInput.classList.add('task-edit-input');
        const saveButton = document.createElement('button');
        saveButton.textContent = 'Сохранить';
        saveButton.classList.add('task-save');
        saveButton.addEventListener('click', function () {
            newDiv.textContent = editInput.value;
            taskContainer.replaceChild(newDiv, editInput);
            taskContainer.replaceChild(editButton, saveButton);
            updateStorage();
        });
        taskContainer.replaceChild(editInput, newDiv);
        taskContainer.replaceChild(saveButton, editButton);
    });
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Удалить';
    removeButton.classList.add('task-remove');
    removeButton.addEventListener('click', function () {
        taskContainer.remove();
        updateStorage();
    });
    taskContainer.appendChild(checkbox);
    taskContainer.appendChild(newDiv);
    taskContainer.appendChild(editButton);
    taskContainer.appendChild(removeButton);
    parentElement.appendChild(taskContainer);
}
function saveTask(text, completed) {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push({ text, completed });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function updateStorage() {
    const tasks = [];
    document.querySelectorAll('.task-container').forEach(container => {
        const text = container.querySelector('.task-text')?.textContent || '';
        const completed = container.querySelector('.task-checkbox')?.checked || false;
        tasks.push({ text, completed });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
