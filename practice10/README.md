# Практична робота №10

**Тема:** Комунікація у реальному часі та система нотифікацій.

**Варіант №7:** Автозапчастини. Кімната `request_<vinCode>`, подія `partFound`.

## Рівень 1

Реалізовано EventsGateway, логування підключень, ping/pong та широкомовлення globalAlert. Для тестування створено client.html.

## Рівень 2

Реалізовано joinRoom, leaveRoom, emitToRoom та адресну подію partFound. SSE-ендпоінт `/notifications/events/stream` передає системні дані кожні 5 секунд.

## Запуск

```powershell
Copy-Item .env.example .env
$secret = [guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N')
(Get-Content .env) -replace '^JWT_ACCESS_SECRET=.*$', "JWT_ACCESS_SECRET=$secret" | Set-Content .env
npm install
docker compose up -d --wait
npm run migration:run
npm run start:dev
```

Клієнт: http://localhost:3000/client.html. Попередній контейнер PostgreSQL на порту 5433 необхідно зупинити. WebSocket-кімнати відкриті для локальної демонстрації, REST-авторизацію попередньої роботи збережено.

## Результати

Запуск сервера

![Запуск](screenshots/01.start.png)

Підключення клієнтів та ping/pong

![Ping](screenshots/02.ping.png)

Широкомовлення у двох вкладках

![Broadcast](screenshots/03.broadcast.png)

Адресне повідомлення у кімнаті VIN (друга вкладка в іншій кімнаті)

![Rooms](screenshots/04.rooms.png)

Вихід із кімнати та повторна адресна подія

![Leave](screenshots/05.leave.png)

Потік SSE

![SSE](screenshots/06.sse.png)

Логи підключень та відключень

![Logs](screenshots/07.logs.png)

## Висновок

У ході практичної роботи реалізовано обмін повідомленнями в реальному часі за допомогою Socket.IO, широкомовлення та адресні сповіщення за VIN автомобіля. Налаштовано потокову передачу системних даних через SSE та створено клієнтський інтерфейс для демонстрації роботи сервера.
