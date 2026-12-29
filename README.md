# Практическое задание № 9 — Тестирование с использованием Jest

Два независимых учебных проекта с автоматизированными тестами.

## 1. React TodoList

Папка `react-todolist` содержит приложение React/Vite и 8 тестов компонентов TaskInput, TaskItem, TaskList и App. Используются Jest, Babel, jsdom и React Testing Library.

В терминале из корня репозитория:

```bash
cd react-todolist
npm ci
npm test -- --verbose
```

Запуск самого приложения: `npm run dev`.

## 2. Математические функции

Папка `jest-functions` содержит функции sum, multiply, divide и isEven и 8 тестов, сгруппированных с помощью describe. Проверяются обычные и граничные случаи, в том числе деление на ноль.

В терминале из корня репозитория:

```bash
cd jest-functions
npm ci
npm test -- --verbose
```

В Windows PowerShell при ограничениях используйте `npm.cmd` вместо `npm`.

## Результат

Все 16 тестов пройдены успешно. Перед каждым expect приведено пояснение используемого матчера.