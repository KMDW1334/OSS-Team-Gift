const TODO_STORAGE_KEY = 'pomodoro_todos_v1';
const THEME_STORAGE_KEY = 'pomodoro_theme_v1';

let initialMinutes = 25;
let timeLeft = initialMinutes * 60;
let timerId = null;
let todos = loadTodos();

const themeToggleBtn = document.getElementById('theme-toggle-btn');
const timerDisplay = document.getElementById('timer');
const timerMode = document.getElementById('timer-mode');
const focusPresetBtn = document.getElementById('focus-preset-btn');
const breakPresetBtn = document.getElementById('break-preset-btn');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const customMinutesInput = document.getElementById('custom-minutes');
const setTimeBtn = document.getElementById('set-time-btn');
const timerFeedback = document.getElementById('timer-feedback');

const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo-btn');
const todoList = document.getElementById('todo-list');
const todoStats = document.getElementById('todo-stats');
const todoFeedback = document.getElementById('todo-feedback');

function updateThemeButtonLabel(isDark) {
  themeToggleBtn.textContent = isDark ? '☀️ 라이트 모드' : '🌙 다크 모드';
}

function initTheme() {
  const isDark = localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  updateThemeButtonLabel(isDark);
}

themeToggleBtn.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  updateThemeButtonLabel(isDark);
});

function loadTodos() {
  try {
    const saved = localStorage.getItem(TODO_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
}

function playAlarmSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const beepTimes = [0, 0.25, 0.5];

    beepTimes.forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime + offset);
      gain.gain.setValueAtTime(0.15, ctx.currentTime + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.18);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + offset);
      osc.stop(ctx.currentTime + offset + 0.18);
    });
  } catch (error) {
    // 오디오 재생이 제한된 브라우저 환경 예외 무시
  }
}

function updateTimerDisplay() {
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const seconds = String(timeLeft % 60).padStart(2, '0');
  const formatted = `${minutes}:${seconds}`;
  timerDisplay.textContent = formatted;

  if (timerId !== null) {
    document.title = `(${formatted}) 뽀모도로 & 오늘의 할 일`;
  } else {
    document.title = '뽀모도로 타이머 & 오늘의 할 일';
  }
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
  updateTimerDisplay();
}

function setTimerMinutes(minutes, modeText) {
  stopTimer();
  initialMinutes = minutes;
  timeLeft = initialMinutes * 60;
  timerMode.textContent = modeText;
  timerFeedback.textContent = '';
  updateTimerDisplay();
}

focusPresetBtn.addEventListener('click', () => {
  focusPresetBtn.classList.add('active');
  breakPresetBtn.classList.remove('active');
  setTimerMinutes(25, '🔥 집중 모드 (25분)');
});

breakPresetBtn.addEventListener('click', () => {
  breakPresetBtn.classList.add('active');
  focusPresetBtn.classList.remove('active');
  setTimerMinutes(5, '☕ 휴식 모드 (5분)');
});

startBtn.addEventListener('click', () => {
  if (timerId !== null || timeLeft <= 0) return;
  timerFeedback.textContent = '';

  timerId = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateTimerDisplay();

      if (timeLeft === 0) {
        stopTimer();
        timerMode.textContent = '🎉 목표 시간 달성! 수고하셨습니다!';
        document.title = '⏰ 시간 종료! - 뽀모도로 타이머';
        playAlarmSound();
      }
    }
  }, 1000);

  updateTimerDisplay();
});

pauseBtn.addEventListener('click', () => {
  stopTimer();
});

resetBtn.addEventListener('click', () => {
  stopTimer();
  timeLeft = initialMinutes * 60;
  timerFeedback.textContent = '';
  updateTimerDisplay();
});

function handleCustomTimeSet() {
  const rawValue = customMinutesInput.value.trim();
  const customMinutes = Number(rawValue);

  if (!rawValue || !Number.isInteger(customMinutes) || customMinutes < 1 || customMinutes > 180) {
    timerFeedback.textContent = '⚠️ 1분에서 180분 사이의 정수를 입력해주세요.';
    customMinutesInput.focus();
    return;
  }

  focusPresetBtn.classList.remove('active');
  breakPresetBtn.classList.remove('active');
  setTimerMinutes(customMinutes, `⏱️ 사용자 설정 (${customMinutes}분)`);
  customMinutesInput.value = '';
}

setTimeBtn.addEventListener('click', handleCustomTimeSet);

customMinutesInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    handleCustomTimeSet();
  }
});

function renderTodos() {
  todoList.innerHTML = '';

  const completedCount = todos.filter((todo) => todo.completed).length;
  todoStats.textContent = `총 ${todos.length}개 · 완료 ${completedCount}개`;

  if (todos.length === 0) {
    const emptyItem = document.createElement('li');
    emptyItem.className = 'empty-todo';
    emptyItem.textContent = '아직 등록된 할 일이 없습니다. 오늘의 목표를 추가해보세요!';
    todoList.appendChild(emptyItem);
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = `todo-item${todo.completed ? ' completed' : ''}`;

    const label = document.createElement('label');
    label.className = 'todo-label';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => {
      todo.completed = checkbox.checked;
      saveTodos();
      renderTodos();
    });

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'delete-todo-btn';
    deleteBtn.textContent = '삭제';
    deleteBtn.addEventListener('click', () => {
      todos = todos.filter((item) => item.id !== todo.id);
      saveTodos();
      renderTodos();
    });

    label.appendChild(checkbox);
    label.appendChild(span);
    li.appendChild(label);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

function addTodo() {
  const trimmedText = todoInput.value.trim();

  if (!trimmedText) {
    todoFeedback.textContent = '⚠️ 할 일 내용을 입력해주세요.';
    todoInput.focus();
    return;
  }

  todoFeedback.textContent = '';
  todos.push({
    id: Date.now(),
    text: trimmedText,
    completed: false
  });

  saveTodos();
  renderTodos();
  todoInput.value = '';
  todoInput.focus();
}

addTodoBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keydown', (event) => {
  if (event.isComposing) return;
  if (event.key === 'Enter') {
    addTodo();
  }
});

initTheme();
updateTimerDisplay();
renderTodos();
