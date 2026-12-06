# Практична робота №11

**Тема:** Автоматизоване тестування та документування API.

**Варіант №7:** Автозапчастини.

## Запуск

```powershell
npm install
Copy-Item .env.example .env
```

У `.env` встановити власний `JWT_ACCESS_SECRET` (щонайменше 32 символи).

```powershell
docker compose up -d --wait
npm run migration:run
npm run start:dev
```

Swagger UI: http://localhost:3000/api/docs

## Рівень 1

Модульні тести AutoPartsService з мокуванням репозиторіїв TypeORM: створення, пошук, відсутній запис та валідація OEM-коду.

```powershell
npm test
```

![Unit tests](screenshots/01.tests.png)

Налаштовано Swagger UI та опис маршрутів каталогу.

![Swagger](screenshots/02.swagger.png)

## Рівень 2

Модульні тести AutoPartsController перевіряють виклики методів сервісу. DTO та HTTP-відповіді описані декораторами OpenAPI.

![DTO](screenshots/03.dto.png)

JWT-авторизація через Swagger UI: реєстрація, вхід та передача токена через Authorize. Для операцій запису потрібна роль ADMIN або MECHANIC.

![Login](screenshots/04.login.png)

![Authorize](screenshots/05.authorize.png)

![Profile](screenshots/06.profile.png)

Збір покриття сервісу та контролера:

```powershell
npm run test:cov
```

![Coverage](screenshots/07.coverage.png)

HTML-звіт: `coverage/lcov-report/index.html`.

![HTML coverage](screenshots/08.coverage.html.png)

## Висновок

У ході роботи реалізовано модульні тести сервісу та контролера з мокуванням залежностей, налаштовано збір покриття коду та інтерактивну документацію Swagger UI з підтримкою JWT-авторизації.
