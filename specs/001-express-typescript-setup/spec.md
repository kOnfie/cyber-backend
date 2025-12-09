# Feature Specification: Express TypeScript Basic Setup

## Overview

Налаштування базового Express сервера з TypeScript, ESLint, та Prettier для подальшого розвитку backend додатку з системою авторизації та аутентифікації.

## Clarifications

### Session 2025-12-09

- Q: Яким буде підхід до обробки помилок на рівні API? → A: Стандартизовані HTTP статуси + JSON структура з полями success/message/error
- Q: Який підхід до логування буде використовуватися? → A: Простий HTTP access логи (Morgan) для навчального проекту
- Q: Які environment змінні потрібні для базового setup? → A: Базові змінні (PORT, NODE_ENV, CORS_ORIGIN) + закоментовані майбутні auth змінні

## Requirements

### Функціональні вимоги

- Базовий Express сервер що слухає на порту 3000
- Health check endpoint (`/health`)
- Правильна структура TypeScript проекту
- Автоматичне форматування коду з Prettier
- Лінтинг коду з ESLint та TypeScript правилами
- Сортування імпортів
- Hot reload для розробки

### Технічні вимоги

- **Мова**: TypeScript 5.3+
- **Runtime**: Node.js 18+
- **Фреймворк**: Express.js 4.18+
- **Інструменти**: ESLint, Prettier, ts-node-dev
- **Архітектура**: ООП підхід з класами
- **Модульність**: Підготовка для майбутнього додавання авторизації
- **Error Handling**: Стандартизовані HTTP статуси + JSON відповіді з полями success/message/error

### Non-functional вимоги

- Код має бути типобезпечним
- Консистентний стиль коду
- Легке розширення в майбутньому
- Швидкий feedback loop під час розробки

## Success Criteria

- [ ] Сервер успішно запускається на порту 3000
- [ ] Health check endpoint повертає статус 200
- [ ] TypeScript компілюється без помилок
- [ ] ESLint не знаходить помилок
- [ ] Prettier правильно форматує код
- [ ] Імпорти автоматично сортуються
- [ ] Hot reload працює при змінах файлів
- [ ] Готова структура для додавання нових модулів

## Technical Decisions

### TypeScript Configuration

- Target: ES2022 для сучасних можливостей
- Strict mode увімкнений для безпеки типів
- Path aliases (@/\*) для чистих імпортів
- Decorators підтримка для майбутньої валідації

### ESLint Configuration

- TypeScript parser та правила
- Import plugin з обов'язковим сортуванням
- Prettier інтеграція
- Strict правила для якості коду

### Error Handling Strategy

- **Стандартизовані HTTP статуси**: 4xx для client errors, 5xx для server errors
- **JSON структура відповідей**: Всі відповіді містять поля success, message, та опціонально error/data
- **Централізований error handler**: Global middleware для обробки всіх типів помилок
- **Безпека**: Приховування внутрішніх деталей в production середовищі

### Logging Strategy

- **HTTP Access логи**: Morgan middleware для логування всіх HTTP запитів
- **Простота**: Console логування для навчального проекту (без складних систем)
- **Development-friendly**: Читабельний формат логів для розробки

### Environment Configuration

- **Базові змінні**: PORT, NODE_ENV, CORS_ORIGIN для поточного функціоналу
- **Майбутні змінні**: Закоментовані JWT*SECRET, DB*_, EMAIL\__ змінні в .env.example
- **Гнучкість**: Легке розкоментування при додаванні нових фіч

### Project Structure

```
src/
├── config/          # Конфігурація додатку
├── controllers/     # HTTP обробники (готові для розширення)
├── middleware/      # Express middleware
├── routes/          # API маршрути
├── services/        # Бізнес логіка
├── types/           # TypeScript типи та інтерфейси
├── utils/           # Допоміжні функції
├── app.ts           # Express додаток
└── server.ts        # Точка входу
```

## Future Extensions

Підготовка структури для:

- User моделі та авторизації
- JWT токенів
- Валідації з class-validator
- Email сервісів
- Database integration
- Тестування
