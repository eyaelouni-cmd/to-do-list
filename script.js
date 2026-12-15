document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'eya-todo-tasks-v1';

  let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
    { id: 1, text: 'Finaliser le dépôt GitHub du TP Web', completed: false },
    { id: 2, text: 'Réviser les requêtes SQL', completed: true }
  ];
  let currentFilter = 'all';

  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const feedbackMsg = document.getElementById('feedback-msg');
  const todoList = document.getElementById('todo-list');
  const remainingCount = document.getElementById('remaining-count');
  const clearCompletedBtn = document.getElementById('clear-completed');
  const filterButtons = document.querySelectorAll('.filter-btn');

  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function updateCounter() {
    const activeTasks = tasks.filter((task) => !task.completed).length;
    remainingCount.textContent =
      activeTasks <= 1 ? `${activeTasks} tâche restante` : `${activeTasks} tâches restantes`;
  }

  function renderTasks() {
    todoList.innerHTML = '';

    const filteredTasks = tasks.filter((task) => {
      if (currentFilter === 'active') return !task.completed;
      if (currentFilter === 'completed') return task.completed;
      return true;
    });

    if (filteredTasks.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'empty-state';
      emptyLi.textContent = 'Aucune tâche dans cette catégorie.';
      todoList.appendChild(emptyLi);
      updateCounter();
      return;
    }

    filteredTasks.forEach((task) => {
      const li = document.createElement('li');
      li.className = `todo-item${task.completed ? ' completed' : ''}`;

      const leftDiv = document.createElement('div');
      leftDiv.className = 'todo-left';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'todo-checkbox';
      checkbox.checked = task.completed;
      checkbox.setAttribute('aria-label', `Marquer "${task.text}" comme terminée`);
      checkbox.addEventListener('change', () => {
        task.completed = checkbox.checked;
        saveTasks();
        renderTasks();
      });

      const span = document.createElement('span');
      span.className = 'todo-text';
      span.textContent = task.text;

      leftDiv.appendChild(checkbox);
      leftDiv.appendChild(span);

      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'todo-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'icon-btn';
      editBtn.textContent = 'Modifier';
      editBtn.addEventListener('click', () => {
        const updated = prompt('Modifier la tâche :', task.text);
        if (updated !== null && updated.trim() !== '') {
          task.text = updated.trim();
          saveTasks();
          renderTasks();
        }
      });

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'icon-btn delete-btn';
      deleteBtn.textContent = 'Supprimer';
      deleteBtn.addEventListener('click', () => {
        tasks = tasks.filter((item) => item.id !== task.id);
        saveTasks();
        renderTasks();
      });

      actionsDiv.appendChild(editBtn);
      actionsDiv.appendChild(deleteBtn);

      li.appendChild(leftDiv);
      li.appendChild(actionsDiv);
      todoList.appendChild(li);
    });

    updateCounter();
  }

  todoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = todoInput.value.trim();

    if (!text) {
      feedbackMsg.textContent = 'Veuillez écrire une tâche avant de valider.';
      return;
    }

    feedbackMsg.textContent = '';
    tasks.unshift({
      id: Date.now(),
      text,
      completed: false
    });

    todoInput.value = '';
    saveTasks();
    renderTasks();
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTasks();
    });
  });

  clearCompletedBtn.addEventListener('click', () => {
    tasks = tasks.filter((task) => !task.completed);
    saveTasks();
    renderTasks();
  });

  renderTasks();
});
