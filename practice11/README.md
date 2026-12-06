# Практична робота №11

**Тема:** Автоматизоване тестування та документування API.

**Варіант №7:** Автозапчастини.

## Рівень 1

Реалізовано модульні тести AutoPartsService з мокуванням репозиторіїв TypeORM. Перевірено створення автозапчастини, пошук за ID та обробку відсутнього запису.

Налаштовано Swagger UI та документування маршрутів API.

## Рівень 2

Реалізовано модульні тести AutoPartsController з мокуванням сервісу. Додано документування DTO, HTTP-відповідей та JWT-авторизацію через Swagger.

Налаштовано збір покриття коду тестами та генерацію HTML-звіту.

## Запуск

```powershell
npm install
Copy-Item .env.example .env
```

У файлі `.env` необхідно встановити власний JWT_ACCESS_SECRET.

```powershell
docker compose up -d --wait
npm run migration:run
npm run start:dev
```

Swagger UI: http://localhost:3000/api/docs

Запуск тестів:

```powershell
npm test
npm run test:cov
```

## Результати

Виконання модульних тестів

![Tests](screenshots/01.tests.png)

Документація Swagger UI

![Swagger](screenshots/02.swagger.png)

Документування DTO

![DTO](screenshots/03.dto.png)

Отримання JWT-токена

![Login](screenshots/04.login.png)

Авторизація через Swagger

![Authorize](screenshots/05.authorize.png)

Отримання профілю користувача

![Profile](screenshots/06.profile.png)

Результати покриття коду тестами

![Coverage](screenshots/07.coverage.png)

HTML-звіт покриття

![HTML Coverage](screenshots/08.coverage.html.png)

## Висновок

У ході практичної роботи реалізовано модульне тестування сервісу та контролера за допомогою Jest, налаштовано збір покриття коду тестами та створено інтерактивну документацію API через Swagger UI з підтримкою JWT-авторизації.