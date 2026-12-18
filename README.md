# MVP Levels 1 & 2 (Monorepo)

В этом репозитории собраны оба микросервиса, реализованные в рамках задания.

## Структура проекта

- **`python-backend/`** — Микросервис расчёта кредитных предложений (MVP Level 1, Python/FastAPI).
- **`deal/`** — Микросервис оформления кредитных заявок (MVP Level 2, Java/Spring Boot).
- **`frontend/`** — Клиентское приложение кредитной карты (React, TypeScript, Vite).

## Frontend

### Запуск и проверка

```powershell
cd frontend
npm install
npm run dev
```

Страница кредитной карты: `http://localhost:5173/loan`.

```powershell
npm run lint
npm run build
```

---


## MVP Level 1
 Микросервис расчёта кредитных предложений и полного расчёта кредита.

### Запуск локально

1. Создать и активировать виртуальное окружение:
```bash
  python -m venv .venv
```
2. Установить зависимости:
```bash
pip install -r requirements.txt
```

3. Запустить сервер:
```bash
uvicorn calculator.app.main:app --reload
```
### Документация (Swagger)
После запуска сервера интерактивная документация доступна по адресу:

Swagger UI: http://127.0.0.1:8000/docs


### Тесты и покрытие
Для запуска всех тестов выполните в терминале:

```bash
pytest
```

Процент покрытия: 95.39%

### Реализованные эндпоинты
POST /calculator/offers — расчёт условий кредита. 

POST /calculator/calc — валидация + полный расчет параметров кредита.

---

## Deal

Микросервис для оформления кредитных заявок. Cохранение клиента и заявки в БД, получение
предложений из calculator, выбор предложения и полный расчёт через calculator.

### Требования

- JDK 21
- PostgreSQL
- Запущенный сервис `calculator` (по умолчанию `http://localhost:8000`)

База данных `deal` должна быть создана заранее. Таблицы создаёт Liquibase при запуске приложения.

### Настройка

Создать локальный файл `.env`:

```properties
DB_URL=jdbc:postgresql://localhost:5432/deal
DB_USER=postgres
DB_PASSWORD=password
CALCULATOR_URL=http://localhost:8000
```

### Запуск

Перейти в папку deal:

```powershell
cd deal
```

И выполнить:

```powershell
.\mvnw.cmd spring-boot:run
```

### API

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- Создание заявки: `POST /deal/statement`
- Выбор предложения: `POST /deal/offer/select`

Пример тела запроса для `POST /deal/statement`:

```json
{
  "amount": 400000,
  "term": 12,
  "firstName": "Ivan",
  "lastName": "Ivanov",
  "middleName": "Ivanovich",
  "birthdate": "2000-01-01",
  "passportSeries": "1234",
  "passportNumber": "567890",
  "email": "ivan@example.com"
}
```

### Тесты

```powershell
.\mvnw.cmd test
```

Для проверки покрытия и минимального порога 50%:

```powershell
.\mvnw.cmd verify
```

HTML-отчёт JaCoCo: `target/site/jacoco/index.html`.
