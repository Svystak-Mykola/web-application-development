# Практична робота № 7

**Тема:** Реалізація операцій CRUD засобами TypeORM та PostgreSQL

**Варіант № 7 — автозапчастини**

## Мета роботи

Підключити PostgreSQL до NestJS та реалізувати збереження й обробку даних через TypeORM.

## Рівень 1. Docker Compose, TypeORM та Entity

PostgreSQL 16 запускається у контейнері Docker. TypeORM автоматично створює таблицю `auto_parts` під час запуску застосунку. Дані зберігаються в томі `pgdata`.

| Поле | Тип PostgreSQL |
| --- | --- |
| id | uuid |
| title | varchar(150) |
| price | decimal(10,2) |
| oemCode | varchar(50) |
| condition | enum (NEW, REFURBISHED) |
| carBrand | varchar(80) |
| createdAt | timestamp with time zone |
| updatedAt | timestamp with time zone |

## Рівень 2. Персистентний CRUD

AutoPartsService використовує `Repository<AutoPartEntity>` замість масиву в пам’яті. Записи зберігаються після перезапуску NestJS. Список сортується за датою створення, видалення фізичне. Валідація DTO збережена з попередньої роботи. Ціна передається числом, а у відповіді повертається рядком з двома десятковими знаками.

| Метод | Маршрут | Статус |
| --- | --- | --- |
| GET | /auto-parts | 200 |
| GET | /auto-parts/:id | 200 або 404 |
| POST | /auto-parts | 201 |
| PATCH | /auto-parts/:id | 200 |
| DELETE | /auto-parts/:id | 204 |

## Запуск

Потрібні Node.js 22+, npm та запущений Docker Desktop.

```powershell
Copy-Item .env.example .env
npm install
docker compose up -d --wait
docker compose ps
npm run start:dev
```

API: `http://localhost:3000/auto-parts`. Файл `.env` створюється один раз; пароль у прикладі призначений лише для локальної розробки. `synchronize` використовується для розробки, не для production. Запити для перевірки містяться в `requests.http`. Для зупинки контейнера без видалення даних використовується `docker compose down`.

## Результати виконання

### Запуск PostgreSQL

![Docker](screenshots/01.docker.png)

### Створення таблиці та запуск NestJS

![Створення таблиці](screenshots/02.schema.png)

![Запуск](screenshots/03.start.png)

### Створення записів

![POST](screenshots/04.create.png)

![Другий POST](screenshots/05.create.second.png)

### Отримання каталогу

![GET](screenshots/06.list.png)

### Отримання запису за UUID

![GET ID](screenshots/07.find.png)

### Оновлення запису

![PATCH](screenshots/08.update.png)

### Збереження даних після перезапуску NestJS

![Повторний GET](screenshots/09.persistence.png)

### Видалення запису

![DELETE](screenshots/10.delete.png)

### Перевірка відсутності видаленого запису

![404](screenshots/11.not.found.png)

## Висновок

Реалізовано підключення PostgreSQL, модель сутності та CRUD через репозиторій TypeORM. Перевірка роботи виконується через HTTP-запити та повторний запуск сервера.
