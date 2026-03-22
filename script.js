document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');
    const themeToggle = document.getElementById('checkbox');

    // App State
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Theme Initialization
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.checked = true;
    }

    // Theme Toggle Handler
    themeToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        }
    });

    // Save state to Local Storage
    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Render a single task element
    const renderTask = (task) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        // Container for checkbox and text
        const leftDiv = document.createElement('div');
        leftDiv.className = 'task-left';

        // Checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        checkbox.setAttribute('aria-label', `Mark task "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`);

        // Container for text and date
        const textContainer = document.createElement('div');
        textContainer.className = 'task-text-container';

        // Task Text
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        // Task Date
        const dateSpan = document.createElement('span');
        dateSpan.className = 'task-date';
        
        // Format date or use fallback for legacy tasks
        const dateStr = task.createdAt || new Date().toLocaleString();
        dateSpan.textContent = dateStr;

        textContainer.appendChild(span);
        textContainer.appendChild(dateSpan);

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(textContainer);

        // Delete Button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '🗑️';
        deleteBtn.setAttribute('aria-label', `Delete task "${task.text}"`);

        li.appendChild(leftDiv);
        li.appendChild(deleteBtn);

        // Event Listeners for this task
        checkbox.addEventListener('change', () => {
            task.completed = checkbox.checked;
            li.classList.toggle('completed', task.completed);
            checkbox.setAttribute('aria-label', `Mark task "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`);
            saveTasks();
        });

        deleteBtn.addEventListener('click', () => {
            // Apply fade out animation
            li.classList.add('fade-out');
            
            // Wait for animation to finish before removing
            setTimeout(() => {
                tasks = tasks.filter(t => t.id !== task.id);
                saveTasks();
                li.remove();
            }, 300); // Wait time matches CSS animation duration
        });

        taskList.appendChild(li);
    };

    // Render all tasks from state
    const renderAllTasks = () => {
        taskList.innerHTML = '';
        tasks.forEach(renderTask);
    };

    // Add new task handler
    const addTask = () => {
        const text = taskInput.value.trim();
        if (text === '') return;

        const newTask = {
            id: Date.now().toString(),
            text: text,
            completed: false,
            createdAt: new Date().toLocaleString()
        };

        tasks.push(newTask);
        saveTasks();
        renderTask(newTask);

        // Reset input
        taskInput.value = '';
        taskInput.focus();
    };

    // Global Event Listeners
    addBtn.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Initialize the app
    renderAllTasks();
});
