// Get HTML elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');

// Add task when button is clicked
addBtn.addEventListener('click', addTask);

// Add task when Enter key is pressed
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

// Main function to add a task
function addTask() {
    const taskText = taskInput.value.trim();

    // Check if input is empty
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create a new list item
    const li = document.createElement('li');
    li.className = 'task-item';

    // Create the task text span
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = taskText;

    // Create the Complete button
    const completeBtn = document.createElement('button');
    completeBtn.className = 'complete-btn';
    completeBtn.textContent = '✓ Done';
    completeBtn.addEventListener('click', function() {
        li.classList.toggle('completed');
    });

    // Create the Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '✕ Delete';
    deleteBtn.addEventListener('click', function() {
        li.remove();
        updateCount();
    });

    // Add elements to the list item
    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    // Add list item to the task list
    taskList.appendChild(li);

    // Clear the input field
    taskInput.value = '';

    // Update task count
    updateCount();

    // Focus back to input
    taskInput.focus();
}

// Function to update task count
function updateCount() {
    const totalTasks = taskList.querySelectorAll('.task-item').length;
    taskCount.textContent = totalTasks;

    // Show empty message if no tasks
    if (totalTasks === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.className = 'empty-message';
        emptyMsg.textContent = 'No tasks yet! Add one to get started.';
        taskList.appendChild(emptyMsg);
    } else {
        // Remove empty message if exists
        const emptyMsg = taskList.querySelector('.empty-message');
        if (emptyMsg) {
            emptyMsg.remove();
        }
    }
}

// Initialize with empty message
updateCount();
