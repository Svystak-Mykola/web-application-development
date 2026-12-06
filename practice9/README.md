# Практична робота №9

**Тема:** Реалізація автентифікації та рольової авторизації.

**Варіант №7:** Автозапчастини.

## Рівень 1

Реєстрація, bcrypt, JWT, захищений профіль користувача.

## Рівень 2

Глобальний JwtAuthGuard, декоратори Public, CurrentUser, Roles та RolesGuard. Ролі ADMIN, MECHANIC, DRIVER. Перегляд каталогу відкритий, зміни дозволені ADMIN та MECHANIC.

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

Для локальної демонстрації привілейованої ролі після реєстрації mechanic@example.com:

```powershell
docker compose exec postgres psql -U postgres -d auto_parts_auth -c "UPDATE users SET role='MECHANIC' WHERE email='mechanic@example.com';"
```

Після цього повторно виконати логін механіка. Публічна реєстрація завжди створює DRIVER.

## Результати
**PostgreSQL**

![PostgreSQL](screenshots/01.docker.png)

**Міграції**

![Міграції](screenshots/02.migrations.png)

**Запуск сервера**

![Запуск сервера](screenshots/03.start.png)

**Реєстрація**

![Реєстрація](screenshots/04.register.png)

**Логін**

![Логін](screenshots/05.login.png)

**Профіль**

![Профіль](screenshots/06.profile.png)

**Доступ без токена**

![Доступ без токена](screenshots/07.unauthorized.png)

**Публічний каталог**

![Публічний каталог](screenshots/08.public.png)

**Недостатньо прав**

![Недостатньо прав](screenshots/09.forbidden.png)

**Доступ механіка**

![Доступ механіка](screenshots/10.mechanic.png)

## Висновок

У ході практичної роботи реалізовано реєстрацію та автентифікацію користувачів за допомогою JWT, хешування паролів і розмежування доступу за ролями. Налаштовано захист маршрутів за допомогою Guards та декораторів. Перевірено роботу публічних і захищених маршрутів, а також обмеження прав доступу через Postman.