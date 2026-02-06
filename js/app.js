(function () {
  const STORAGE_KEY = 'forest_tasks';
  const SETTINGS_KEY = 'forest_settings';
  const timerBlock = document.getElementById('timer-block');
  const phaseLabel = document.getElementById('phase-label');
  const timeDisplay = document.getElementById('time-display');
  const btnStart = document.getElementById('btn-start');
  const btnPause = document.getElementById('btn-pause');
  const btnReset = document.getElementById('btn-reset');
  const taskInput = document.getElementById('task-input');
  const btnAddTask = document.getElementById('btn-add-task');
  const taskListEl = document.getElementById('task-list');
  const taskEmptyMsg = document.getElementById('task-empty');

  const savedSettings = JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {};
  const defaultWork = savedSettings.workDuration ?? 25;
  const defaultBreak = savedSettings.shortBreak ?? 5;

  let state = {
    phase: 'work',
    remainingSeconds: defaultWork * 60,
    workDuration: defaultWork,
    shortBreak: defaultBreak,
    running: false,
    intervalId: null
  };

  let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  // --- Timer Logic ---
  function renderTimer() {
    const mins = Math.floor(state.remainingSeconds / 60);
    const secs = String(state.remainingSeconds % 60).padStart(2, '0');
    const timeStr = `${mins}:${secs}`;
    timeDisplay.textContent = timeStr;
    document.title = `${timeStr} - ${state.phase === 'work' ? 'Work' : 'Rest'}`;
    phaseLabel.textContent = state.phase === 'work' ? 'Deep Work' : 'Forest Rest';
  }

  function tick() {
    if (state.remainingSeconds <= 0) {
      state.phase = state.phase === 'work' ? 'shortBreak' : 'work';
      state.remainingSeconds = (state.phase === 'work' ? state.workDuration : state.shortBreak) * 60;
      pauseTimer();
      renderTimer();
      return;
    }
    state.remainingSeconds--;
    renderTimer();
  }

  function startTimer() {
    if (state.running) return;
    state.running = true;
    btnStart.disabled = true;
    btnPause.disabled = false;
    state.intervalId = setInterval(tick, 1000);
  }

  function pauseTimer() {
    state.running = false;
    btnStart.disabled = false;
    btnPause.disabled = true;
    clearInterval(state.intervalId);
  }

  // --- Task Logic ---
  function renderTasks() {
    taskListEl.innerHTML = '';
    taskEmptyMsg.style.display = tasks.length ? 'none' : 'block';

    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.className = `task-item ${task.done ? 'done' : ''}`;
      li.innerHTML = `
        <input type="checkbox" ${task.done ? 'checked' : ''}>
        <span>${task.text}</span>
        <button class="delete-btn">&times;</button>
      `;

      li.querySelector('input').onchange = () => {
        tasks[index].done = !tasks[index].done;
        saveAndRender();
      };

      li.querySelector('.delete-btn').onclick = () => {
        tasks.splice(index, 1);
        saveAndRender();
      };

      taskListEl.appendChild(li);
    });
  }

  function saveAndRender() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    renderTasks();
  }

  function addTask() {
    const text = taskInput.value.trim();
    if (text) {
      tasks.push({ text, done: false });
      taskInput.value = '';
      saveAndRender();
    }
  }

  // --- Event Listeners ---
  btnStart.onclick = startTimer;
  btnPause.onclick = pauseTimer;
  btnReset.onclick = () => {
    pauseTimer();
    state.remainingSeconds = state.workDuration * 60;
    renderTimer();
  };

  btnAddTask.onclick = addTask;
  taskInput.onkeydown = (e) => {
    if (e.key === 'Enter') addTask();
  };

  document.getElementById('btn-settings').onclick = () =>
    document.getElementById('settings-panel').classList.toggle('hidden');

  document.getElementById('btn-apply').onclick = () => {
    state.workDuration = parseInt(document.getElementById('work-duration').value) || 25;
    state.shortBreak = parseInt(document.getElementById('short-break').value) || 5;
    state.remainingSeconds = state.workDuration * 60;
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({
      workDuration: state.workDuration,
      shortBreak: state.shortBreak
    }));
    renderTimer();
    document.getElementById('settings-panel').classList.add('hidden');
  };

  // Keyboard spacebar shortcut
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
      e.preventDefault();
      state.running ? pauseTimer() : startTimer();
    }
  });

  // Initial Load — restore settings inputs from saved values
  document.getElementById('work-duration').value = state.workDuration;
  document.getElementById('short-break').value = state.shortBreak;
  renderTimer();
  renderTasks();
})();
