# Playwright + TypeScript Tests: DemoQA — Browser Windows

📌 Учебный проект для портфолио.  
Тестируем страницу [DemoQA — Browser Windows](https://demoqa.com/browser-windows) с помощью **Playwright** и **TypeScript**.

---

## 🛠️ Стек
- [Playwright](https://playwright.dev/)
- TypeScript
- Page Object Model (POM)
- Node.js (v18+)
---

## 📂 Структура проекта

plw-demoqa-tests
- pages/ # Page Object классы
│ └── BrowserWindowsPage.ts
- tests/ # Тесты
│ └── browser-windows.spec.ts
- utils/ # Тестовые данные / вспомогательные файлы
- playwright.config.ts
- package.json
- README.md

## ▶️ Установка и запуск пошагово

```bash
# 1. Клонировать репозиторий
git clone https://github.com/<твоя-ссылка>/plw-demoqa-tests.git
cd plw-demoqa-tests

# 2. Установить зависимости
npm install

# 3. Запустить тесты
npx playwright test

## 📜 Доступные npm-скрипты

- `npm run test` — запустить все тесты
- `npm run test:chromium` — запустить только в Chromium
- `npm run test:headed` — запустить в headed-режиме (видимый браузер)
- `npm run test:ui` — открыть Playwright UI
- `npm run codegen` — запустить Playwright Codegen (запись шагов)
```

## 📝 Реализованные тесты

🔹 **Practice Form (https://demoqa.com/automation-practice-form)**

- Заполнение всех обязательных полей (First Name, Last Name, Email, Gender, Mobile).
- Выбор даты рождения через календарь.
- Добавление предметов (Subjects).
- Выбор хобби (Sports, Music).
- Загрузка файла (Upload Picture).
- Ввод адреса (Current Address).
- Выбор State и City из выпадающих списков.
- Отправка формы (Submit).
- Проверка модального окна:
    - модалка появляется после отправки,
    - в таблице есть введённые данные (имя, фамилия, e-mail, дата рождения, предметы, хобби, адрес, штат и город).

🧱 Использованные подходы

- Page Object Model (POM) — для организации кода.
- Playwright Test — как тест-раннер.
- Тестовые данные вынесены в utils/.
- Проверки (assertions) через expect.
- scrollIntoViewIfNeeded() и force: true — для стабильности кликов.
- HTML-репорты и trace для анализа ошибок

## Зачем этот проект

📌 Проект показывает базовые навыки автоматизации:

📌 работа с элементами (кнопки, окна, вкладки), использование POM, написание позитивных и негативных сценариев,
 запуск и анализ тестов в Playwright.

## 📊 Отчёты

После запуска тестов доступен HTML-репорт:
```bash
npx playwright show-report
```
![Playwright Report](utils/playwright-report-example.png)

---
👩‍💻 Автор: Olesia Ibragimova  
📅 2025  
Этот проект — часть портфолио по автоматизации тестирования (Playwright + TypeScript).