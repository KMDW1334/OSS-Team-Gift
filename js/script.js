* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Malgun Gothic', sans-serif;
  background-color: #f4f6f8;
  color: #212529;
  line-height: 1.6;
  min-height: 100vh;
  padding: 32px 16px 48px;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.app-container {
  max-width: 500px;
  margin: 0 auto;
}

.app-header {
  text-align: center;
  margin-bottom: 28px;
}

.theme-bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 12px;
}

.theme-toggle-btn {
  padding: 6px 14px;
  font-size: 0.85rem;
  font-weight: 600;
  border-radius: 20px;
  border: 1px solid #dee2e6;
  background-color: #ffffff;
  color: #495057;
  cursor: pointer;
  transition: all 0.2s ease;
}

.theme-toggle-btn:hover {
  background-color: #f1f3f5;
}

.app-header h1 {
  font-size: 1.75rem;
  font-weight: 800;
  color: #e03131;
  margin-bottom: 6px;
}

.subtitle {
  font-size: 0.95rem;
  color: #868e96;
}

.main-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card {
  background-color: #ffffff;
  border-radius: 16px;
  padding: 28px 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
}

.card h2 {
  font-size: 1.2rem;
  font-weight: 700;
  color: #343a40;
  margin-bottom: 8px;
  text-align: center;
}

.timer-mode {
  text-align: center;
  font-size: 0.9rem;
  font-weight: 600;
  color: #fa5252;
  margin-bottom: 14px;
}

.preset-group {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 8px;
}

.preset-btn {
  padding: 6px 14px;
  font-size: 0.85rem;
  font-weight: 600;
  border: 1px solid #dee2e6;
  background-color: #f8f9fa;
  color: #495057;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.preset-btn:hover {
  background-color: #f1f3f5;
}

.preset-btn.active {
  background-color: #fff5f5;
  border-color: #fa5252;
  color: #e03131;
}

.timer-display {
  font-size: 4rem;
  font-weight: 800;
  text-align: center;
  color: #212529;
  font-variant-numeric: tabular-nums;
  margin: 12px 0 20px;
}

.control-group {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 20px;
}

.btn {
  padding: 10px 18px;
  font-size: 0.95rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.1s ease;
}

.btn:active {
  transform: scale(0.98);
}

.btn-primary {
  background-color: #fa5252;
  color: #ffffff;
}

.btn-primary:hover {
  background-color: #e03131;
}

.btn-secondary {
  background-color: #495057;
  color: #ffffff;
}

.btn-secondary:hover {
  background-color: #343a40;
}

.btn-outline {
  background-color: #ffffff;
  color: #495057;
  border: 1px solid #ced4da;
}

.btn-outline:hover {
  background-color: #f8f9fa;
}

.btn-dark {
  background-color: #343a40;
  color: #ffffff;
}

.btn-dark:hover {
  background-color: #212529;
}

.custom-time-group {
  display: flex;
  gap: 8px;
  padding-top: 16px;
  border-top: 1px dashed #e9ecef;
}

.custom-time-group input {
  flex: 1;
  padding: 9px 12px;
  font-size: 0.9rem;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  outline: none;
}

.custom-time-group input:focus {
  border-color: #fa5252;
}

.feedback-msg {
  font-size: 0.84rem;
  color: #e03131;
  min-height: 20px;
  margin-top: 6px;
}

.todo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.todo-header h2 {
  margin-bottom: 0;
  text-align: left;
}

.todo-stats {
  font-size: 0.85rem;
  font-weight: 600;
  color: #868e96;
}

.todo-input-group {
  display: flex;
  gap: 8px;
}

.todo-input-group input {
  flex: 1;
  padding: 10px 14px;
  font-size: 0.95rem;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.2s ease;
}

.todo-input-group input:focus {
  border-color: #fa5252;
}

.todo-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
}

.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  background-color: #f8f9fa;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.todo-label {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  cursor: pointer;
  word-break: break-word;
}

.todo-checkbox {
  width: 18px;
  height: 18px;
  accent-color: #fa5252;
  cursor: pointer;
  flex-shrink: 0;
}

.todo-text {
  font-size: 0.95rem;
  color: #343a40;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #adb5bd;
}

.delete-todo-btn {
  padding: 5px 10px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #fa5252;
  background-color: #fff5f5;
  border: 1px solid #ffc9c9;
  border-radius: 6px;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.delete-todo-btn:hover {
  background-color: #fa5252;
  color: #ffffff;
}

.empty-todo {
  text-align: center;
  padding: 20px 12px;
  font-size: 0.9rem;
  color: #adb5bd;
  background-color: #f8f9fa;
  border-radius: 8px;
}

/* 다크모드 테마 스타일 */
body.dark-mode {
  background-color: #181a1b;
  color: #f1f3f5;
}

body.dark-mode .app-header h1 {
  color: #ff6b6b;
}

body.dark-mode .subtitle,
body.dark-mode .todo-stats {
  color: #5c636a;
}

body.dark-mode .theme-toggle-btn {
  background-color: #25282a;
  border-color: #3e4446;
  color: #e9ecef;
}

body.dark-mode .theme-toggle-btn:hover {
  background-color: #343a40;
}

body.dark-mode .card {
  background-color: #222527;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
}

body.dark-mode .card h2,
body.dark-mode .timer-display {
  color: #f8f9fa;
}

body.dark-mode .timer-mode {
  color: #ff8787;
}

body.dark-mode .preset-btn {
  background-color: #2c3034;
  border-color: #3e4446;
  color: #ced4da;
}

body.dark-mode .preset-btn.active {
  background-color: #3b2325;
  border-color: #ff6b6b;
  color: #ff8787;
}

body.dark-mode .btn-outline {
  background-color: #2c3034;
  border-color: #495057;
  color: #e9ecef;
}

body.dark-mode .btn-outline:hover {
  background-color: #343a40;
}

body.dark-mode .btn-dark {
  background-color: #495057;
}

body.dark-mode .btn-dark:hover {
  background-color: #868e96;
}

body.dark-mode .custom-time-group {
  border-top-color: #343a40;
}

body.dark-mode .custom-time-group input,
body.dark-mode .todo-input-group input {
  background-color: #181a1b;
  border-color: #3e4446;
  color: #f8f9fa;
}

body.dark-mode .custom-time-group input:focus,
body.dark-mode .todo-input-group input:focus {
  border-color: #ff6b6b;
}

body.dark-mode .feedback-msg {
  color: #ff8787;
}

body.dark-mode .todo-item,
body.dark-mode .empty-todo {
  background-color: #2c3034;
}

body.dark-mode .todo-text {
  color: #e9ecef;
}

body.dark-mode .todo-item.completed .todo-text {
  color: #6c757d;
}

body.dark-mode .delete-todo-btn {
  background-color: #3b2325;
  border-color: #c92a2a;
  color: #ff8787;
}

body.dark-mode .delete-todo-btn:hover {
  background-color: #e03131;
  color: #ffffff;
}
