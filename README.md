


---
# Сервис пользователей

## Описание
REST API для управления пользователями. Реализованы регистрация, авторизация, получение информации о пользователях, блокировка.

## Модель пользователя
- `id`: number
- `fullName`: string (ФИО)
- `dateOfBirth`: string (Дата рождения, ISO)
- `email`: string (уникальный)
- `password`: string (хранится в хэше)
- `role`: string (`admin` или `user`)
- `isActive`: boolean (статус пользователя)

## Эндпоинты

### 1. Регистрация пользователя
**POST** `/api/auth/register`

**Тело запроса:**
```json
{
  "fullName": "Иван Иванов",
  "dateOfBirth": "1990-01-01",
  "email": "ivan@email.com",
  "password": "password123",
  "role": "user"
}
```
**Ответ:**
- 201 Created: пользователь создан
- 400 Bad Request: ошибки валидации

---

### 2. Авторизация пользователя
**POST** `/api/auth/login`

**Тело запроса:**
```json
{
  "email": "ivan@email.com",
  "password": "password123"
}
```
**Ответ:**
- 200 OK: JWT токен и данные пользователя
- 400/401: неверные данные

---

### 3. Получение пользователя по ID
**GET** `/api/users/:id`

**Заголовок:**  
`Authorization: Bearer <token>`

**Ответ:**
- 200 OK: данные пользователя
- 403 Forbidden: нет доступа
- 404 Not Found: пользователь не найден

---

### 4. Получение списка пользователей (только для admin)
**GET** `/api/users`

**Заголовок:**  
`Authorization: Bearer <token>`

**Ответ:**
- 200 OK: список пользователей
- 403 Forbidden: нет доступа

---

### 5. Блокировка/разблокировка пользователя
**PATCH** `/api/users/:id/toggle-status`

**Заголовок:**  
`Authorization: Bearer <token>`

**Ответ:**
- 200 OK: статус изменён
- 403 Forbidden: нет доступа
- 404 Not Found: пользователь не найден

---

## Запуск проекта

```bash
pnpm install
pnpm  dev
```

## Переменные окружения

- `PORT` — порт сервера
- `JWT_SECRET` — секрет для токенов

---

## Пример .env файла

```
PORT=3000
JWT_SECRET=_wt_secret
```

---

## Автор

Regil Daniel