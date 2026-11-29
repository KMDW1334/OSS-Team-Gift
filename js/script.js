let initialMinutes = 25;
let timeLeft = initialMinutes * 60;
let timerId = null;

const timerDisplay = document.getElementById('timer');
const timerMode = document.getElementById('timer-mode');
const focusPresetBtn = document.getElementById('focus-preset-btn');
const breakPresetBtn = document.getElementById('break-preset-btn');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const customMinutesInput = document.getElementById('custom-minutes');
const setTimeBtn = document.getElementById('set-time-btn');

const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo-btn');
const todoList = document.getElementById('todo-list');

function updateTimerDisplay() {
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const seconds = String(timeLeft % 60).padStart(2, '0');
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function setTimerMinutes(minutes, modeText) {
  stopTimer();
  initialMinutes = minutes;
  timeLeft = initialMinutes * 60;
  timerMode.textContent = modeText;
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

  timerId = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateTimerDisplay();
    } else {
      stopTimer();
      alert('시간이 종료되었습니다!');
    }
  }, 1000);
});

pauseBtn.addEventListener('click', () => {
  stopTimer();
});

resetBtn.addEventListener('click', () => {
  stopTimer();
  timeLeft = initialMinutes * 60;
  updateTimerDisplay();
});

setTimeBtn.addEventListener('click', () => {
  const customMinutes = parseInt(customMinutesInput.value, 10);
  focusPresetBtn.classList.remove('active');
  breakPresetBtn.classList.remove('active');
  setTimerMinutes(customMinutes, `⏱️ 사용자 설정 (${customMinutes}분)`);
  customMinutesInput.value = '';
});

addTodoBtn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = todoInput.value;
  todoList.appendChild(li);
  todoInput.value = '';
});
